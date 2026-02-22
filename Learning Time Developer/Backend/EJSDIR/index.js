const express=require("express");
const app=express();
//const path =require("path");

const port=8080;

app.set("view engine","ejs");
//app.set("views",path.join(__dirname,"/views"));
app.get("/rollDice",(req,res)=>{
    let diceVal=Math.floor(Math.random()*6)+1;
    res.render("rollDice.ejs",{diceVal});
});
//app.get("/hello",(req,res)=>{
//     res.send("hello");
// });

// app.get("/ig/:username",(req,res)=>{
//     let followers=["sunil@kumar","sachin@kumar","rohit@123","virat@raj"];
//     let { username }=req.params;
//     res.render("instagram.ejs",{username,followers});
// });

app.get("/ig/:username",(req,res)=>{
    let {username}=req.params;
    const instaData=require("./data.json");
    const data=instaData[username];
    console.log(data);
    res.render("instagram.ejs",{data});
});

app.listen(port, ()=>{
    console.log(`listening on port ${port}`);
})