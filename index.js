/*
var express =require("express")
var app=express();
app.get('/',function(req,res){
    res.send("Welcome to the RestApi")
});
app.listen(9000,()=>console.log("successfully connected"));
*/

/*

var express =require("express")
var app=express();
app.get('/',function(req,res){
    res.send("Welcome to the RestApi")
});
app.get('/time',function(req,res){
    var time =new Date().toLocaleTimeString();
    res.send(`Time is: ${time}`)
});
app.get('/date',function(req,res){
    var date=new Date().toLocaleDateString();
    res.send(`Date is:${date}`)
});
app.listen(9000,()=>console.log("successfully connected"));
*/
/* 
var express =require("express")
var app=express();
app.get('/',function(req,res){
    res.send("Welcome to the RestApi")
});
app.get('/square/:n',function(req,res){
    var n=req.params.n;
    res.send(`Square of ${n} is:${n*n}`)
});
app.get('/add/:a/:b',function(req,res){
    var a=Number(req.params.a);
    var b=Number(req.params.b);
    var c=a+b;
    res.send(`Add of ${a} and ${b} is : ${c}`);
});
app.listen(9000,()=>console.log("successfully connected"));

*/

const express = require("express");
const app = express();

app.use(express.json());

let users = [
    { id: 1, name: "Ali", age: 21 },
    { id: 2, name: "sara", age: 22 }
];

// POST - Add user
app.post("/users", (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        age: req.body.age
    };

    users.push(newUser);
    res.send(newUser);
});

// GET - All users
app.get("/users", (req, res) => {
    res.send(users);
});
app.get("/users123", (req, res) => {
    res.send(users);
});
app.get("/users123", (req, res) => {
    res.send(users);
});

// GET - Single user
app.get("/users/:id", (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    if (!user) return res.status(404).send("User not found");

    res.send(user);
});

// PUT - Update user
app.put("/users/:id", (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    if (!user) return res.status(404).send("user not found");

    user.name = req.body.name;
    user.age = req.body.age;

    res.send(user);
});

// DELETE - Delete user
app.delete("/users/:id", (req, res) => {

    const user = users.find(u => u.id == req.params.id);

    if (!user) return res.status(404).send("user not found");

    users = users.filter(u => u.id != req.params.id);

    res.send("User deleted successfully");
});

app.listen(3000, () => console.log("Server running on 3000"));
