const express = require("express")
const bodyParser = require("body-parser")
const session = require("express-session")

const usersRoute = require("./routes/users")
const studentsRoute = require("./routes/students")

const app = express()
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(session({ secret: "secret", resave: false, saveUninitialized: true }))

app.use("/users", usersRoute)
app.use("/students", studentsRoute)

app.listen(3000, () => console.log("Server running"))