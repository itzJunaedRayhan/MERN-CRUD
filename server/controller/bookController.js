const Book = require("../models/bookModel");

const handleAddBook = async (req, res) => {
    try {
        const body = req.body;
        if (!body.BookName || !body.BookTitle || !body.Author || !body.SellingPrice) {
            return res.status(400).json({
                Message: "All Fields are required",
                Success: false,
            });
        }
        const addBook = Book.create(body);
        if (addBook) {
            return res.status(200).json({
                Message: "Data Created Successfully !",
                Success: true,
                Id: addBook?._id,
            });
        }
    } catch (error) {
        return res.status(500).json({Message : error.message, Success: false})
    }
}

const handleGetAllBookList = async (req, res) => {
    try {
        const getAllBooks = await Book.find({});
        if (getAllBooks.length) {
            return res.status(200).json({
                Message: "Data retrived Successfully",
                Success: true,
                data: getAllBooks
            })
        }
    } catch (err) {
        return res.status(500).json({
            Message : "Failed to retrived books",
            Success: false
        })
    }

}

const handleUpdateBookList = async (req, res) => {
    try {
        const body = req.body;
        if (!body.BookName || !body.BookTitle || !body.Author || !body.SellingPrice) {
            return res.status(400).json({
                Message: "All Fields are required",
                Success: false,
            });
        }
        const update = await Book.updateOne({_id : body.Id}, {$set: body});
        if (update.acknowledged) {
            res.status(200).json({
                Message: "Data Updated Successfully",
                Success: true,
            });
        }
    } catch (err) {
        return res.status(500).json({
            Message: "Failed to update data",
            Success: false
        })
    }

}

const handleBookDeleteController = async (req, res) => {
  const body = req.body;
  try {
    const deleted = await Book.deleteOne({_id: body.Id});
    console.log("deleted", deleted);
    if (deleted.acknowledged) {
      return res.json({
        Message: "Book Deleted Successfully!",
        Success: true,
      });
    }
  } catch (error) {
    return res.status(400).json({Message: error.message})    
  }
}

module.exports = {
    handleAddBook,
    handleGetAllBookList,
    handleUpdateBookList,
    handleBookDeleteController,
}