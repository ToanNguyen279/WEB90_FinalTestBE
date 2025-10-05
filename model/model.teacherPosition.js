import mongoose from "mongoose";

const teacherPositionSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    code: {
        type: String,
        required: true,
        unique: true
    },
    des: {
        type: String,
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    isDeleted: {
        type: Boolean,
        default: true
    }

}, { timestamps: true })

const TeacherPositionModel = mongoose.model("TeacherPosition", teacherPositionSchema, "TeacherPosition")

export default TeacherPositionModel