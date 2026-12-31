import Redis from "ioredis";
import { redisConfig } from "./index.js";

const redisServerUrl = redisConfig.REDIS_SERVER_URL;

const redis = new Redis(redisServerUrl);

export default redis;