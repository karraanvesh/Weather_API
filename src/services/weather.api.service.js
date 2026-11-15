import getWeatherDataRepository from "../repository/weather.api.repository.js";

export default async function getWeatherDataService() {
    try {
        const data = await getWeatherDataRepository();

        return data;
    } catch (error) {
        console.log(error);
    }
}