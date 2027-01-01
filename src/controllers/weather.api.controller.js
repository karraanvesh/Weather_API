import redis from "../config/redis.config.js";
import getWeatherDataService from "../services/weather.api.service.js";

export default async function getWeatherDataController(req , res) {
    
    const cityCode = req.query.cityCode;

    const result = await getWeatherDataService(cityCode);

    let weatherData = await redis.get(cityCode);

    if(result) {

        res.status(200).json({
            message : "Cache Hit , weather data is fetched from the redis cache",
            data : JSON.parse(weatherData),
            success : true
        });
    } else if(result == false) {

        res.status(200).json({
            message : "Cache miss , weather data is fetched from visual crossing",
            data : JSON.parse(weatherData),
            success : true
        });
    } else {

        res.status(400).json({
            message : "Bad Request error",
            data : [],
            success : false
        })
    }
}