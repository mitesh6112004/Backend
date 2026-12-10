import "dotenv/config"
import app from "./app/app.js";
import connectDB from "./config/db.js";


await connectDB(); 

app.listen(3000, () => {
    console.log("Server is running at port 3000");
    
})