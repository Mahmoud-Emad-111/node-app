const mongoose = require('mongoose'); 
const express = require("express");
const os = require("os");

const PORT =4000;
const app= express();

// console.log("Hello, World connected!");



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});




app.get('/',(req,res)=>res.send(
  ` <h1>Hello, World!</h1> 
    <p>Server: ${os.hostname()}</p>

  `

));

mongoose.connect('mongodb://root:example@mongo:27017/admin').then(() => {
  console.log("MongoDB connected");
}).catch((err) => {
  console.error("MongoDB connection error:", err);
});