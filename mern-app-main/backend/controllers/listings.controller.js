import {Listing} from '../models/listings.model.js';
import mongoose from 'mongoose';
import {User} from '../models/user.models.js';
// import dotenv from 'dotenv';


export async function addListing(req, res) {

    console.log("Received Data:", req.body);
    const {itemName, category, description, condition, price,status} = req.body


    const image = req.files?.imageName?.[0]?.path;
    const imageName = image ? 'http://localhost:8009/' + image : null;
    console.log("Image Name:", imageName);


    // if (!itemName || !category || !description || !condition || !price || !status || !UserId) {
    //     return res.status(400).json({ error: "All fields are required." });
    // }

    const missingFields = [];

    if (!itemName) missingFields.push("itemName");
    if (!category) missingFields.push("category");
    if (!description) missingFields.push("description");
    if (!condition) missingFields.push("condition");
    if (!price) missingFields.push("price");
    if (!status) missingFields.push("status");
    // if (!UserId) missingFields.push("UserId");

    if (missingFields.length > 0) {
        return res.status(400).json({ error: `Missing required fields: ${missingFields.join(", ")}` });
    }

    
    
    if(!imageName){
        return res.status(400).json({ error: "Please provide  image of the item" });
    }

    const UserId = req.user.id;

    try {
        await Listing.create({
            itemName,
            category,
            description,
            condition,
            price,
            imageName : imageName,
            status,
            UserId
        })
        return res
            .status(201)
            .json("item created successfully")
    } catch (error) {
        console.log("Error creating item", error);
        res.status(400).send({"message": error.message})
    }
}


export async function getAllListings(req, res) {
    try {
        const listings = await Listing.find({ status: 'Available' });
        res.status(200).send(listings);
    } catch (error) {
        res.status(500).send(error);
    }
}

export async function getMyListings(req, res) {
    try {
        const userId = req.user.id; 
        const listings = await Listing.find({ UserId: userId }).populate('UserId');
        res.status(200).json(listings);
    } catch (error) {
        console.error("Error retrieving user's listings:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}



export async function getListingById(req, res) {
    try {
        const { id } = req.params;
        console.log("ID:", id);
        

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: "Invalid listing ID format" });
        }

        const listing = await Listing.findById(id).populate('UserId', 'name');	

        if (!listing) {
            return res.status(404).json({ error: "Listing not found" });
        }

        // Send the listing data
        res.status(200).json(listing);
    } catch (error) {
        console.error("Error retrieving listing:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}




export async function updateListingById(req, res) {
    console.log("Received Data:", req.params.id);
    console.log("Received changes:", req.body);
    
    
    try {
        const listing = await Listing.findById(req.params.id);
        if (!listing) {
            return res.status(404).json({ error: "Listing not found" });
        }

        const updates = Object.keys(req.body);
        console.log("Updates:", updates);
        
        const allowedUpdates = ['itemName', 'category', 'description', 'condition', 'price', 'status'];
        const isValidOperation = updates.every((update) => allowedUpdates.includes(update));

        if (!isValidOperation) {
            return res.status(400).json({ error: "Invalid updates!" });
        }

        updates.forEach((update) => {
            listing[update] = req.body[update];
        });

        await listing.save();
        res.status(200).json(listing);
    } catch (error) {
        console.error("Error updating listing:", error);
        res.status(400).json({ error: "Invalid request" });
    }
}


export async function updateListingImageById(req, res) {
    console.log("Received Data:", req.params.id);
    const image = req.files?.imageName?.[0]?.path;
    const imageName = image ? "http://localhost:8009/" + image : null;
    console.log("Image Name:", imageName);
    console.log("Received Data:", req.files);
    
    
    try {
        const listing = await Listing.findById(req.params.id);
        if (!listing) {
            return res.status(404).json({ error: "Listing not found" });
        }

        if (!req.files) {
            return res.status(400).json({ error: "Please upload an image" });
        }

        listing.imageName = imageName;
        await listing.save();
        res.status(200).json(listing);
    } catch (error) {
        console.error("Error updating image:", error);
        res.status(400).json({ error: "Invalid request" });
    }
}

// Delete a listing details based on id
export async function deleteListingById(req, res) {
    try {
        const listing = await Listing.findByIdAndDelete(req.params.id);
        if (!listing) {
            return res.status(404).json({ error: "Listing not found" });
        }
        res.status(200).json({ message: "Listing deleted successfully" });
    } catch (error) {
        console.error("Error deleting listing:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

export async function searchListings(req, res) {
    const { q } = req.query;
  
    try {
        const query = {
            $or: [
                { itemName: { $regex: q, $options: 'i' } },
                { category: { $regex: q, $options: 'i' } },
                { description: { $regex: q, $options: 'i' } },
            ]
            // status: 'available', // only show available items
        };
  
        const results = await Listing.find(query);
        res.json(results);
    } catch (err) {
        console.error('Search error:', err);
        res.status(500).json({ message: 'Search failed' });
    }
}

