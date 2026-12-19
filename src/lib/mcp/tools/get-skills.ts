import { defineTool } from "@lovable.dev/mcp-js";

const skills = {
  cloud: ["Microsoft Azure", "Amazon Web Services (AWS)", "Google Cloud Platform (GCP)"],
  azureServices: [
    "Azure Kubernetes Service (AKS)",
    "Virtual Machines",
    "Storage",
    "Key Vault",
    "Azure Monitor",
    "Log Analytics",
    "Application Insights",
  ],
  devopsAutomation: [
    "Azure DevOps",
    "GitHub Actions",
    "Argo CD",
    "Git",
    "CI/CD Pipelines",
  ],
  containers: ["Docker", "Kubernetes", "Helm"],
  infrastructureAsCode: [
    "Terraform",
    "Azure Bicep",
    "Ansible",
  ],
  monitoring: [
    "Datadog",
    "Azure Monitor",
    "Application Insights",
    "Log Analytics",
    "Prometheus",
    "Grafana",
    "KQL",
  ],
  identityAndAccess: ["Microsoft Entra ID", "Azure RBAC", "Managed Identities"],
  operatingSystems: ["Linux", "Windows Server"],
  networking: ["VNets", "VPCs", "Subnets", "DNS", "Load Balancers", "NSGs", "Private Endpoints"],
  scripting: ["Python", "Bash", "PowerShell"],
  aiOps: ["LLMs and RAG", "Chatbot proof of concept"],
  interests: [
    "DevOps",
    "Cloud Engineering",
    "Kubernetes",
    "Platform Engineering",
    "MLOps",
    "AI Infrastructure",
    "Automation",
    "SRE",
  ],
};

export default defineTool({
  name: "get_skills",
  title: "Get skills",
  description:
    "Returns Shakeer's resume-aligned technical skills grouped by cloud, Azure services, DevOps, containers, infrastructure as code, monitoring, identity, operating systems, networking, scripting, and AIOps.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(skills, null, 2) }],
    structuredContent: skills,
  }),
});
