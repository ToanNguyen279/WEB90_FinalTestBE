import TeacherPositionModel from "../model/model.teacherPosition.js"

const getTeacherPosition = async (req, res) => {
    try {
        const position = await TeacherPositionModel.find({})

        res.send({
            status: 200,
            data: position,
            message: "Success"
        })

    } catch (error) {
        res.send({
            status: 500,
            message: error.message
        })
    }
}

const createTeacherPosition = async (req, res) => {
    try {

        const checkExist = await TeacherPositionModel.find({ code: req.body.code })

        if (checkExist.length !== 0) {
            return res.status(400).send({
                status: 400,
                message: "Code already exist"
            })
        }

        const newTeacherPosition = new TeacherPositionModel({
            name: req.body.name,
            code: req.body.code,
            des: req.body.des
        })

        await newTeacherPosition.save()

        res.send({
            status: 200,
            data: newTeacherPosition,
            message: "Success"
        })

    } catch (error) {
        res.send({
            status: 500,
            message: error.message
        })
    }
}

export { getTeacherPosition, createTeacherPosition }