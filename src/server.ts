import express from "express";
import { serverConfig } from "./config/index.ts";
import pingRouter from "./routers/ping.router.ts";
import logger from "./config/logger.config.ts";
import { attachCorrelationMiddlware } from "./middlewares/correlation.middleware.ts";
const app = express();

app.use(express.json());

app.use(attachCorrelationMiddlware);
app.use("/ping", pingRouter);

app.listen(serverConfig.PORT, () => {
    logger.info(`Server is running on port ${serverConfig.PORT}`);
})