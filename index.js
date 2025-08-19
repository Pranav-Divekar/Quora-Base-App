//generating unique id's
const { v4: uuidv4 } = require('uuid');

const express = require("express");
const app=express();

const methodOverride = require("method-override");
app.use(methodOverride('_method'));

let port=8080;
app.listen(port,()=>{
    console.log(`Listening on ${port}` );
});

const path=require("path");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

//so that app can understand POST request incoming data
app.use(express.urlencoded({extended:true}));

app.get("/",(req,res)=>{
res.send("Welcome to Quora");
});

//actual code
let posts=[{
    id:uuidv4(),
    uname:"pranav",
    content:"Today we will be training Back Biceps and Forearms"
},{
    id:uuidv4(),
    uname:"omkar",
    content:"Chest Day, Best Day !!"
},{
    id:uuidv4(),
    uname:"raman",
    content:"Padhle bhai :)"
},{
    id:uuidv4(),
    uname:"pranav",
    content:"hello"
},{
    id:uuidv4(),
    uname:"pranav",
    content:"i'm under water"
}];

app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
});

app.get("/newpost",(req,res)=>{
    res.render("newpost.ejs");
});


app.post("/post",(req,res)=>{
    let {uname,content}=req.body;
    posts.push({
        uname,content:content,id:uuidv4()
    });
    console.log(posts);
    res.redirect("/posts");
});

app.get("/post/:id",(req,res)=>{
let {id} = req.params;
let content = posts.find((p)=>id === p.id);
console.log(content);
console.log(id);

res.render("individuals.ejs",{id,content});
});


app.get("/post/:id/edit",(req,res)=>{
    let {id} = req.params;
    let content = posts.find((p)=>id === p.id);
    console.log(content);
    console.log(id);
    
    res.render("editform.ejs",{content});
    });

//updating posts, onclicking button sends request to .../edit
app.get("/post/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post = posts.find((p)=>id === p.id);
    let content = post.content;
    let uname = post.uname;
    res.render("editform.ejs",{content,uname});

});

//patch request for updating values
app.patch("/post/:id",(req,res)=>{
    let {id}=req.params;
    let newcontent = req.body.content;
    let post = posts.find((p)=>id === p.id);
    post.content=newcontent;
    console.log(post);
    console.log(id);
   res.redirect("/posts");
});

//deleting post
app.delete("/post/:id",(req,res)=>{
let {id} = req.params;
 posts = posts.filter((p)=>id !== p.id);
res.redirect("/posts");
});