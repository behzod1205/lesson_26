import express from "express"
import { readB, saveB } from "./src/functions.js"

const app = express()

app.use(express.json())

function getInfo(req){
    return{ 
        method: req.method,
        url: req.url,
        data: req.body,
        params: req.params
    }
}

app.get("/books", async (req, res)=>{
    const info = getInfo(req)
    console.log(`METHOD: ${info.method} | URL: ${info.url}`)
    const books = await readB()
    res.json(books)
})

app.post("/books", async (req, res)=>{
    const info = getInfo(req)
    console.log(`METHOD: ${info.method} | URL: ${info.url}`)
    const books = await readB()

    const newBook = { id: Math.random().toString(36).substr(2, 9), ...info.data}
    books.push(newBook)
    await saveB(books)
    res.json(await readB())
})

app.put("/books/:id", async (req, res)=>{
    const info = getInfo(req)
    const data = info.data
    const { id } = info.params
    console.log(`METHOD: ${info.method} | URL: ${info.url}`)

    const books = await readB()
    const bookIndex = books.findIndex(b=> b.id === id)
    if (bookIndex === -1){
        res.status(404)
        res.send({
            message: `#${id} book not found⚠️`
        })
    }

    const book = books[bookIndex]
    console.log({book})

    books.splice(bookIndex, 1, {...book, ...data})
    await saveB(books)
    res.send(books)
})

app.delete("/books/:id", async (req, res)=>{
    const info = getInfo(req)
    const { id } = info.params
    console.log(`METHOD: ${info.method} | URL: ${info.url}`)

    const books = await readB()
    const bookIndex = books.findIndex(b=> b.id === id)
    if (bookIndex === -1){
        res.status(404)
        res.send({
            message: `#${id} book not found⚠️`
        })
        return
    }

    books.splice(bookIndex, 1)
    await saveB(books)
    res.send(books)
})

const PORT = process.env.PORT || 3535

app.listen(PORT, ()=>{
    console.log(`Server is running on PORT ${PORT}`)
})