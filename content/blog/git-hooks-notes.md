+++
title = "Git Hooks"
description = "Learn when Git hooks run, how to create a pre-commit hook, and how to share hooks with a team."
date = 2026-12-08
+++

## What Are Git Hooks?
**Git hooks** are scripts that Git automatically runs before or after specific Git events (such as committing, pushing, or receiving commits). They let you automate checks, enforce conventions, or trigger workflows directly within your Git lifecycle.

---

## How They Work
- **Location:** Stored in `.git/hooks/` inside a repository (by default, Git populates this directory with `.sample` scripts).
- **Activation:** Remove the `.sample` extension and make the file executable (`chmod +x .git/hooks/<hook-name>`).
- **Language:** Can be written in any scripting language (Bash, Python, Node.js, etc.) as long as the file starts with the appropriate shebang (e.g., `#!/bin/sh` or `#!/usr/bin/env python3`).
- **Behavior:** For *pre-* hooks, exiting with `0` allows the Git action to proceed, while exiting with a non-zero status code (e.g., `1`) aborts it.

---

## Common Types of Hooks

### Client-Side Hooks (run on your local machine)
| Hook | When it runs | Common use case |
| :--- | :--- | :--- |
| `pre-commit` | Before a commit is created | Run linters, formatters, or fast unit tests |
| `prepare-commit-msg` | Before the commit message editor opens | Auto-populate branch/ticket IDs in the message |
| `commit-msg` | After the commit message is entered | Validate commit message format (e.g., Conventional Commits) |
| `post-commit` | After a commit completes | Send notifications or trigger local build scripts |
| `pre-push` | Before `git push` sends commits | Run full test suites or security scans |

### Server-Side Hooks (run on a remote/central Git server)
| Hook | When it runs | Common use case |
| :--- | :--- | :--- |
| `pre-receive` | When a push arrives, before refs update | Enforce branch policies or reject force-pushes |
| `update` | Once per branch being pushed | Enforce per-branch permissions |
| `post-receive` | After a push completes | Trigger CI/CD pipelines, deployments, or alerts |

---

## How to Create a Git Hook (Step-by-Step)

Using a **`pre-commit`** hook as an example:

1. **Navigate to your repo's hooks directory:**
   ```bash
   cd /path/to/your/repo/.git/hooks
   ```
   *(You'll see several `.sample` files you can use as references.)*

2. **Create the hook file** (named after the exact hook event, with **no file extension**):
   ```bash
   touch pre-commit
   ```

3. **Add your script** with a shebang at the top:
   ```sh
   #!/bin/sh

   # Example: run tests before allowing a commit
   echo "Running pre-commit checks..."

   if ! npm test; then
     echo "Tests failed. Commit aborted."
     exit 1
   fi
   ```

4. **Make it executable** (Git ignores hooks that are not executable):
   ```bash
   chmod +x .git/hooks/pre-commit
   ```

5. **Test it:**
   Run `git commit`. Your script will execute automatically before the commit is finalized.

---

## Sharing Hooks Across a Team
Because `.git/` is **not** tracked by Git, hooks in `.git/hooks/` stay local to your machine. Teams commonly share hooks by:

1. **Using a tracked hooks directory:**
   - Put hook scripts in a tracked folder (e.g., `.githooks/pre-commit`) and make them executable (`chmod +x .githooks/pre-commit`).
   - Configure Git to use that directory:
     ```bash
     git config core.hooksPath .githooks
     ```
2. **Using a hook manager:**
   - **Husky** (Node.js / `npm`)
   - **pre-commit** (Python / multi-language)
   - **Lefthook** (Go)

---

## Tips
- **Bypassing local hooks:** In an emergency, you can skip local hooks like `pre-commit` or `commit-msg` with:
  ```bash
  git commit --no-verify
  ```
