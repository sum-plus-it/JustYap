import express, { json } from "express"
import authRoutes from "./routes/authRoutes"
import chatRoutes from "./routes/chatRoutes"
import messageRoutes from "./routes/messageRoutes"
import userRoutes from "./routes/userRoutes"
import { clerkMiddleware } from '@clerk/express'
import { errorHandler } from "./middleware/errorHandler"

const app = express();

app.use(express.json())

app.get("/health", (req,res) => {
    res.json({status:"ok", message:"sever is running "})
})
app.use(clerkMiddleware())

app.use("/api/auth", authRoutes)
app.use("/api/chats", chatRoutes)
app.use("/api/message", messageRoutes)
app.use("/api/users", userRoutes)

//error handler must come after all the routes and other middlewares so they can catch errors passed with next(err) or thrown inside async handlers.
app.use(errorHandler);
export default app