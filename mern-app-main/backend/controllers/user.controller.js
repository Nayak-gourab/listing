import { User } from "../models/user.models.js";
import generateToken from "../utils/generatetoken.js";
import mongoose from 'mongoose';



const loginUser = async (req, res) => {
    const { email, password } = req.body;
    console.log("Received Data:", req.body);

    if (!email || !password) {
        console.error("Error: Email and password are required.");
        return res.status(400).json({ message: "Email and password are required." });
    }

    try {
        const user = await User.findOne({ email }).select('+password');
        console.log("User found:", user);

        if (!user || user.password !== password) {
            console.error("Error: Invalid credentials.");
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = generateToken(user);
        const { password: _, ...userWithoutPassword } = user.toObject(); // remove password from response

        console.log("Success: User logged in successfully.");
        res.status(200).json({ token, user: userWithoutPassword });
    } catch (error) {
        console.error("Error logging in user:", error.message);
        res.status(500).json({ message: error.message });
    }
};



const registerUser = (async (req, res) => {
    console.log("Received Data:", req.body);
    const { name, mobile, email, sic, password } = req.body;

    if (!name || !mobile || !email || !sic || !password) {
        console.error("Error: All fields are required.");
        return res.status(400).json({ error: "All fields are required." });
    }

    if (await User.findOne({ email, mobile, sic })) {
        console.error("Error: User already exists.");
        return res.status(200).json({ exists: true });
    }

    try {
        await User.create({ name, mobile, email, sic, password });
        console.log("Success: User created successfully.");
        return res.status(201).json("User created successfully");
    } catch (error) {
        console.error("Error creating user:", error.message);
        res.status(400).send({ message: error.message });
    }
});

const displayUsers = (async (req, res) => {
    try {
        const users = await User.find();
        console.log("Success: Users retrieved successfully.");
        res.status(200).json(users);
    } catch (error) {
        console.error("Error retrieving users:", error.message);
        res.status(404).json({ message: error.message });
    }
});

const retriveUser = (async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findById(id);
        console.log("Success: User retrieved successfully.");
        res.status(200).json(user);
    } catch (error) {
        console.error("Error retrieving user:", error.message);
        res.status(404).json({ message: error.message });
    }
});

const retriveUserbysic = (async (req, res) => {
    const { sic } = req.params;
    try {
        const user = await User.findOne({ sic });
        console.log("Success: User retrieved successfully by SIC.");
        res.status(200).json(user);
    } catch (error) {
        console.error("Error retrieving user by SIC:", error.message);
        res.status(404).json({ message: error.message });
    }
});

const retriveUserByEmail = (async (req, res) => {
    const { email } = req.params;
    try {
        const user = await User.findOne({ email });
        console.log("Success: User retrieved successfully by email.");
        res.status(200).json(user);
    } catch (error) {
        console.error("Error retrieving user by email:", error.message);
        res.status(404).json({ message: error.message });
    }
});

const retriveUserByMobile = (async (req, res) => {
    const { mobile } = req.params;
    try {
        const user = await User.findOne({ mobile });
        console.log("Success: User retrieved successfully by mobile.");
        res.status(200).json(user);
    } catch (error) {
        console.error("Error retrieving user by mobile:", error.message);
        res.status(404).json({ message: error.message });
    }
});

const updateUser = (async (req, res) => {
    const { id } = req.params;
    const { name, mobile, email, sic, password } = req.body;
    try {
        const user = await User.findOneAndUpdate(
            { sic: id },
            { name, mobile, email, sic, password },
            { new: true }
        );
        console.log("Success: User updated successfully.");
        res.status(200).json(user);
    } catch (error) {
        console.error("Error updating user:", error.message);
        res.status(404).json({ message: error.message });
    }
});

const deleteUser = (async (req, res) => {
    console.log(req.params);
    const { id } = req.params;
    try {
        const user = await User.findOneAndDelete({ sic: id });
        if (!user) {
            console.error("Error: User not found.");
            return res.status(404).json({ message: "User not found" });
        }
        console.log("Success: User deleted successfully.");
        res.status(200).json("User deleted successfully");
    } catch (error) {
        console.error("Error deleting user:", error.message);
        res.status(404).json({ message: error.message });
    }
});

export {
    registerUser,
    displayUsers,
    retriveUser,
    retriveUserbysic,
    retriveUserByEmail,
    retriveUserByMobile,
    updateUser,
    deleteUser,
    loginUser
};
