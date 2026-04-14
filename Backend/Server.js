const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const app = express()
const userModel = require('./Models/UserSchema')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const nodeMailer = require("nodemailer")
const todoModel = require('./Models/ToDoSchema')
const authMiddleware = require('./Middleware/Auth')

app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://localhost:27017/Userlist1")


app.post('/signup', async (req, res) => {

    const { name, email, password, confirmpw } = req.body

    console.log(name, email, password, confirmpw);


    if (!name || !email || !password || !confirmpw) {
        return res.json({ message: "All feilds are required!" })
    }


    if (password !== confirmpw) {
        return res.json({ message: "Password must be same!" })
    }


    const existingUser = await userModel.findOne({ email })

    if (existingUser) {
        res.json({ message: "User already exists! Please use another email." })
    }
    else {

        const hashedpass = await bcrypt.hash(password, 10)
        const user = await userModel.create({ name, email, password: hashedpass })
        user.save()
        res.json({ message: "User created successfully!" })

    }
})


app.post('/login', async (req, res) => {

    const { email, password } = req.body

    if (!password || !email) {
        return res.json({ message: "All feilds are required!" })
    }

    const existingUser = await userModel.findOne({ email })

    if (!existingUser) {
        return res.json({ message: "User not found!" })
    }
    else {

        const matchpass = await bcrypt.compare(password, existingUser.password)

        if (matchpass) {
            const username = existingUser.name
            const token = await jwt.sign({ id: existingUser._id }, 'user466', { expiresIn: '1h' })
            res.json({ message: `Welcome ${username}`, token, username, email })
        }
        else {
            return res.json({ message: "Invalid email or password" })
        }
    }

})

app.post("/forgot", async (req, res) => {

    let { forgotEmail } = req.body

    const existingUser = await userModel.findOne({ email: forgotEmail })
    console.log(existingUser);

    if (!existingUser) {
        res.json({ message: "User not exist!" })
    }
    else {
        let createNodeMailer = await nodeMailer.createTransport({
            service: "gmail",
            auth: {
                user: "archanakumarkhaniya@gmail.com",
                pass: "xkkrpobkoqvjujeu"
            }
        })

        let otp = Math.floor(Math.random() * 1000000)
        console.log(otp);


        createNodeMailer.sendMail({
            from: "archanakumarkhaniya@gmail.com",
            to: forgotEmail,
            subject: "Reset password OTP !",
            text: `Yout OTP - (One Time Password) for reset password is ${otp}.`
        })

        existingUser.otp = otp
        existingUser.save()

        let flag = null


        if (existingUser.otp) {
            flag = true
        }
        else {
            flag = false
        }

        res.json({ message: "OTP sent!", flag })
    }

})

app.post("/otp", async (req, res) => {

    let { otp, forgotEmail } = req.body
    let existingUser = await userModel.findOne({ email: forgotEmail })

    let flag = null

    if (otp == existingUser.otp) {
        flag = true
        res.json({ message: "You can change your password!", flag })
    }
    else {
        flag = false
        res.json({ message: "Invalid OTP!", flag })
    }

})

app.post("/resetpass", async (req, res) => {

    let { newPass, forgotEmail } = req.body

    let existingUser = await userModel.findOne({ email: forgotEmail })

    let flag = null

    if (existingUser) {

        let hashedpass = await bcrypt.hash(newPass, 10)
        existingUser.password = hashedpass
        existingUser.save()
        flag = true

        res.json({ message: "Password updated !", flag })
    }
    else {
        flag = false
        res.json({ message: "Invalid !", flag })
    }

})


app.post('/sendtask', authMiddleware, async (req, res) => {

    let { input } = req.body

    if (!input) {
        return res.json({ message: "Plz add task first!" })
    }

    let task = await todoModel.create({
        title: input,
        userId: req.userId
    })

    res.json({ message: "Task added successfully!" })
})

app.get('/gettasks', authMiddleware, async (req, res) => {

    let tasks = await todoModel.find({ userId: req.userId })

    res.json(tasks)
})


app.delete('/deletetask', authMiddleware, async (req, res) => {

    let { id } = req.body

    await todoModel.findOneAndDelete({
        _id: id,
        userId: req.userId
    })

    res.json({ message: "Task deleted successfully!" })
})

app.put('/editdata', authMiddleware, async (req, res) => {

    let { editId, editValue } = req.body

    await todoModel.findOneAndUpdate(
        { _id: editId, userId: req.userId },
        { title: editValue }
    )

    res.json({ message: "Task updated successfully!" })
})

app.put('/complete', authMiddleware, async (req, res) => {

    let { id } = req.body

    let task = await todoModel.findOneAndUpdate(
        { _id: id, userId: req.userId },
        { completed: true },
        { new: true }
    )

    if (!task) {
        return res.json({ message: "Task not found!" })
    }

    res.json({ message: "Task marked as completed!" })
})


app.listen(3000, () => {
    console.log("Server is running...");

})