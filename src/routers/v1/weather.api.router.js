// import getWeatherDataController from "../controllers/weather.api.controller.js";

// export default function weatherRouter() {
//     getWeatherDataController();
// }

import express from "express";
import getWeatherDataController from "../../controllers/weather.api.controller.js";

const weatherRouter = express.Router();

weatherRouter.get('/' , getWeatherDataController);

export default weatherRouter;