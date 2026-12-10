import mongoose from "mongoose";
import config from "./config.js";

const ConnectDB =  async () => {

    await mongoose.connect(config.MONGO_URI);
    console.log("MongoDB is Connected");
    

} ; 

export default ConnectDB; 