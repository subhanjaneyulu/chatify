import express from "express";
import dotEnv from "dotenv";

import authRoute from "./routes/auth.route.js"
import messageRoutes from "./routes/message.route.js"

dotEnv.config()

const PORT = process.env.PORT || 3000
const app = express()

app.use('/api/auth',authRoute)
app.use('/api/messages',messageRoutes)


app.listen(PORT,()=>{
    console.log(`Server Running at ${PORT}`)
})

