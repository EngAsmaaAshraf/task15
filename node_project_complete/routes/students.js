const express = require("express")
const router = express.Router()
const isAuthenticated = require("../middlewares/auth")

const students = []

router.get("/", isAuthenticated, (req, res) => {
    res.json(students)
})

router.post("/", isAuthenticated, (req, res) => {
    const { name, age } = req.body
    const id = students.length + 1
    students.push({ id, name, age })
    res.send("Student added")
})

router.put("/:id", isAuthenticated, (req, res) => {
    const student = students.find(s => s.id == req.params.id)
    if (!student) return res.status(404).send("Not found")
    student.name = req.body.name || student.name
    student.age = req.body.age || student.age
    res.send("Updated")
})

router.delete("/:id", isAuthenticated, (req, res) => {
    const index = students.findIndex(s => s.id == req.params.id)
    if (index === -1) return res.status(404).send("Not found")
    students.splice(index, 1)
    res.send("Deleted")
})

module.exports = router