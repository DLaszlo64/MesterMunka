import express from "express"
import mysql from "mysql2/promise"
import "dotenv/config"
import "cors"

const app = express()
const PORT = 3000

app.use(express.json())


app.get("/", (req, res) =>{
    res.send("Müködik a Backend")
})


app.listen(PORT, () =>{
    console.log(`A szerver fut a http://localhost:${PORT}`)
})