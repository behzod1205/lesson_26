import express from "express"
import { readB, saveB } from "./src/functions.js"

const app = express()

app.use(express.json())

const resolveIndexByBookId = async (req, res, next)=>{
    const {
        method,
        url,
        body: data,
        params: { id },
    } = req
    console.log(`METHOD: ${method} | URL: ${url}`)

    const books = await readB()
    const bookIndex = books.findIndex(b=> b.id === id)
    if (bookIndex === -1){
        return res.status(404).send({
            message: `#${id} book not found⚠️`
        })
    }

    req.books = books
    req.bookIndex = bookIndex
    req.book = books[bookIndex]
    req.data = data
    next()
}


app.get("/books", async (req, res)=>{
    const books = await readB()
    res.json(books)
})

app.get("/books/:id", resolveIndexByBookId, (req, res)=>{
    res.send(req.book)
})

app.post("/books", async (req, res)=>{
    const books = await readB()

    const newBook = { id: Math.random().toString(36).substr(2, 9), ...req.body}
    books.push(newBook)
    await saveB(books)
    res.json(await readB())
})

app.put("/books/:id", resolveIndexByBookId, async (req, res)=>{
    req.books[req.bookIndex] = { ...req.book, ...req.data }
    await saveB(req.books)
    res.send(req.books)
})

app.delete("/books/:id", resolveIndexByBookId, async (req, res)=>{
    req.books.splice(req.bookIndex, 1)
    await saveB(req.books)
    res.send(req.books)
})

const PORT = process.env.PORT || 3535

app.listen(PORT, ()=>{
    console.log(`Server is running on PORT ${PORT}`)
})