const recordModel = require("../models/record")


module.exports.createRecord = async function(req, res) {
  try {
    let {
      customerName, fatherName, phone, itemName, weight,
      amount, interestRate, note, address, date,totalAmount
    } = req.body

    const record = await recordModel.create({
      userId: req.user.id,
      customerName, fatherName, phone, itemName, weight,
      amount, interestRate, address, date, note,
      totalAmount: Number(amount)
    })

    res.status(201).json({
      message: "Record created successfully",
      record
    })
  } catch(err) {
    res.status(500).send(err.message)
  }
}

module.exports.getAllRecords = async function(req, res) {  // for showing all record
  try {
    const records = await recordModel.find({ userId: req.user.id })
      .sort({ createdAt: -1 }) // latest pehle

    res.status(200).json({
      message: "Records fetched successfully",
      total: records.length,
      records
    })
  } catch(err) {
    res.status(500).send(err.message)
  }
}

//  single record by ID
module.exports.getRecordById = async function(req, res) {
  try {
    const record = await recordModel.findById(req.params.id)
    
    
    if(!record) {
      return res.status(404).json({ message: "Record not found" })
    }

    res.status(200).json({
      message: "Record fetched successfully",
      record
    })
  } catch(err) {
    res.status(500).send(err.message)
  }
}




module.exports.editRecord = async function(req, res) {
  try {
    const recordId = req.params.id

    let {
      customerName, fatherName, phone, itemName, weight,
      amount, interestRate, note, address, date, status
    } = req.body

    // ✅ purana record
    const existingRecord = await recordModel.findOne({ _id: recordId, userId: req.user.id })
    if (!existingRecord) return res.status(404).json({ message: "Record not found" })

   
    let newTotalAmount = Number(amount)
    for (let txn of existingRecord.transactions) {
      newTotalAmount += txn.amount   //newTotalAmount = newTotalAmoun + txn.amount
    }

    const record = await recordModel.findOneAndUpdate(
      { _id: recordId, userId: req.user.id },
      {
        customerName, fatherName, phone, itemName, weight,
        amount, interestRate, note, address, date, status,
        totalAmount: newTotalAmount  // ✅ updated totalAmount
      },
      { new: true }
    )

    res.status(200).json({
      message: "Record updated successfully",
      record
    })
  } catch(err) {
    res.status(500).send(err.message)
  }
}

// ✅ Extra amount + date add karo (transaction history)
module.exports.addTransaction = async function(req, res) {
  try {
    const recordId = req.params.id
    const { amount, date, note } = req.body

    if (!amount || !date) {
      return res.status(400).json({ message: "Amount and date both are required" })
    }

    const existingRecord = await recordModel.findOne({_id: recordId , userId :req.user.id})
    if(!existingRecord) return res.status(404).json({message: "Record not found"})

    const today =new Date()
    const txnDays = Math.floor((today-new Date(date))/(1000*60*60*24))
    const txnInterest = Math.round((Number(amount) * existingRecord.interestRate * txnDays) / (100 * 30))
   
   
    const record = await recordModel.findOneAndUpdate(
      { _id: recordId, userId: req.user.id },
      {
        $push: {
          transactions: { amount, date, note ,transactionInterest: txnInterest }  
        },
        $inc: {
          totalAmount: Number(amount) 
        }
      },
      { new: true }
    )

    if (!record) return res.status(404).json({ message: "Record not found" })

    res.status(200).json({
      message: "Transaction added successfully",
      totalAmount: record.totalAmount,
      transactions: record.transactions,
      record
    })
  } catch(err) {
    res.status(500).send(err.message)
  }
}


// payment add

module.exports.addPayment = async function(req, res) {
  try {
    const recordId = req.params.id
    const { amount, date } = req.body

    const record = await recordModel.findOne({ _id: recordId, userId: req.user.id })
    if (!record) return res.status(404).json({ message: "Record not found" })

    const paymentDate = new Date(date)
    const mainDate = new Date(record.date)
    const mainDays = Math.floor((paymentDate - mainDate) / (1000 * 60 * 60 * 24))

   
    let totalInterest = (record.amount * record.interestRate * mainDays) / (100 * 30)

    for (let txn of record.transactions) {
      const txnDate = new Date(txn.date)
      if (isNaN(txnDate)) continue
      const txnDays = Math.floor((paymentDate - txnDate) / (1000 * 60 * 60 * 24))
      totalInterest += (txn.amount * record.interestRate * txnDays) / (100 * 30)
    }

    const currentTotal = Math.round(record.totalAmount + totalInterest)

    if (Number(amount) > currentTotal) {
      return res.status(400).json({
        message: `Your amount ₹${amount} is more than ₹${currentTotal} current total`
      })
    }

    const balanceAfterPayment = currentTotal - Number(amount)

    const updatedRecord = await recordModel.findOneAndUpdate(
      { _id: recordId, userId: req.user.id },
      {
        $push: {
          payments: {
            amount: Number(amount),
            date: paymentDate,
            balanceAfterPayment
          }
        },
        amount: balanceAfterPayment,
        totalAmount: balanceAfterPayment,
        date: paymentDate,
        transactions: []   
      },
      { new: true }
    )

    res.status(200).json({
      message: "Payment added successfully",
      paidAmount: Number(amount),
      balanceAfterPayment,
      record: updatedRecord
    })

  } catch (err) {
    res.status(500).send(err.message)
  }
}



module.exports.searchRecord = async function(req, res) {
  try {
    let query = req.query.q;

    
    if (!query) {
      return res.status(400).json({ message: "Search query required" });
    }

    let results = await recordModel.find({
      userId: req.user.id,  
      $or: [
        { customerName: { $regex: query, $options: "i" } },
        { fatherName: { $regex: query, $options: "i" } },
        // { phone: { $regex: query, $options: "i" } },
        { itemName: { $regex: query, $options: "i" } },
        { address: { $regex: query, $options: "i" } },
      ]
    });

    res.json(results);

  } catch (err) {
    res.status(500).send(err.message);  
}};


module.exports.interest = async function(req, res) {
  try {
    const recordId = req.params.id
    const record = await recordModel.findOne({ _id: recordId, userId: req.user.id })

    if (!record) return res.status(404).json({ message: "Record not found" })

    const today = new Date()
    const interestRate = record.interestRate
    
    const mainDate = new Date(record.date)  // ✅ declare kiya

    if (isNaN(mainDate)) {
      return res.status(400).json({ message: "Invalid main record date" })
    }

    const mainDays = Math.floor((today - mainDate) / (1000 * 60 * 60 * 24))  // ✅ mainDate use karo
    const mainInterest = (record.amount * interestRate * mainDays) / (100 * 30)

    let breakdown = [{
      type: "main",
      amount: record.amount,
      date: record.date,
      days: mainDays,
      interest: Math.round(mainInterest)
    }]

    let totalInterest = mainInterest

    if (record.transactions && record.transactions.length > 0) {
      for (let txn of record.transactions) {
        
        const txnDate = new Date(txn.date)  // ✅ pehle declare karo
        if (isNaN(txnDate)) continue        // ✅ phir check karo

        const txnDays = Math.floor((today - txnDate) / (1000 * 60 * 60 * 24))  // ✅ txnDate use karo
        const txnInterest = (txn.amount * interestRate * txnDays) / (100 * 30)

        breakdown.push({
          type: "transaction",
          amount: txn.amount,
          date: txn.date,
          days: txnDays,
          transactionInterest: Math.round(txnInterest)
        })

        totalInterest += txnInterest
      }
    }

    res.status(200).json({
      message: "Interest calculated successfully",
      interestRate: `${interestRate}%`,
      breakdown,
      totalInterest: Math.round(totalInterest),
      totalAmount: record.totalAmount + Math.round(totalInterest)
    })

  } catch(err) {
    res.status(500).send(err.message)
  }
}


