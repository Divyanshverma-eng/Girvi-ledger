const express = require("express")
const router = express.Router()
const{registerUser,loginUser, userlogout} = require("../controllers/authControllers")

router.get("/",function(req,res){
  res.send("hey users router is started")
})

router.post("/register",registerUser)

router.post("/login",loginUser)

router.get("/logout",userlogout)

module.exports = router