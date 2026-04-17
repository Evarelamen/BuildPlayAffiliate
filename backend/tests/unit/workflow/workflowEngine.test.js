import { describe, expect, it } from "vitest";
import { createTriggerExecutionPlan, getPublishingGateStatus } from "../../../src/workflow/workflowEngine.js";

describe("createTriggerExecutionPlan", () => {
  it("builds ordered daily execution plan with compliance and approval gates", () => {
    const plan = createTriggerExecutionPlan("daily");

    expect(plan.orderedAgents).toEqual([
      "TikTok_Content_Agent",
      "Compliance_and_Trust_Agent",
      "Human_Approval",
      "Publisher_Agent",
      "Analytics_Agent"
    ]);
  });

  it("tracks external dependencies for weekly workflow runs", () => {
    const plan = createTriggerExecutionPlan("weekly");

    expect(plan.externalDependencies).toEqual({
      Landing_Page_Agent: ["Build_Research_Agent"],
      Compliance_and_Trust_Agent: ["TikTok_Content_Agent"]
    });
  });
});

describe("getPublishingGateStatus", () => {
  it("blocks publishing when compliance has not passed", () => {
    const gateStatus = getPublishingGateStatus({
      compliancePassed: false,
      humanApproved: true
    });

    expect(gateStatus.canPublish).toBe(false);
    expect(gateStatus.blockers).toContain("Compliance_and_Trust_Agent approval is required.");
  });

  it("allows publishing only when compliance and human approvals are complete", () => {
    const gateStatus = getPublishingGateStatus({
      compliancePassed: true,
      humanApproved: true
    });

    expect(gateStatus).toEqual({
      canPublish: true,
      blockers: []
    });
  });
});
