import fastify from "fastify";
import dotenv from "dotenv";
import Routes from "./src/app/api/collect/routes.js";

const app = fastify({
    logger: true,
})

dotenv.config();

app.register(Routes);
const start = async () => {
  try {
    await app.listen({ port: 3000 })
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}
start()