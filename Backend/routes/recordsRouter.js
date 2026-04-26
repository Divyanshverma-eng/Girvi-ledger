const express = require("express")
const router = express.Router()
const { createRecord, editRecord, addTransaction, searchRecord, getAllRecords, interest,getRecordById ,addPayment} = require("../controllers/recordControllers")

const authmiddleware = require("../middleware/authmiddleware")

router.get("/", function(req, res) {
  res.send("hey records router is started")
})

router.post("/create", authmiddleware, createRecord)


router.put("/edit/:id", authmiddleware, editRecord)

router.get('/views', authmiddleware,getAllRecords)

router.get("/detail/:id", authmiddleware, getRecordById)

router.get("/interest/:id", authmiddleware, interest)

router.post("/transaction/:id", authmiddleware, addTransaction)

router.get("/search",authmiddleware,searchRecord)

router.post('/payment/:id', authmiddleware, addPayment)

module.exports = router
