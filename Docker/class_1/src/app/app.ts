import express from "express"
import morgan from "morgan"

const  app = express();
app.use(morgan("dev"));

app.get("/",(req,res) => {
    return res.status(200).json({
        message : "Hello, World!"
    })
})

app.get("/api/health",(req,res) => {
    return res.status(200).json({
        status : "ok",
        message : "Server in running..."
    })
})

export default app; 

