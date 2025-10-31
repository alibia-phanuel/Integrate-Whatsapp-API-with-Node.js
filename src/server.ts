import app from "./app";
import config from "./config";
import { log } from "./utils/logger";
const port = config.port;
app.listen(port, () => {
  log.info(
    `${config.appName} running in ${config.env} on http://localhost:${port}`
  );
});
