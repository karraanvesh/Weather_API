import urlConfig from "../config/index.js";
import axios from "axios";

export default async function getWeatherDataRepository(cityCode) {
    try {
        const url = urlConfig.weatherUrl + `${cityCode}?unitGroup=metric&key=${urlConfig.weatherAPIKey}`;

        console.log(url);

        const response = await axios.get(url);

        if(!response) {
            throw new Error("Bad Request error , unable to fetch data");
        }

        const weatherData = response.data;

        return weatherData;

    } catch (error) {
        console.log(error);
    }
}
