const express = require("express")
const mongoose = require("mongoose")
require("dotenv").config()

const app = express()

app.use(express.json())

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB Connected"))
.catch(err=> console.log(err))

// Routes
const productRoutes = require("./routes/productRoutes")

app.use("/products", productRoutes)

// Server start
app.listen(process.env.PORT, ()=>{
console.log("Server running on port " + process.env.PORT)
})