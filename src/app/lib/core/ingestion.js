import Queries from "./queries.js";

export default async function Ingestion() {
    
        let normalizedData;
    
        if (Array.isArray(data) && typeof data[0] === "string") {
            normalizedData = JSON.parse(data[0]); // parse la string JSON
        } else if (Array.isArray(data)) {
            normalizedData = data; // déjà un tableau d’objets
        } else if (typeof data === "string") {
            normalizedData = JSON.parse(data); // string JSON simple
        } else {
            normalizedData = [data]; // objet unique
        }
    
        const preparedData = normalizedData.map((item) => (item),{
            visitor_id: item.visitor_id,  // Fixed typo: was "vistor_id"
            site_id: item.site_id,
            event_type: item.event_type,
            data: JSON.stringify(item.data),
            // timestamp: item.timestamp || new Date().toISOString(), // Added timestamp handling
        });
        
        new Queries().insert('data', preparedData)
}