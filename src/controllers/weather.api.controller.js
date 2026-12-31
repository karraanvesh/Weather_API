import { getWeatherDataRedis } from "../repository/weather.api.repository.js";

export default async function getWeatherDataController() {
    try {
        const cityCode = "London,UK";
        const weatherData = await getWeatherDataRedis(cityCode);

        console.log(`Weather details are : \n` , weatherData);
    } catch (error) {
        console.log(error);
    }
}