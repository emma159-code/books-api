import express from "express";
import "dotenv/config";
import { PrismaClient } from "./generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";

const app = express();
const PORT = 3000;

app.use(express.json());

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

app.get("/", (req, res) => {
  res.send("Books API is running!");
});


app.get("/test-db", async (req, res) => {
  try {
    await prisma.$connect();

    res.status(200).json({
      message: "Database connected successfully!",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Database connection failed",
    });
  }
});


app.post("/books", async (req, res) => {
  try {
    const { title, author, genre, pages, isbn } = req.body;

    // Check required fields
    if (!title || !author || !pages || !isbn) {
      return res.status(400).json({
        message: "Title, author, pages and ISBN are required",
      });
    }

    // Create a new book
    const book = await prisma.book.create({
      data: {
        title,
        author,
        genre,
        pages,
        isbn,
      },
    });

    res.status(201).json(book);

  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        message: "A book with this ISBN already exists",
      });
    }

    console.error(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
});


// Get all books
app.get("/books", async (req, res) => {
  try {
    const books = await prisma.book.findMany();

    res.status(200).json(books);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
});


app.get("/books/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const book = await prisma.book.findUnique({
      where: { id },
    });

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    res.status(200).json(book);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
});


app.put("/books/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const { title, author, genre, pages, isbn, available } = req.body;

    const updatedBook = await prisma.book.update({
      where: { id },
      data: {
        title,
        author,
        genre,
        pages,
        isbn,
        available,
      },
    });

    res.status(200).json(updatedBook);

  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    if (error.code === "P2002") {
      return res.status(409).json({
        message: "This ISBN already exists",
      });
    }

    console.error(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
});


app.delete("/books/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.book.delete({
      where: { id },
    });

    res.status(204).send();

  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    console.error(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
