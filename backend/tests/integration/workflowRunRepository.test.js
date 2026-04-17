import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { listBlockedWorkflowRuns, recordWorkflowRun } from "../../src/repositories/workflowRunRepository.js";
import { createTestDatabase } from "../support/testDatabase.js";

describe("workflowRunRepository", () => {
  let database;

  beforeEach(async () => {
    database = await createTestDatabase();
  });

  afterEach(async () => {
    await database.close();
  });

  it("records blocked workflow runs for compliance and approval failures", async () => {
    await recordWorkflowRun(database.client, {
      trigger: "daily",
      agent: "Compliance_and_Trust_Agent",
      status: "blocked",
      notes: "Missing FTC disclosure in TikTok script #2."
    });

    await recordWorkflowRun(database.client, {
      trigger: "daily",
      agent: "Publisher_Agent",
      status: "success",
      notes: "Published after approvals."
    });

    const blockedRuns = await listBlockedWorkflowRuns(database.client);

    expect(blockedRuns).toHaveLength(1);
    expect(blockedRuns[0]).toMatchObject({
      trigger: "daily",
      agent: "Compliance_and_Trust_Agent",
      status: "blocked"
    });
  });
});
