# pre-hooks

## Pre-commit Hook: Comprehensive Protections

This repository demonstrates how to set up a Git pre-commit hook to prevent common mistakes and enforce standards. The provided hook is a Bash script that runs a series of checks on files staged for commit, blocking the commit if any rule is violated.

---

### What is a Pre-commit Hook?
A pre-commit hook is a script that runs automatically every time you run `git commit`. It can be used to check code quality, enforce policies, and prevent mistakes before changes are recorded in your repository history.

---

### Checks Performed by `.git/hooks/pre-commit`

1. **Large file check**: Blocks files larger than 100 MB from being committed.
2. **Merge conflict marker check**: Prevents files with unresolved merge conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`).
3. **Secret key check**: Blocks files containing patterns like `sk_...` or `API_KEY = ...` to avoid leaking secrets.
4. **JavaScript linting**: Runs `eslint` on `.js` files if available; blocks commit on lint errors.
5. **Debug code**: Prevents commits with `console.log`, `debugger`, or `print(` statements.
6. **File naming conventions**: Enforces kebab-case or snake_case for file names.
7. **TODO or FIXME comments**: Blocks files containing unfinished work markers.
8. **Generated/build files**: Blocks files in `dist/`, `build/`, or named `.env`.
9. **License header**: Requires a 'Copyright' notice in the first 5 lines of `.js` and `.py` files.
10. **Trailing whitespace**: Blocks files with lines ending in whitespace.
11. **Missing newline at EOF**: Requires a newline at the end of every file.
12. **Binary files**: Blocks common binary and non-text files (executables, images, etc.).
13. **Tabs instead of spaces**: Blocks files containing tab characters.
14. **CRLF line endings**: Blocks files with Windows-style line endings; enforces LF.
15. **Files > 1000 lines**: Blocks files that are too large for easy review/maintenance.
16. **Non-ASCII characters**: Blocks files containing non-ASCII (non-English) characters.
17. **Empty files**: Blocks empty files from being committed.
18. **Duplicate lines**: Blocks files with duplicate lines.
19. **World-writable permissions**: Blocks files with insecure permissions (e.g., 666, 777).
20. **Trailing blank lines**: Blocks files ending with blank lines.
21. **'WIP' in filename or content**: Blocks files with 'WIP' in their name or content.
22. **Prevent committing directly to main/master**: Blocks direct commits to protected branches; enforces PR workflow.

---

### Usage Example
1. Copy the script to `.git/hooks/pre-commit` in your repo.
2. Make it executable:
   ```bash
   chmod +x .git/hooks/pre-commit
   ```
3. Stage a file that violates a rule (e.g., add a file with `console.log`).
4. Run `git commit -m "test"` and observe the error message.

---

### Troubleshooting
- **Hook not running?** Make sure the script is executable (`chmod +x .git/hooks/pre-commit`).
- **Hook not blocking commits?** Ensure you are committing staged files and not bypassing with `--no-verify`.
- **False positives?** Adjust the regex or logic in the script to better fit your team's needs.
- **Want to skip the hook?** Use `git commit --no-verify` (not recommended for regular use).

---

### Best Practices
- Share the hook script with your team and document its use in your project onboarding.
- Consider using a tool like [pre-commit](https://pre-commit.com/) for cross-platform, language-agnostic hook management.
- Regularly review and update your hook logic as your project evolves.

---

### Related Resources
- [Git Hooks Documentation](https://git-scm.com/docs/githooks)
- [pre-commit Framework](https://pre-commit.com/)
- [ESLint](https://eslint.org/)

---

### License
This repository and its hooks are provided as examples. Adapt and use them at your own risk.
