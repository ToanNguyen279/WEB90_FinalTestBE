import mongoose from "mongoose";

const teacherSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    isDeleted: {
        type: Boolean,
        default: true
    },
    code: {
        type: String,
        required: true
    },
    startDate: {
        type: Date
    },
    endDate: {
        type: Date
    },
    teacherPositionsId: [{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "TeacherPosition"
    }],
    degrees: {
        type: {
            type: String
        },
        school: {
            type: String
        },
        major: {
            type: String
        },
        year: {
            type: Number
        },
        isGraduated: {
            type: Boolean
        },
    }
}, { timestamps: true })

const TeacherModel = mongoose.model("Teacher", teacherSchema, "Teacher")

export default TeacherModel