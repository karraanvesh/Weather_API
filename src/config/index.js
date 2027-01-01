import dotenv from "dotenv";

function loadenv() {
    // loads the environment variables from the .env file into process.env
    dotenv.config();

    console.log("Environment variables loaded");
}

loadenv();

const urlConfig = {
    weatherAPIKey : process.env.WEATHER_API_KEY,
    weatherUrl    : process.env.WEATHER_URL
};

export const redisConfig = {
    REDIS_SERVER_URL : process.env.REDIS_SERVER_URL || "redis://localhost:6379"
}

export const serverConfig = {
    PORT : process.env.PORT || "8080"
};

export default urlConfig;