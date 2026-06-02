const express = require("express");

const app = express();

app.use(express.json());

let books = [
    {
        id: 1,
        title: "JavaScript Basics",
        author: "John"
    },
    {
        id: 2,
        title: "Node.js Guide",
        author: "Smith"
    }
];

app.get("/books", (req, res) => {
    res.json(books);
});

app.post("/books", (req, res) => {

    const newBook = {
        id: books.length + 1,
        title: req.body.title,
        author: req.body.author
    };

    books.push(newBook);

    res.status(201).json(newBook);
});

app.put("/books/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    book.title = req.body.title;
    book.author = req.body.author;

    res.json(book);
});

app.delete("/books/:id", (req, res) => {

    const id = parseInt(req.params.id);

    books = books.filter(book => book.id !== id);

    res.json({
        message: "Book deleted successfully"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});