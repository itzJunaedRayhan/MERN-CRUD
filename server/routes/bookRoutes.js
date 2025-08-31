const express = require("express");
const { handleAddBook, handleGetAllBookList, handleUpdateBookList, handleBookDeleteController } = require("../controller/bookController");

const router = express.Router();

router.post('/addbook', handleAddBook);
router.get('/booklist', handleGetAllBookList)
router.put('/update', handleUpdateBookList)
router.post('/deleteBook', handleBookDeleteController);

module.exports = router;