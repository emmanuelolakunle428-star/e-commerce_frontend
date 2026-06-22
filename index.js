const express= require("express")
const dotenv= require("dotenv")
const path= require("path")
const session= require("express-session")
const authRoute = require("./routes/authRoute")

const app = express();
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use('/auth', require('./routes/authRoute'))
// app.use('/category',categoryRoute)
// app.use('/cart',cartRoute)
// app.use('/order',orderRoute)
// app.use('/product',productRoute)
// app.use('/review',reviewRoute)


const PORT = process.env.PORT ||5000;
app.listen(PORT,()=> {
    console.log("port is running");
});
