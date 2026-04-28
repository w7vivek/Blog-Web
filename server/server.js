const express = require('express');
const cors = require('cors');
const app = express();
const mongoose = require('mongoose');
require('dotenv').config();

// Export the User for Model folder
const User = require('./model/Add_User');

// Export the Blog for Model folder
const Blog = require('./model/Add_Blog');

app.use(cors());
app.use(express.json());
const PORT = process.env.PORT;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connect");
        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.log("DataBase connectivity error");
        console.log(err);
    });

// Add_User 
app.post('/registerData', async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.json(user);
    } catch (err) {
        console.log(err);
    }
})

app.get('/userData', async(req, res) => {
    try {
        const user = await User.find()
        res.json(user);
    } catch (err) {
        console.log(err);
    }
})

app.get('/userByEmail/:email', async (req, res) => {
    try {
        const user = await User.findOne({
            email: req.params.email
        });

        res.json(user);

    } catch (err) {
        console.log(err);
    }
});

// Add_Blog

app.post('/blogAdd',async(req,res)=>{
    try{
        const BlogData = await Blog.create(req.body);
        res.json(BlogData);
    }catch(err){
        console.log("Error in Backend Blog Adding")
    }
});

app.get('/blogDisplay', async(req, res) => {
    try {
        const BlogData = await Blog.find();
        res.json(BlogData);
    } catch (err) {
        console.log(err);
    }
});

app.delete('/blogDisplay/:id',async(req,res)=>{
    try{
        await Blog.findByIdAndDelete(req.params.id);
        res.json({message : "Successfully Deleted"});
    }catch(err){
        console.log("Error in deleteing the data in backend")
    }
})