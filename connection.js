const mongoose = require("mongoose");
const mongoURI = process.env.mongoURI
const connection = mongoose.connect(mongoURI)
.then(() => console.log("DB connected!"))
.catch(err => console.log("mongoose connection error", err));

module.exports = {
    connection
}