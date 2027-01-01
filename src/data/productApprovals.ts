// Stable review numbers. Change each decision independently of preview mode.
export const productApprovals = {
  1: true, // Two assessments
  2: true, // Evidence from the learner
  3: true, // Appeals
  4: true, // Access history
  5: true, // Interruptions
  6: true, // Mood changes
  7: true, // Guided hints
  8: true, // Retry a moment
  9: true, // Coaching questions
  10: true, // Real conversation follow-up
  11: true, // Scenario criteria
  12: true, // Document and transcript drafts
  13: true, // Scenario approval
  14: true, // Practice paths
  15: true, // Team skills
  16: true, // Report export
  17: true, // Sign-on and provisioning
  18: true, // Practice coach
  19: true, // Feedback assistant
  20: true, // Scenario assistant
  21: true, // Custom agents
  22: true, // Alert routing record
  23: true, // Regulatory reports
  24: true, // Maintenance approvals
  25: true, // API journeys
  26: true, // Certificates, domains, DNS and jobs
  27: true, // Server resources
  28: true, // Alert destinations
  29: true, // On-call schedules
  30: true, // Alert grouping
  31: true, // Post-incident reviews
  32: true, // Status page
  33: true, // Service objectives and reports
  34: false, // Monitor imports withdrawn
  35: true, // Incident AI help
  36: true, // Scoring explanation
  37: true, // Data rights
  38: true, // Voice recording
  39: true, // Hindi
  40: true, // Bengali
  41: true, // Tamil
  42: true, // Telugu
  43: true, // Marathi
  44: true, // Gujarati
  45: true, // Kannada
  dependencyMap: true,
  providerStatus: true,
  draftCheck: true,
  internalChecks: true,
  browserJourneys: true,
  alertIntake: true,
  routeTest: true,
  incidentRoles: true,
  aiInvestigation: true,
  privateStatus: true,
  downtimeRecord: true,
  wallboards: true,
  clientWorkspaces: true,
  apiAndCli: true,
  integrations: true,
};

export type ProductApproval = keyof typeof productApprovals;
