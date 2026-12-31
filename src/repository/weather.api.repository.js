import urlConfig from "../config/index.js";
import axios from "axios";
import redis from "../config/redis.config.js";

export default async function getWeatherDataRepository(cityCode) {
    try {
        const url = urlConfig.weatherUrl + `${cityCode}London,UK?unitGroup=metric&key=${urlConfig.weatherAPIKey}`;

        const response = await axios.get(url);

        const weatherData = response.data;

        return weatherData;

    } catch (error) {
        console.log(error);
    }
}

export async function getWeatherDataRedis(cityCode) {
    try {
        const key = cityCode;

        const value = await redis.get(key);

        if(!value) {
            console.log("Cache miss , fetching data from the weather API");

            const weatherAPIData = await getWeatherDataRepository(cityCode);

            const key = cityCode;
            const value = JSON.stringify(weatherAPIData);

            await redis.set(key, value, 'EX', 60);

            return weatherAPIData;
        } else {

            console.log("Cache hit , fetching data from the cache");

            const weatherData = JSON.parse(value , null , 2);

            return weatherData;
        }
    } catch (error) {
        console.log("Something went wrong" , error);
    }
}