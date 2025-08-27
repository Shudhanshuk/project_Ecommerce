const port= 5000;
const express = require('express');
const app=express();
const mongoose = require('mongoose');
const cors = require('cors');
const jwt=require("jsonwebtoken");
const multer=require("multer");
const path=require("path");
const { error } = require('console');
const DB="mongodb+srv://shudhanshuk154:0rPVT1oovhjH3k4t@cluster0.po3zw.mongodb.net/"


app.use(express.json());
app.use(cors());

mongoose.connect(DB,{
    // useNewUrlParser:true,
    // useCreateIndex:true,
    // useUnifiedTopology:true,
    // useFindAndModify:false

}).then(()=>{
    console.log(" database connection is successful");
}).catch((err)=>{
    console.log(" database is not connected",err)
})

// API Creation

app.get("/",(req,res)=>{
    res.send("Welcome to EKART API");
})

//Image Storage Engine

const Storage=multer.diskStorage({
    destination:"./Upload/images",
    filename:(req,file,cb)=>{
        return cb(null,`${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
    }
})

const Upload=multer({storage:Storage})

// Creating upload endpoint for images
app.use("/images",express.static("Upload/images"));

app.post("/Upload", Upload.single("Product"), (req, res) => {
    if (req.file) {
        res.json({
            success: 1,
            image_url: `http://localhost:${port}/images/${req.file.filename}`
        });
    } else {
        res.status(400).json({ success: 0, message: "File upload failed" });
    }
});


// Schema for Creating Products

const Product=mongoose.model("Product",{
    id:{
        type:Number,
        required:true,
    },
    name:{
        type:String,
        required:true,
    },
    image:{
        type:String,
        required:true,
    },
    Category:{
        type:String,
        required:true,
    },
    new_price:{
        type:Number,
        required:true,
    },
    old_price:{
        type:Number,
        required:true,
    },
    date:{
        type:Date,
        default:Date.now,

    },
    avilable:{
        type:Boolean,
        default:true,
    }
})
app.post("/addProduct",async(req,res)=>{
    let Products =await Product.find({});
    let id;
    if(Products.length>0){
        let last_Product_array= Products.slice(-1);
        let last_Product= last_Product_array[0];
        id=last_Product.id+1;
    }
    else{
        id=1;
    }
    const product=new Product({
        id:id,
        name:req.body.name,
        image:req.body.image,
        Category:req.body.Category,
        new_price:req.body.new_price,
        old_price:req.body.old_price,
    });
    console.log(product);
    await product.save();
    console.log ("saved");
    res.json({
        success:true,
        name:req.body.name,
    })
})

//Creating API For deleting products
app.post("/deleteProduct",async(req,res)=>{
    await Product.findOneAndDelete({id:req.body.id});
    console.log("Deleted");
    res.json({
        success:true,
        name:req.body.name
    })
})

// Creating API for getting all products

app.get("/allProducts",async(req,res)=>{
    let products= await Product.find({});
    console.log("All Products fetched");
    res.send(products);
})
app.listen(port,(error)=>{
    if(!error){
        console.log("server running on port"+port)
    }
    else
    {
        console.log("Error : "+error)
    }
})










