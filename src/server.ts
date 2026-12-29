import express from "express";
import { serverConfig } from "./config/index.ts";
import pingRouter from "./routers/ping.router.ts";
import logger from "./config/logger.config.ts";
import { attachCorrelationMiddlware } from "./middlewares/correlation.middleware.ts";
import { appErrorHandler, genericErrorHandler } from "./middlewares/error.middleware.ts";
const app = express();

app.use(express.json());

app.use(attachCorrelationMiddlware);

app.use("/ping", pingRouter);

app.use(appErrorHandler);
app.use(genericErrorHandler);

app.listen(serverConfig.PORT, () => {
    logger.info(`Server is running on port ${serverConfig.PORT}`);
})