+++
title = "Projects"
description = "Projects by Abhinav Srivastav."
template = "projects.html"

# To add a project, copy a whole [[extra.projects]] block. Projects show in
# the order they appear here. Leave out `url` if there is no link yet.
# `summary` accepts Markdown.

[[extra.projects]]
name = "Arch Linux Automated Installer"
icon = "usb"
url = "https://github.com/virtualguy1/setup"
summary = "Interactive Bash installer for Arch Linux with sane defaults: automatic UEFI/GPT partitioning for NVMe and SATA drives, CPU microcode and GPU driver detection, a PipeWire audio stack, NetworkManager, and secure password and sudoers setup. Destructive disk operations require explicit confirmation. Includes a Niri desktop install script and setup guides."
tags = ["Bash", "Arch Linux", "UEFI / GPT", "PipeWire", "NetworkManager"]

[[extra.projects]]
name = "SimpleRetrofit"
icon = "branch"
url = "https://github.com/virtualguy1/Simple-Retrofit"
summary = "Bash toolkit that automates the retrofit workflow: cuts a fresh branch off an updated base branch, merges in a target branch, pushes it, and opens a pull request with optional reviewers through the GitHub CLI. Usable via command-line flags or a preconfigured wrapper script."
tags = ["Bash", "Git", "GitHub CLI"]

[[extra.projects]]
name = "Job Portal"
icon = "window"
url = "https://github.com/virtualguy1/portal"
summary = "Job portal web app with authentication and protected routes, job posting and editing, job applications, applicant tracking, notifications, and user profiles with personal info, education, and experience. Includes admin views for managing all jobs and users, plus Chart.js reports."
tags = ["React", "Redux Toolkit", "Ant Design", "Firebase", "Chart.js"]

[[extra.projects]]
name = "Split the Cash Simulation"
icon = "network"
url = "https://github.com/virtualguy1/split-the-cash-simulation"
summary = """Simulation reproducing the results of the paper "Split the Cash from Cache-friendly Recommendations". Models how a caching network (CDN) and a content provider share the gains from recommending cached content, solving the recommendation problem as a boolean convex optimization and plotting each party's utility across cache sizes and discount levels."""
tags = ["Python", "NumPy", "CVXPY", "Matplotlib", "Jupyter"]
+++
