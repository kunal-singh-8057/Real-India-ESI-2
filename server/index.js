require("dotenv").config();
const express = require("express");
const app = require("../server/App/app");
const PORT = process.env.PORT;
const cors= require("cors");
const connectDB = require("../server/Utils/db");
const projectrouter = require("../server/Routes/projectsRoutes");
const userRouter = require("../server/Routes/userRoutes");
const blogRouter = require("../server/Routes/BlogRoutes");
const contactRouter = require("../server/Routes/ContactRoutes");
const admineRouter = require("../server/Routes/AdmineRoutes");
const bodyParser = require("body-parser");

connectDB();

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use("/api/v1/",projectrouter);
app.use("/api/v1/",userRouter);
app.use("/api/v1/",blogRouter);
app.use("/api/v1/",contactRouter);
app.use("/api/v1/",admineRouter);


app.listen(`${PORT}`,()=>{
    console.log(`The server is running at http://localhost:${PORT}`)
})