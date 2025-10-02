# pre-hooks


## Pre-commit Hook: Comprehensive Protections

This repository demonstrates how to set up a Git pre-commit hook to prevent common mistakes and enforce standards.

### Checks Performed by `.git/hooks/pre-commit`

1. Large file check (files > 100 MB)
2. Merge conflict marker check
3. Secret key check (simple patterns)
4. JavaScript linting (requires eslint)
5. Debug code (console.log, debugger, print)
6. File naming conventions (kebab-case or snake_case)
7. TODO or FIXME comments
8. Generated/build files (dist/, build/, .env)
9. License header (must contain 'Copyright' in .js/.py)
10. Trailing whitespace
11. Missing newline at EOF
12. Binary files
13. Tabs instead of spaces
14. CRLF line endings
15. Files > 1000 lines
16. Non-ASCII characters
17. Empty files
18. Duplicate lines
19. World-writable permissions
20. Trailing blank lines
21. 'WIP' in filename or content
22. Prevent committing directly to main/master (enforces PR workflow)

### Setup Instructions

1. **Copy the pre-commit script to `.git/hooks/pre-commit`**
2. **Make it executable:**
   ```bash
   chmod +x .git/hooks/pre-commit
   ```
3. **Test the hook:**
   - Try to add and commit files that violate the above rules. The commit will be blocked with an error message indicating the check number and reason.

### Notes
- If you share this hook, others must also run `chmod +x .git/hooks/pre-commit` after copying the script.
- Git does not track files in the `.git/hooks` directory, so share scripts separately or use a tool like [pre-commit](https://pre-commit.com/) for easier management.
- For JavaScript linting, ensure `eslint` is installed globally (`npm install -g eslint`) or in your project.