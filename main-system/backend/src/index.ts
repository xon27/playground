import { createApp } from "./app.js";
import { env } from "./config/env.js";

const app = createApp();

app.listen(env.port, () => {
  console.log(`Main API listening on http://localhost:${env.port}`);
  console.log(`Users API URL: ${env.usersApiUrl}`);
});
