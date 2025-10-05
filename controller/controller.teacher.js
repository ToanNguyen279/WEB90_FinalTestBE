import TeacherModel from "../model/model.teacher.js"
import UserModel from "../model/model.user.js"
import { v4 as uuidv4 } from "uuid";


const getTeacher = async (req, res) => {
    try {

        const { page, limit } = req.query

        let query = {}

        const startItem = (page - 1) * limit

        const teacher = await TeacherModel.find(query)
            .populate("userId", "name email address phoneNumber")
            .populate("teacherPositionsId", "name")
            .skip(startItem)
            .limit(limit)

        const totalTeacher = await TeacherModel.countDocuments()

        const totalPage = Math.ceil(totalTeacher / limit)


        res.send({
            status: 200,
            data: teacher,
            totalPage: totalPage,
            totalTeacher: totalTeacher,
            message: "Success"
        })

    } catch (error) {
        res.send({
            status: 500,
            message: error.message
        })
    }
}

const createTeacher = async (req, res) => {
    try {

        const checkExist = await UserModel.find({ email: req.body.email })

        if (checkExist.length !== 0) {
            return res.status(400).send({
                status: 400,
                data: {},
                message: "Email already exist"
            })
        }

        function shortUuid() {
            return uuidv4().replace(/-/g, "").slice(0, 10);
        }

        const newUser = new UserModel({
            name: req.body.name,
            email: req.body.email,
            phoneNumber: req.body.phoneNumber,
            address: req.body.address,
            identity: req.body.identity,
            dob: req.body.dob,
            role: req.body.role
        })

        const newTeacher = new TeacherModel({
            userId: newUser._id,
            code: shortUuid(),
            teacherPositionsId: [...req.body.teacherPositionsId]
        })

        await newUser.save()
        await newTeacher.save()

        res.send({
            status: 200,
            newUser: newUser,
            newTeacher: newTeacher,
            message: "Success"
        })

    } catch (error) {
        res.send({
            status: 500,
            message: error.message
        })
    }
}

export { getTeacher, createTeacher }