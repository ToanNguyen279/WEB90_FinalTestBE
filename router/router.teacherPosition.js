import express from "express"
import { createTeacherPosition, getTeacherPosition } from "../controller/controller.teacherPosition.js"

const teacherPositionRouter = express.Router()

teacherPositionRouter.get("/", getTeacherPosition)

teacherPositionRouter.post("/", createTeacherPosition)


export default teacherPositionRouter