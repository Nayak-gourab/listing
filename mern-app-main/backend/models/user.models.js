import mongoose,{Schema} from "mongoose";
// import bcrypt from "bcryptjs";

const userSchema = new Schema({ 
    name: {
        type: String,
        required: true
    },
    mobile: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    sic: {
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
            required: [true, "Password is required"],
            select: false,
    },
});

// userSchema.pre("save", async function (next) {
//     if (!this.isModified("password")) {
//         next();
//     }
//     const salt = await bcrypt.genSalt(10);
//     this.password = await bcrypt.hash(this.password, salt);
//     next();
// }
// );



export const User = mongoose.model("User", userSchema);