import getWeatherDataService from "../services/weather.api.service.js";

export default async function getWeatherDataController() {
    try {
        const weatherData = await getWeatherDataService();

        console.log(`Weather details are : \n` , weatherData);
    } catch (error) {
        console.log(error);
    }
}