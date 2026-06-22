
const User = require("../model/authModel");
exports.handleRegister = async (req, res) => {
const { fullname, phonenumber, address, email, password  } = req.body;
try{
   
await User.create({fullname, phonenumber, address, email, password});
res.redirect('/auth/login')
}
catch(err){
console.log()
}
}
