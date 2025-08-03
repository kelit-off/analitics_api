import Ingestion from "../../lib/core/ingestion.js";

export default async function Routes(app) {
  	app.post('/collect/data', async (request, reply) => {
    	try {
			const result = await Ingestion(request.body);
			return reply.code(204).send(result); // send 204 No Content + optional result
		} catch (err) {
			app.log.error(err);
			return reply.code(500).send({ error: err.message });
		}
  	});
}