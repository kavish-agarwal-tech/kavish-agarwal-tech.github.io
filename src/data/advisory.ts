// Set this to the public HTTPS booking URL after configuring your scheduler.
export const bookingUrl = "";

export const services = [
  {
    id: "architecture-assessment", number: "01", title: "Architecture & Platform Assessment",
    situation: "Your platform is growing, but technical debt, reliability issues, or competing designs are making the next move unclear.",
    outcome: "A clear view of the risks, tradeoffs, and changes that deserve attention first.",
    deliverables: ["Review of architecture, dependencies, and operational concerns", "Prioritized findings and decision options", "A practical action roadmap for your engineering team"],
    format: "A focused assessment with an agreed scope and written recommendations.",
    caseSlug: "decisioning-platform", caseLabel: "Reusable platform experience",
  },
  {
    id: "modernization-strategy", number: "02", title: "Modernization Strategy",
    situation: "A critical legacy system needs to evolve while the business continues to rely on it.",
    outcome: "A staged path forward that accounts for business continuity, migration risk, and delivery constraints.",
    deliverables: ["Current-state constraints and target architecture", "Phased migration and coexistence approach", "Dependencies, risk controls, and sequencing recommendations"],
    format: "A strategy engagement, with optional guidance through implementation decisions.",
    caseSlug: "platform-modernization", caseLabel: "Mission-critical modernization experience",
  },
  {
    id: "enterprise-ai", number: "03", title: "Enterprise AI Advisory",
    situation: "You want to apply AI to real workflows and need to decide what is useful, feasible, and ready for production.",
    outcome: "A practical AI direction grounded in your workflows, data boundaries, and operating model.",
    deliverables: ["Use-case prioritization and feasibility assessment", "Workflow and integration architecture", "Evaluation, human oversight, and governance recommendations"],
    format: "An advisory engagement that can include a bounded prototype to test key assumptions.",
    caseSlug: "technology-strategy", caseLabel: "Technology evaluation experience",
  },
  {
    id: "fractional-leadership", number: "04", title: "Fractional Architecture Leadership",
    situation: "Your team needs recurring senior technical guidance to align product goals, architecture, and engineering execution.",
    outcome: "An experienced technical partner who helps teams make decisions and build the capability to carry them forward.",
    deliverables: ["Architecture direction and decision reviews", "Technical mentoring and engineering practices", "Product and engineering alignment on agreed priorities"],
    format: "Ongoing involvement with responsibilities, cadence, and outcomes agreed together.",
    caseSlug: "engineering-multiplier", caseLabel: "Engineering leadership experience",
  },
];

export const engagementSteps = [
  { number: "01", title: "Understand", description: "Start with your business objective, current constraints, and the decisions you need to make." },
  { number: "02", title: "Assess", description: "Review the relevant systems, plans, and team perspectives. Agree on the scope and deliverables." },
  { number: "03", title: "Recommend", description: "Make priorities, options, and tradeoffs explicit in a practical plan your team can use." },
  { number: "04", title: "Support execution", description: "Provide ongoing guidance where useful, with clear ownership and knowledge transfer." },
];

export const caseRelevance: Record<string, string> = {
  "platform-modernization": "Your organization needs to modernize a critical system through controlled migration while preserving business continuity.",
  "decisioning-platform": "Multiple products are duplicating capabilities and you need a shared platform that teams can adopt and extend.",
  "real-time-payments": "Latency, resilience, cloud cost, and operational readiness shape the business value of your platform.",
  "engineering-multiplier": "Teams need more consistent architecture decisions, clearer ownership, and stronger technical leaders.",
  "technology-strategy": "You need to evaluate a technology direction against business workflows and operating constraints before committing further.",
};
