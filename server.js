const express=require('express')
const mongoose=require('mongoose')
require('dotenv').config()

const app=express()

const dbconn=mongoose.connect(process.env.DB_URI).then(()=>(console.log("database connection established"))).catch((err)=>{console.error})

app.listen(process.env.PORT,()=>(
    console.log("running at port"+process.env.PORT)
))