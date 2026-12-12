const mongoose = require('mongoose');
const express = require('express');
const app = express();
const Book = require('./models/bookSchema');
const uri = 'mongodb+srv://sarahayman744_db_user:sarah2006@cluster0.dxjaonj.mongodb.net/'


const databaseconnect = async () => {

    try {
        await mongoose.connect(uri);
        console.log('successful connection to mongodb');
    } catch (error) {
        console.log(error);

    }
}



//middleware to turn JSON into JS object
app.use(express.json());




// GET all books
app.get('/books', async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET one book
app.get('/books/:id', async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }

        res.json(book);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST - Add a book
app.post('/books', async (req, res) => {
    try {
        const savedBook = await Book.create(req.body);
        res.status(201).json(savedBook);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE a book
app.delete('/books/:id', async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);

        if (!deletedBook) {
            return res.status(404).json({ error: 'Book not found' });
        }

        res.json({ message: 'Book deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(5000, async () => {
    console.log("Server running on port 5000");
    await databaseconnect();
});