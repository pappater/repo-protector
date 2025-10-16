# 🛡️ Repo Protector

**Comprehensive Git Pre-commit Hook Protection System**

[![Live Demo](https://img.shields.io/badge/demo-live-success)](https://pappater.github.io/repo-protector/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

An interactive demonstration and educational resource for implementing Git pre-commit hooks that prevent common mistakes and enforce code quality standards before commits are recorded in your repository history.

## 🌐 Live Demo

Visit the interactive demo: **[https://pappater.github.io/repo-protector/](https://pappater.github.io/repo-protector/)**

Try the code validator to see which pre-commit checks your code would pass or fail!

---

## 📋 Table of Contents

- [What is a Pre-commit Hook?](#what-is-a-pre-commit-hook)
- [Features](#features)
- [Protection Checks (22 Total)](#protection-checks-22-total)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Example Files](#example-files)
- [Contributing](#contributing)
- [Resources](#resources)
- [License](#license)

---

## 🤔 What is a Pre-commit Hook?

A **pre-commit hook** is a script that runs automatically every time you execute `git commit`. It serves as a quality gate that can:

- ✅ Check code quality and style
- 🔒 Enforce security policies
- 🚫 Prevent common mistakes
- 📝 Validate file naming conventions
- 🧹 Ensure code cleanliness

If any check fails, the commit is blocked, allowing you to fix issues before they enter your repository history.

---

## ✨ Features

- **Interactive Web Demo**: Test code against all 22 pre-commit checks in real-time
- **Comprehensive Documentation**: Clear explanations of each protection check
- **Example Files**: Sample files demonstrating each type of violation
- **Educational Resource**: Learn best practices for code quality and repository hygiene
- **Modern UI**: Clean, responsive design with intuitive interface
- **Zero Dependencies**: Pure HTML, CSS, and JavaScript

---

## 🔍 Protection Checks (22 Total)

### Code Quality Checks
1. **Debug Code** - Prevents `console.log`, `debugger`, `print()` statements
2. **TODO/FIXME Comments** - Blocks unfinished work markers
3. **License Header** - Requires Copyright notice in JS/Python files
4. **Duplicate Lines** - Detects duplicate code lines

### Security Checks
5. **Secret Keys** - Blocks API keys, passwords, and secrets
6. **Merge Conflict Markers** - Prevents unresolved conflicts
7. **File Permissions** - Blocks world-writable files (777, 666)

### File Format Checks
8. **Trailing Whitespace** - Blocks lines ending in whitespace
9. **EOF Newline** - Requires newline at end of file
10. **Tabs vs Spaces** - Enforces spaces over tabs
11. **CRLF Line Endings** - Enforces Unix (LF) line endings
12. **Trailing Blank Lines** - Prevents excess blank lines at EOF

### File Naming & Organization
13. **File Naming Convention** - Enforces kebab-case or snake_case
14. **WIP Detection** - Blocks Work-In-Progress markers
15. **Generated Files** - Prevents committing dist/, build/, .env files

### File Size & Content
16. **Large Files** - Blocks files > 100 MB
17. **File Size (Lines)** - Blocks files > 1000 lines
18. **Empty Files** - Prevents empty file commits
19. **Binary Files** - Blocks executables and images

### Character Encoding
20. **Non-ASCII Characters** - Blocks non-English characters
21. **ESLint Integration** - Runs linter if available

### Branch Protection
22. **Branch Protection** - Prevents direct commits to main/master

---

## 🛠 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Modern CSS with CSS Grid and Flexbox
- **Deployment**: GitHub Pages
- **Build Tool**: npm scripts
- **Package Manager**: npm

---

## 📦 Installation

### Option 1: Clone and Use Locally

```bash
# Clone the repository
git clone https://github.com/pappater/repo-protector.git
cd repo-protector

# Open the demo in your browser
open index.html
```

### Option 2: Use Pre-commit Hook in Your Project

1. **Create the hook file:**
   ```bash
   touch .git/hooks/pre-commit
   chmod +x .git/hooks/pre-commit
   ```

2. **Add your checks** to the `pre-commit` file (refer to example implementations in this repo)

3. **Test it:**
   ```bash
   # Try committing a file with violations
   git add debug_code.js
   git commit -m "test commit"
   # Should be blocked by the hook!
   ```

### Option 3: Deploy Your Own Instance

#### Automatic Deployment (Recommended)
This repository includes a GitHub Actions workflow that automatically deploys to GitHub Pages when changes are pushed to the main branch.

1. **Enable GitHub Pages** in your repository settings:
   - Go to Settings > Pages
   - Under "Build and deployment", select "GitHub Actions" as the source

2. **Push to main branch**:
   ```bash
   git push origin main
   ```

The workflow will automatically build and deploy the site.

#### Manual Deployment
If you prefer to deploy manually from the terminal:

```bash
# Install dependencies
npm install

# Build for deployment
npm run build

# Deploy using the provided script
./deploy.sh
```

Note: Manual deployment requires push access to the repository.

---

## 🎯 Usage

### Interactive Demo

1. Visit [https://pappater.github.io/repo-protector/](https://pappater.github.io/repo-protector/)
2. Enter or paste code in the editor
3. Specify a filename
4. Click "Check Code" to see which pre-commit checks pass or fail
5. Review detailed feedback for each check

### Testing with Example Files

This repository includes example files that violate specific rules:

```bash
# Try committing files with violations
git add debug_code.js        # Contains console.log
git add todo_check.js        # Contains TODO comment
git add trailing_ws.js       # Has trailing whitespace
git add tabs_in_file.js      # Contains tabs
git add WIP_feature.js       # Has WIP in filename
git add BadFileName.js       # Uses PascalCase

# Each should be blocked if you have the pre-commit hook installed
git commit -m "test"
```

### Bypassing the Hook (Not Recommended)

```bash
# Use --no-verify to skip pre-commit checks
git commit --no-verify -m "emergency fix"
```

---

## 📁 Project Structure

```
repo-protector/
├── index.html              # Main demo page
├── styles.css             # Styling for the demo
├── script.js              # Interactive check logic
├── package.json           # npm configuration
├── README.md              # This file
├── docs/                  # Additional documentation
│   └── index.md
├── dist/                  # Build artifacts (not committed)
│   └── generated.js
├── build/                 # Production build (generated)
└── Example Files:
    ├── debug_code.js          # console.log violation
    ├── todo_check.js          # TODO comment violation
    ├── trailing_ws.js         # Trailing whitespace
    ├── tabs_in_file.js        # Tab character violation
    ├── no_newline.js          # Missing EOF newline
    ├── WIP_feature.js         # WIP in filename
    ├── BadFileName.js         # PascalCase naming
    ├── duplicate_lines.js     # Duplicate lines
    ├── empty_file.js          # Empty file
    ├── non_ascii.js           # Non-ASCII characters
    ├── no_license.js          # Missing copyright
    ├── crlf_file.js           # Windows line endings
    ├── long_file.js           # Too many lines
    ├── test_with_secret.js    # Contains API key
    ├── test_with_conflict.js  # Merge conflict markers
    ├── trailing_blank_lines.js # Trailing blank lines
    ├── world_writable.sh      # Insecure permissions
    ├── binary_file.bin        # Binary file
    └── test.js                # Valid example file
```

---

## 📝 Example Files

This repository includes demonstration files for each type of violation:

| File | Violation Type |
|------|----------------|
| `debug_code.js` | Contains `console.log` statement |
| `todo_check.js` | Contains TODO comment |
| `trailing_ws.js` | Has trailing whitespace |
| `tabs_in_file.js` | Contains tab characters |
| `no_newline.js` | Missing newline at EOF |
| `WIP_feature.js` | Has WIP in filename |
| `BadFileName.js` | Uses PascalCase instead of kebab/snake case |
| `duplicate_lines.js` | Contains duplicate lines |
| `empty_file.js` | Empty file |
| `non_ascii.js` | Contains non-ASCII characters |
| `no_license.js` | Missing Copyright notice |
| `crlf_file.js` | Uses Windows-style line endings |
| `long_file.js` | Exceeds line count limit |
| `test_with_secret.js` | Contains API key pattern |
| `test_with_conflict.js` | Has merge conflict markers |
| `trailing_blank_lines.js` | Ends with multiple blank lines |
| `world_writable.sh` | Insecure file permissions |
| `binary_file.bin` | Binary file type |

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes** and ensure they pass all checks
4. **Commit your changes**: `git commit -m 'Add amazing feature'`
5. **Push to the branch**: `git push origin feature/amazing-feature`
6. **Open a Pull Request**

### Contribution Guidelines

- Follow the existing code style
- Add tests for new features
- Update documentation as needed
- Ensure all pre-commit checks pass (practice what we preach!)

---

## 📚 Resources

- [Git Hooks Documentation](https://git-scm.com/docs/githooks)
- [pre-commit Framework](https://pre-commit.com/)
- [ESLint Official Site](https://eslint.org/)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)

---

## 📄 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2025 Repo Protector

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🎓 Best Practices

- **Share with your team**: Document pre-commit hook usage in onboarding materials
- **Use a framework**: Consider [pre-commit](https://pre-commit.com/) for cross-platform support
- **Keep it updated**: Review and update hook logic as your project evolves
- **Make it fast**: Ensure hooks run quickly to avoid slowing down development
- **Provide clear feedback**: When a check fails, explain why and how to fix it

---

## ⚠️ Troubleshooting

**Hook not running?**
- Ensure the script is executable: `chmod +x .git/hooks/pre-commit`
- Check the file is in the correct location: `.git/hooks/pre-commit`

**Hook not blocking commits?**
- Verify files are staged: `git status`
- Make sure you're not using `--no-verify`

**False positives?**
- Adjust regex patterns to fit your project's needs
- Consider adding exemptions for specific files or patterns

**Want to skip the hook temporarily?**
- Use `git commit --no-verify` (not recommended for regular use)

---

## 🌟 Star History

If you find this project useful, please consider giving it a star on GitHub!

---

## 📧 Contact

For questions, suggestions, or issues, please [open an issue](https://github.com/pappater/repo-protector/issues) on GitHub.

---

**Made with ❤️ for better code quality**