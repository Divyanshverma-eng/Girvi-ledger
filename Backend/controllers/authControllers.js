const userModel = require("../models/user")

const bcrypt= require("bcrypt")
const { generateToken } = require("../utils/generateToken")

module.exports.registerUser = async function(req,res) {
  try{
    let{fullname,email,password,phoneNmbr} = req.body

    let user = await userModel.findOne({email:email})
    if(user) return res.status(401).send("you already have an account")

    bcrypt.genSalt(10,function(err,salt){
      bcrypt.hash(password,salt,async function(err,hash){
        if(err) return res.send(err.message);
        else{
          let user = await userModel.create({
            fullname,
            email,
            phoneNmbr,
            password : hash
            
          });
          console.log(user)
          let token = generateToken(user)
          res.cookie("token", token, {
          httpOnly: true,        
          maxAge: 7 * 24 * 60 * 60 * 1000  
});
          res.status(201).json({
          message: "User registered successfully",
          user
});
        }
      })
    })

    
     
    
    
  }catch(err){
  res.status(500).send(err.message)
}
}

module.exports.loginUser = async function(req, res) {
  try {
    let { identifier, password } = req.body

   
    let user = await userModel.findOne({$or:[{email:identifier},{phoneNmbr:identifier}] })
    if (!user) return res.status(404).json({ message: "Email or password incorrect" })

   
    let isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) return res.status(401).json({ message: "Email or password incorrect" })

    
    let token = generateToken(user)
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000 ,
      sameSite: "lax",  
      secure: false 
    })

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        fullname: user.fullname,
        email: user.email
      }
    })

  } catch(err) {
    res.status(500).send(err.message)
  }
}


module.exports.userlogout = async function(req,res) {
  res.cookie("token", "", {
    expires: new Date(0)   
  });

  res.send("Logged out successfully");
};