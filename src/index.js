import express from "express";
import prisma from "./prisma.js";

const app = express();
app.use(express.json())

app.get("/users", async (req,res) => {
    try{
        let users = await prisma.user.findMany()
        res.json(users)
    } catch (err) {

    }
})

app.post("/user", async (req,res) => {
    const {name, email} = req.body;
    try{
        let user = await prisma.user.create({
            data : {
                name : name,
                email : email
            }
        })
        console.log(user)
        res.json(user)
    } catch (err) {

    }
})

app.listen(8080, () => {
    console.log("Server Started")
})