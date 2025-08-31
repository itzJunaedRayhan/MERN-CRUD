const express = require("express");
const cors = require("cors");
const databaseConnection = require("./database");
const app = express();
const port = 3000;
const bookRouter = require("./routes/bookRoutes");

app.use(express.json());
app.use(cors());

databaseConnection();

app.get('/', (req, res) => {
    res.send("Hello World");
})

app.use('/book', bookRouter);

app.listen(port, () => {
    console.log(`App is listening on port ${port}`)
});