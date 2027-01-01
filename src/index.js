import redis from "./config/redis.config.js";
import express from "express";
import { serverConfig } from "./config/index.js";
import v1Router from "./routers/v1/index.js";
import { rateLimit } from "express-rate-limit";

const PORT = serverConfig.PORT;

const app = express();

const limiter = rateLimit({
    windowMs : 60 * 1000, // time in milliseconds , here it is 1 minute
    max : 5, // maximum number of requests allowes in 1 minute
    message : "Too many requests , please try again after 1 minute" // message to display
});

// This will apply the rate limiter to all the routes
app.use(limiter);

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