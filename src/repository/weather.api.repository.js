import urlConfig from "../config/url.config.js";
import axios from "axios";

export default async function getWeatherDataRepository() {
    try {

        const url = urlConfig.weatherUrl + `London,UK?unitGroup=metric&key=${urlConfig.weatherAPIKey}`;

        const response = await axios.get(url);

        const weatherData = response.data;

        return weatherData;
    } catch (error) {
        console.log(error);
    }
}