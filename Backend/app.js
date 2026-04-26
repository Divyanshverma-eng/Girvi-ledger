require("dotenv").config({ quiet: true })
const express = require("express")
const app = express()
const db = require("./config/mongoose-connection")
const session = require("express-session")
const cookieParser = require("cookie-parser")
const flash = require("connect-flash")
const cors = require("cors")

// ✅ Step 1: Body parsers SABSE PEHLE
app.use(cors({
  origin: /^http:\/\/localhost:\d+$/,
  credentials: true
}))
app.use(express.json()) 
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

// ✅ Step 2: Session & Flash
app.use(session({
  secret: "secretkey",
  resave: false,
  saveUninitialized: false
}))
app.use(flash())

app.set("view engine", "ejs")

// ✅ Step 3: Routes SABSE BAAD
const usersRouter = require("./routes/usersRouter")
const recordsRouter = require("./routes/recordsRouter")

app.use("/users", usersRouter)
app.use("/records", recordsRouter)

app.get("/health", (req, res) => {
  res.json({ message: "Health route is working fine" })
})

app.listen(3000, () => {
  console.log("server is start")
})