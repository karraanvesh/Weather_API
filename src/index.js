import redis from "./config/redis.config.js";
import express from "express";
import { serverConfig } from "./config/index.js";
import v1Router from "./routers/v1/index.js";

const PORT = serverConfig.PORT;

const app = express();

app.use(express.json());

app.use('/api/v1' , v1Router);

app.listen(PORT , async () => {

    console.log(`Server started at PORT : ${PORT}`);

    redis.on("connect" , () => {
        console.log("Connected to Redis");
    });

    redis.on("error" , (err) => {
        console.error("Redis connection error : " , err);
    });
});