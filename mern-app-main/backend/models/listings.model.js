import mongoose,{ Schema} from "mongoose";
import {User} from './user.models.js';

const listingSchema = new Schema({
    itemName: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Book', 'Engineering Equipment', 'Stationery', 'Electronics', 'Sports Equipment', 'Clothing', 'Other']
    },
    description: {
        type: String,
        required: true
    },
    condition: {
        type: String,
        required: true,
        enum: ['As New', 'Good', 'Poor']
    },
    price: {
        type: Number,
        required: true
    },
    imageName: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true,
        enum: ['Available', 'Sold']
    },
    UserId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
});

export const Listing = mongoose.model('Listing', listingSchema);
