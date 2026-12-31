import weatherRouter from "./routers/weather.api.router.js";
import redis from "./config/redis.config.js";

redis.on("connect" , () => {
    console.log("Connected to Redis");
});

redis.on("error" , (err) => {
    console.error("Redis connection error : " , err);
});

weatherRouter();