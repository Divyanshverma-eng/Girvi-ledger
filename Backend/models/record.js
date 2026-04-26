const mongoose = require("mongoose")

const recordSchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  customerName: { type: String, required: true },
  phone: { type: Number, required: true },
  address: { type: String, required: true },
  fatherName:{type:String},
  itemName: { type: String, required: true },
  weight: { type: String, required: true },
  amount: { type: Number, required: true },
  interestRate: { type: Number, default:2},
  date: { type: Date, required: true },
  status: {
    type: String,
    enum: ["pending", "closed"],
    default: "pending"
  },
  note: { type: String },

  
  transactions: [
    {
      amount: { type: Number, required: true },
      date: { type: Date, required: true },
      note: { type: String },
      transactionInterest:{type:Number, default:0 } 
    }
  ],

  payments :[
     {amount :{type:Number, required :true},
      date :{type:Date,required :true},
      balanceAfterPayment:{type :Number} }

  ],
  totalAmount: { type: Number, default: 0 }, 

  totalInterest:{type:Number,default:0},

  createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model("Record", recordSchema)