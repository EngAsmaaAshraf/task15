const express = require("express")
const router = express.Router()
const isAuthenticated = require("../middlewares/auth")

const users = []

router.post("/register", (req, res) => {
    const { username, password } = req.body
    if (users.find(u => u.username === username)) return res.status(400).send("User exists")
    users.push({ username, password })
    res.send("Registered")
})

router.post("/login", (req, res) => {
    const { username, password } = req.body
    const user = users.find(u => u.username === username && u.password === password)
    if (!user) return res.status(400).send("Invalid")
    req.session.user = user
    res.send("Logged in")
})

router.get("/logout", (req, res) => {
    req.session.destroy()
    res.send("Logged out")
})

router.get("/", isAuthenticated, (req, res) => {
    res.json(users)
})

module.exports = router