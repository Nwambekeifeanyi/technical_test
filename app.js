// 09-08-2025
import express  from "express";
import dotenv from "dotenv";
dotenv.config()
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import dbConnect from "./src/config/dbConnection.js";
import path from 'path';

import routes from "./src/routes/index.js";

const app = express();
app.use(bodyParser.json());
app.use(cookieParser())
app.use("/api", routes);



// Connect to Db
dbConnect().then(res => console.log('Connected'))
.catch(e =>{
    console.log(e);
})


app.listen(process.env.APP_PORT, ()=>{
    console.log('Server running at port http://localhost:3000');
})