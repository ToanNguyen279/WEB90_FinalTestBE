
import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import teacherRouter from "./router/router.teacher.js"
import teacherPositionRouter from "./router/router.teacherPosition.js"


const port = 8080

const hostname = "localhost"

const app = express()

app.use(cors());

app.use(express.json());

app.use("/teachers", teacherRouter)

app.use("/teacher-positions", teacherPositionRouter)



const uri =
    "mongodb+srv://toannguyen270999_db_user:Toannguyen123456XXX@web90-finaltest.ffqlemv.mongodb.net/WEB90-FinalTest";

mongoose
    .connect(uri)
    .then((res) => {
        console.log("connected to database");
        app.listen(port, hostname, () => {
            console.log(`Server running at http://${hostname}:${port}/`);
        });
    })
    .catch((err) => {
        console.log(err);
    });
