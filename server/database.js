const mongoose = require("mongoose");

const databaseConnection = async () => {
    await mongoose.connect('mongodb://127.0.0.1:27017/bookstore')
    .then(() => {
        console.log("Database Connected Successfully");
    }).catch((err) => {
        console.log("Failed to connect Database", err);
    })
}






module.exports = databaseConnection;