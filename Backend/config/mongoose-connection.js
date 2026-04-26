const mongoose = require("mongoose")

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
  console.log("mongo db connected")
})
.catch((err)=>{
  console.log(err)
})

module.exports = mongoose.connection