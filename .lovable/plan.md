# Resume integration and portfolio alignment

## Goal

Make the uploaded resume available as a public PDF download and align the portfolio's profile, experience, skills, and public MCP profile with the resume. Preserve the existing education and certifications that are not contradicted by the resume.

## Work

1. Add `Shakeer_Mohammed.pdf` as a Lovable Asset and connect a clearly labeled “Download resume” button in the contact area. Keep it out of the hero CTA row so the phone layout does not become crowded.
2. Update the profile and hero summary to reflect the resume's 4+ years of experience, Azure-first background, hands-on AWS work, GCP exposure, and focus on Azure DevOps, platform engineering, SRE, Kubernetes, CI/CD, and infrastructure as code.
3. Show two separate migration engagements:
   - Wipro, August 2025–present: on-premises-to-Azure migration, Azure Landing Zone/shared services, reusable Terraform modules, networking/access controls, and migration connectivity validation, following the uploaded resume.
   - TCS, June 2022–July 2025: retain the earlier Financial Services migration work, including Azure Bicep provisioning and Azure DevOps CI/CD, alongside the resume-aligned EdTech work. Keep client names generic as they are now.
4. Refresh the TCS EdTech highlights, displayed skills, and achievement/profile copy from the resume without inventing new metrics. Retain existing education and credentials, since the resume's shorter list does not contradict them.
5. Keep the website and its MCP profile, experience, and skills tools aligned; update the README's matching profile/work summary where it repeats the old details.

## Technical details

- Store only the Lovable Asset `.asset.json` pointer in the project; do not commit the PDF binary.
- No database or schema changes are needed.
- Keep experience dates and details consistent in the website, JSON-LD, and MCP experience tool.
- Preserve the existing mobile navigation and responsive hero layout.

## Verification

- Confirm the new PDF button is visible and the linked file opens or downloads successfully.
- Check the portfolio at phone and desktop sizes for layout issues and confirm both migration entries and updated profile details render correctly.
- Check the latest preview build result and verify the MCP profile/experience/skills responses match the website.