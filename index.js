require('dotenv').config();
const express = require('express');
const connection = require('./connection')
const URL = require('./models/url')
const urlroute = require('./routes/url');
const app = express();
const PORT = 8001;

app.use(express.json());
app.use("/url", urlroute);
app.get('/:shortID', async function(req,res){
    const shortID = req.params.shortID;
    const entry = await URL.findOneAndUpdate({
        shortID
    },{ $push: {
        visitHistory: {
            timeStamp: Date.now(),
        }
    }})

    return res.redirect(entry.redirectURL);
});
app.listen(PORT, function(){
    console.log(`server is running on:  ${PORT}`)}
);
