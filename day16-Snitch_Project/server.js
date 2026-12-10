import app from "./src/app/app.js";
import connnectDB from "./src/config/db.js";


await connnectDB();

app.listen(3000, () => {
    console.log("Server is running at port 3000");
    
})