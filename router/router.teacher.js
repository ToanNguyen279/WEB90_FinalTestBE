import express from "express"
import { createTeacher, getTeacher } from "../controller/controller.teacher.js"

const teacherRouter = express.Router()

teacherRouter.get("/", getTeacher)

teacherRouter.post("/", createTeacher)



export default teacherRouter