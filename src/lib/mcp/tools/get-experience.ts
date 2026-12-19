import { defineTool } from "@lovable.dev/mcp-js";

const experience = [
  {
    role: "Azure DevOps Engineer",
    employer: "Wipro",
    location: "Hyderabad, India",
    period: "August 2025 – Present",
    clients: [
      {
        role: "Azure DevOps Engineer — Financial Services Migration",
        client: "Client: US-based Financial Services",
        highlights: [
          "Supported on-premises-to-Azure migration for financial services workloads, including Azure Landing Zone and shared platform services",
          "Provisioned Azure infrastructure with reusable Terraform modules to standardize environment deployments",
          "Supported Azure networking and access controls across virtual networks, subnets, network security groups, and Azure RBAC",
          "Worked with application and infrastructure teams to validate connectivity, DNS resolution, and platform dependencies during migration",
        ],
      },
    ],
  },
  {
    role: "Azure Cloud Administration, DevOps & SRE",
    employer: "Tata Consultancy Services (TCS)",
    location: "Hyderabad, India",
    period: "June 2022 – July 2025",
    clients: [
      {
        role: "Azure Cloud Administration, DevOps & SRE",
        client: "Client: US-based Education Services",
        highlights: [
          "Supported Azure infrastructure and production releases for EdTech workloads across compute, networking, storage, and Key Vault",
          "Built and maintained 20+ Azure DevOps pipelines for application builds and deployments, reducing deployment time by 70%",
          "Maintained pipelines for application deployments and Terraform-based infrastructure changes",
          "Supported AKS workloads and investigated deployment, pod health, and application connectivity issues",
          "Handled L2 production incidents in ServiceNow and used monitoring data to troubleshoot and document root causes",
          "Monitored production workloads using Datadog, Azure Monitor, Application Insights, Log Analytics, and KQL",
          "Performed Linux and Windows VM patching and post-maintenance validation during scheduled change windows",
          "Coordinated incident response with application and infrastructure teams and guided L1 associates on triage and escalation",
        ],
      },
      {
        role: "Cloud & DevOps Engineer",
        client: "Client: US-based Financial Services",
        highlights: [
          "Contributed to an on-premises-to-Azure migration and Azure Landing Zone components for financial services workloads",
          "Provisioned Azure infrastructure with Azure Bicep for repeatable resource and environment deployments",
          "Built Azure DevOps CI/CD pipelines to automate deployment of migrated workloads across environments",
          "Supported hybrid connectivity, cutover planning, and post-migration validation with application and infrastructure teams",
        ],
      },
    ],
  },
];

export default defineTool({
  name: "get_experience",
  title: "Get work experience",
  description:
    "Returns Shakeer's professional work experience: roles, clients, employers, and key responsibilities.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(experience, null, 2) }],
    structuredContent: { experience },
  }),
});
