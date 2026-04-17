export const WORKFLOW_AGENTS = {
  Build_Research_Agent: {
    triggers: ["monthly"],
    dependsOn: []
  },
  TikTok_Content_Agent: {
    triggers: ["daily"],
    dependsOn: []
  },
  Landing_Page_Agent: {
    triggers: ["weekly"],
    dependsOn: ["Build_Research_Agent"]
  },
  Email_Funnel_Agent: {
    triggers: ["weekly"],
    dependsOn: ["Landing_Page_Agent"]
  },
  Compliance_and_Trust_Agent: {
    triggers: ["daily", "weekly", "monthly"],
    dependsOn: ["TikTok_Content_Agent", "Landing_Page_Agent", "Email_Funnel_Agent"]
  },
  Human_Approval: {
    triggers: ["daily", "weekly", "monthly"],
    dependsOn: ["Compliance_and_Trust_Agent"]
  },
  Publisher_Agent: {
    triggers: ["daily", "weekly"],
    dependsOn: ["Human_Approval"]
  },
  CRO_Optimization_Agent: {
    triggers: ["weekly"],
    dependsOn: ["Publisher_Agent"]
  },
  Analytics_Agent: {
    triggers: ["daily", "weekly", "monthly"],
    dependsOn: ["Publisher_Agent"]
  }
};
