import { createClient } from "@clickhouse/client";

export default class Queries {
    constructor() {
        this.clickHoust = createClient({
            url: process.env.CLICKHOUSE_HOST,
            username: process.env.CLICKHOUSE_USERNAME,
            password: process.env.CLICKHOUSE_PASSWORD,
        })
    }

    async insert(table, values) {
        try {
            await this.clickHoust.insert({
                table: table,
                values: values,
                format: 'JSONEachRow',
            })

            return { inserted: values.length };
        } catch (error) {
            console.error('ClickHouse insertion failed:', error);
            throw new Error(`Failed to insert data: ${error.message}`);
        }
    }
}