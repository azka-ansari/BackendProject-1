import express from "express"
import connectDB from "./config/db.js"
import studentRoutes from "./routes/studentRoutes.js"

import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express()

const PORT = 5000

connectDB()
app.use(express.json())

app.use("/users", studentRoutes)

app.listen(PORT, () => {
    console.log(`Example server is running at ${PORT}`)
})