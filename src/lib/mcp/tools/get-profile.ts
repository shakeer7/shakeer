import { defineTool } from "@lovable.dev/mcp-js";

const profile = {
  name: "Shakeer Mohammed",
  title: "Azure DevOps Engineer | Platform Engineering | SRE",
  location: "Hyderabad, Telangana, India",
  email: "mds.shakeer@gmail.com",
    links: {
      github: "https://github.com/shakeer7",
      linkedin: "https://www.linkedin.com/in/shakeer-mohammed-384b741a2/",
      opensre: "https://github.com/Tracer-Cloud/opensre",
      substack: "https://open.substack.com/pub/shakeer7",
      website: "https://shakeer.lovable.app",
    },
  about:
    "Azure DevOps Engineer with 4+ years of experience in cloud infrastructure, CI/CD, Kubernetes, and production support. Primary experience in Azure, hands-on AWS work, and exposure to GCP; expanding into platform engineering, SRE, and AI-driven infrastructure automation.",
  mission:
    "To build scalable, secure, and automated cloud platforms that help organizations deliver software faster and improve reliability.",
};

export default defineTool({
  name: "get_profile",
  title: "Get profile",
  description:
    "Returns Shakeer Mohammed's public professional profile: name, title, location, contact email, and social/portfolio links.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(profile, null, 2) }],
    structuredContent: profile,
  }),
});
