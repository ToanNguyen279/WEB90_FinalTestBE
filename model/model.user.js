import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phoneNumber: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    identity: {
        type: String,
        required: true
    },
    dob: {
        type: Date,
        required: true
    },
    isDeleted: {
        type: Boolean,
        default: true

    },
    role: {
        type: String,
        required: true,
        enum: ["TEACHER", "STUDENT", "ADMIN"]
    }

}, { timestamps: true })

const UserModel = mongoose.model("User", userSchema, "User")

export default UserModel