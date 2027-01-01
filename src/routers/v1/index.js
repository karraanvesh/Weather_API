import express from "express";
import weatherRouter from "./weather.api.router.js";

const v1Router = express.Router();

v1Router.use('/weather' , weatherRouter);

export default v1Router;