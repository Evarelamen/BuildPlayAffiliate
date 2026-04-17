import { newDb } from "pg-mem";
import { createWorkflowRunTable } from "../../src/repositories/workflowRunRepository.js";

export async function createTestDatabase() {
  const inMemoryDatabase = newDb();
  const { Client } = inMemoryDatabase.adapters.createPg();
  const client = new Client();

  await client.connect();
  await createWorkflowRunTable(client);

  return {
    client,
    close: async () => {
      await client.end();
    }
  };
}
