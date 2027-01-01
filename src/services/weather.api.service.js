import redis from "../config/redis.config.js";
import getWeatherDataRepository from "../repository/weather.api.repository.js";

export default async function getWeatherDataService(cityCode) {
    try {

        const value = await redis.get(cityCode);

        if(value) {

            // cache hit
            return true;
        } else {
            // cache miss , call the weather api service

            let weatherData = await getWeatherDataRepository(cityCode);

            if(!weatherData) {
                throw new Error("Bad Request error");
            }

            weatherData = JSON.stringify(weatherData , null , 2);

            await redis.set(cityCode , weatherData , 'EX' , 120);

            return false;
        }
    } catch (error) {
        console.log(error);
    }
}