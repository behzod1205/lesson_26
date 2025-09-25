import fs from "node:fs/promises"

const filePath = "./src/database/books.json"

export async function readB() {
    try {
        const data = await fs.readFile(filePath, "utf8")
        return JSON.parse(data)
    } catch(err){
        console.log("Error:", err)
    }
}

export async function saveB(books){
    await fs.writeFile(filePath, JSON.stringify(books, null, 2))
}