const express = require('express')
require('dotenv').config()
const app = express();
const port = 3000;

app.get('/',(req,res)=>{
  res.send("Hello world");
})

app.get('/twitter',(req,res)=>{
  res.send('shagun@twitter.com')
})

app.get('/login',(req,res)=>{
  res.send('You are loggin')
})

app.get('/youtube',(req,res)=>{
  res.send('Hello User in Youtube')
})

app.listen(process.env.port,()=>{
  console.log(`Example app listening on port ${port}`)
})

