import dotenv from "dotenv";

// loads the environment variables from the .env file into process.env
dotenv.config();

const urlConfig = {
    weatherAPIKey : process.env.WEATHER_API_KEY,
    weatherUrl    : process.env.WEATHER_URL
};

export default urlConfig;