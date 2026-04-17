const CREATE_WORKFLOW_RUNS_TABLE = `
  CREATE TABLE IF NOT EXISTS workflow_runs (
    id SERIAL PRIMARY KEY,
    trigger VARCHAR(32) NOT NULL,
    agent VARCHAR(128) NOT NULL,
    status VARCHAR(32) NOT NULL,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
`;

export async function createWorkflowRunTable(client) {
  await client.query(CREATE_WORKFLOW_RUNS_TABLE);
}

export async function recordWorkflowRun(client, { trigger, agent, status, notes = null }) {
  const query = `
    INSERT INTO workflow_runs (trigger, agent, status, notes)
    VALUES ($1, $2, $3, $4)
    RETURNING id, trigger, agent, status, notes, created_at;
  `;

  const result = await client.query(query, [trigger, agent, status, notes]);
  return result.rows[0];
}

export async function listBlockedWorkflowRuns(client) {
  const query = `
    SELECT id, trigger, agent, status, notes, created_at
    FROM workflow_runs
    WHERE status = 'blocked'
    ORDER BY created_at ASC;
  `;

  const result = await client.query(query);
  return result.rows;
}
