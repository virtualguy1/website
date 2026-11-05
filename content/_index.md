+++
title = "Abhinav Srivastav — DevOps Engineer"
description = "Azure DevOps engineer specializing in Terraform-based IaC, CI/CD automation, and embedded DevSecOps."

# Everything on the home page lives below. Text fields accept Markdown,
# e.g. **bold** or [a link](https://example.com).

[extra]
intro = """
Azure DevOps Engineer specializing in Terraform-based IaC, CI/CD
automation, and embedded DevSecOps. Experienced in cloud migrations,
Kubernetes, and cross-functional collaboration across dev, security,
and ops teams.
"""

# ---------------------------------------------------------------------------
# EXPERIENCE: newest job first. To add a job, copy a whole [[extra.jobs]]
# block (with its [[extra.jobs.groups]]) and paste it above this one.
# ---------------------------------------------------------------------------

[[extra.jobs]]
dates = "2023 – present"
title = "SDE - 1 at Deloitte"

[[extra.jobs.groups]]
label = "CI/CD"
points = [
  "Architected and implemented end-to-end CI/CD pipelines using Azure DevOps and GitHub Actions for 23 applications, reducing release cycle time by 40% and eliminating 6 hours/week of manual deployment effort.",
  "Drove DevSecOps adoption by integrating tfsec, TruffleHog, TFLint, and Super-Linter into CI/CD pipelines, enforcing shift-left security and identifying/blocking 50+ vulnerabilities and infrastructure misconfigurations before production.",
]

[[extra.jobs.groups]]
label = "Infrastructure"
points = [
  "Designed and managed Azure infrastructure as code using Terraform across development, staging, and production environments, standardizing provisioning for 10+ Azure resources and reducing configuration drift.",
  "Developed reusable Terraform modules for Azure Landing Zone components, including VNets, NSGs, Key Vault, Log Analytics, and Azure Policy assignments, reducing environment onboarding time from 2 days to 2 hours.",
  "Implemented automated Terraform infrastructure testing using Terratest, validating infrastructure configurations before deployment and reducing infrastructure-related incidents by 15%.",
]

[[extra.jobs.groups]]
label = "Governance"
points = [
  "Configured Azure Management Group hierarchy and RBAC for the Landing Zone, implementing least-privilege access and subscription-level governance guardrails across 4 teams.",
  "Reduced Azure cloud expenditure by 20% by leveraging OpenCost to analyze resource utilization, identify over-provisioned workloads, and drive resource right-sizing initiatives.",
]

[[extra.jobs.groups]]
label = "OpenShift"
points = [
  "Contributed to the migration of applications to Red Hat OpenShift, creating and managing Kubernetes/OpenShift manifests for application deployments and configuring ConfigMaps and Routes for environment-specific configuration and external access.",
  "Supported containerized application deployments on OpenShift, working with Docker images and OpenShift resources to deploy applications, troubleshoot deployment issues, and manage application lifecycle across environments.",
  "Managed OpenShift workloads using the oc CLI, performing rollout monitoring and management, validating pod health and application logs, and troubleshooting deployment/runtime issues to improve deployment reliability.",
]

[[extra.jobs.groups]]
label = "Collaboration"
points = [
  "Partnered with development, security, and operations teams to standardize DevOps practices, improve automation, and optimize engineering workflows, contributing to a 30% improvement in end-to-end delivery timelines.",
]

# ---------------------------------------------------------------------------
# LISTS shown after Experience, in this order. Each is a heading plus rows
# of label (left column) and text (right column). Copy a whole [[extra.lists]]
# block to add a new section, e.g. "Talks".
# ---------------------------------------------------------------------------

[[extra.lists]]
heading = "Skills"
rows = [
  { label = "Cloud", text = "Microsoft Azure" },
  { label = "Azure platform", text = "Azure Landing Zone, Management Groups, RBAC, Azure Policy, VNets, NSGs, Key Vault" },
  { label = "IaC", text = "Terraform, Terratest" },
  { label = "Source control", text = "Git, GitHub, Azure Repos" },
  { label = "DevSecOps", text = "tfsec, TruffleHog, TFLint, Super-Linter, SonarQube" },
  { label = "CI/CD", text = "Azure Pipelines, GitHub Actions" },
  { label = "Containers", text = "Docker, Kubernetes, Red Hat OpenShift" },
  { label = "Scripting", text = "Bash, Python" },
  { label = "Monitoring", text = "Prometheus, Grafana, Nagios, Azure Monitor, Log Analytics" },
]

[[extra.lists]]
heading = "Awards"
rows = [
  { label = "Applause Award", text = "**DevSecOps Transformation** — recognized for driving DevSecOps adoption by integrating tfsec, TruffleHog, and TFLint into CI/CD pipelines, strengthening shift-left security practices across projects." },
  { label = "Applause Award", text = "**Cloud Engineering & Optimization** — recognized by clients for delivering secure, scalable, and cost-optimized Azure solutions, leveraging infrastructure automation and OpenCost to improve cloud resource utilization." },
]

[[extra.lists]]
heading = "Certifications"
rows = [
  { label = "Microsoft", text = "AZ-900, AZ-104" },
]

[[extra.lists]]
heading = "Education"
rows = [
  { label = "2021 – 2023", text = "MCA, Thapar Institute of Engineering and Technology" },
  { label = "2017 – 2021", text = "BCA, Sikkim Manipal University" },
]
+++
