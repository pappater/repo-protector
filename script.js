// Pre-commit hook checks simulation
const checks = [
    {
        name: 'Debug Code',
        icon: '🐛',
        test: (code) => {
            const debugPatterns = /console\.log|debugger|print\(/i;
            return !debugPatterns.test(code);
        },
        failMessage: 'Code contains debug statements (console.log, debugger, or print)'
    },
    {
        name: 'TODO/FIXME Comments',
        icon: '✅',
        test: (code) => {
            const todoPattern = /\b(TODO|FIXME|XXX|HACK)\b/i;
            return !todoPattern.test(code);
        },
        failMessage: 'Code contains TODO, FIXME, or similar markers'
    },
    {
        name: 'Merge Conflict Markers',
        icon: '⚔️',
        test: (code) => {
            const conflictPattern = /^(<<<<<<<|=======|>>>>>>>)/m;
            return !conflictPattern.test(code);
        },
        failMessage: 'Code contains unresolved merge conflict markers'
    },
    {
        name: 'Secret Keys',
        icon: '🔑',
        test: (code) => {
            const secretPattern = /(sk_|API_KEY\s*=|password\s*=|secret\s*=)/i;
            return !secretPattern.test(code);
        },
        failMessage: 'Code may contain secret keys or API tokens'
    },
    {
        name: 'Trailing Whitespace',
        icon: '🔚',
        test: (code) => {
            const lines = code.split('\n');
            return !lines.some(line => /\s+$/.test(line));
        },
        failMessage: 'Code contains trailing whitespace on one or more lines'
    },
    {
        name: 'Tab Characters',
        icon: '⭾',
        test: (code) => {
            return !code.includes('\t');
        },
        failMessage: 'Code contains tab characters (use spaces instead)'
    },
    {
        name: 'CRLF Line Endings',
        icon: '🔄',
        test: (code) => {
            return !code.includes('\r\n');
        },
        failMessage: 'Code uses Windows-style line endings (CRLF)'
    },
    {
        name: 'Missing EOF Newline',
        icon: '↩️',
        test: (code) => {
            return code === '' || code.endsWith('\n');
        },
        failMessage: 'File does not end with a newline character'
    },
    {
        name: 'Empty File',
        icon: '📄',
        test: (code) => {
            return code.trim().length > 0;
        },
        failMessage: 'File is empty or contains only whitespace'
    },
    {
        name: 'Duplicate Lines',
        icon: '♻️',
        test: (code) => {
            const lines = code.split('\n').filter(line => line.trim().length > 0);
            const uniqueLines = new Set(lines);
            return lines.length === uniqueLines.size;
        },
        failMessage: 'Code contains duplicate lines'
    },
    {
        name: 'File Size (Lines)',
        icon: '📏',
        test: (code) => {
            const lineCount = code.split('\n').length;
            return lineCount <= 1000;
        },
        failMessage: 'File exceeds 1000 lines'
    },
    {
        name: 'Non-ASCII Characters',
        icon: '🌍',
        test: (code) => {
            // eslint-disable-next-line no-control-regex
            return !/[^\x00-\x7F]/.test(code);
        },
        failMessage: 'Code contains non-ASCII characters'
    },
    {
        name: 'Trailing Blank Lines',
        icon: '📭',
        test: (code) => {
            return !code.endsWith('\n\n');
        },
        failMessage: 'File ends with multiple blank lines'
    },
    {
        name: 'License Header (JS/PY)',
        icon: '©️',
        test: (code, fileName) => {
            if (!fileName.endsWith('.js') && !fileName.endsWith('.py')) {
                return true; // Skip check for non-JS/PY files
            }
            const first5Lines = code.split('\n').slice(0, 5).join('\n');
            return /Copyright/i.test(first5Lines);
        },
        failMessage: 'JavaScript/Python file missing Copyright notice in first 5 lines'
    }
];

const fileNameChecks = [
    {
        name: 'File Naming Convention',
        icon: '📝',
        test: (fileName) => {
            const baseName = fileName.replace(/\.[^/.]+$/, ''); // Remove extension
            // Check for kebab-case, snake_case, or lowercase
            return /^[a-z0-9_-]+$/.test(baseName);
        },
        failMessage: 'File name should use kebab-case or snake_case (lowercase with hyphens or underscores)'
    },
    {
        name: 'WIP in Filename',
        icon: '🚧',
        test: (fileName) => {
            return !/WIP/i.test(fileName);
        },
        failMessage: 'Filename contains "WIP" (Work In Progress)'
    },
    {
        name: 'Generated Files',
        icon: '🏗️',
        test: (fileName) => {
            const generatedPatterns = /^(dist|build)\/|\.env$/;
            return !generatedPatterns.test(fileName);
        },
        failMessage: 'File appears to be in a build/dist directory or is a .env file'
    }
];

function runChecks() {
    const codeInput = document.getElementById('codeInput');
    const fileNameInput = document.getElementById('fileName');
    const resultOutput = document.getElementById('resultOutput');

    const code = codeInput.value;
    const fileName = fileNameInput.value;

    // Clear previous results
    resultOutput.innerHTML = '';

    let passCount = 0;
    let failCount = 0;

    // Run code checks
    checks.forEach(check => {
        const passed = check.test(code, fileName);
        if (passed) {
            passCount++;
        } else {
            failCount++;
        }
        
        const resultDiv = createResultElement(check.name, check.icon, passed, check.failMessage);
        resultOutput.appendChild(resultDiv);
    });

    // Run filename checks
    fileNameChecks.forEach(check => {
        const passed = check.test(fileName);
        if (passed) {
            passCount++;
        } else {
            failCount++;
        }
        
        const resultDiv = createResultElement(check.name, check.icon, passed, check.failMessage);
        resultOutput.appendChild(resultDiv);
    });

    // Add summary at the top
    const summaryDiv = createSummaryElement(passCount, failCount);
    resultOutput.insertBefore(summaryDiv, resultOutput.firstChild);

    // Scroll to top of results
    resultOutput.scrollTop = 0;
}

function createSummaryElement(passCount, failCount) {
    const summaryDiv = document.createElement('div');
    const totalChecks = passCount + failCount;
    const allPassed = failCount === 0;
    
    summaryDiv.className = `summary-box ${allPassed ? 'pass' : 'fail'}`;
    
    summaryDiv.innerHTML = `
        <div class="summary-title">
            <span>${allPassed ? '✅' : '❌'}</span>
            <span>${allPassed ? 'All Checks Passed!' : 'Some Checks Failed'}</span>
        </div>
        <div class="summary-stats">
            <div class="stat">
                <span class="stat-label">Total</span>
                <span class="stat-value">${totalChecks}</span>
            </div>
            <div class="stat">
                <span class="stat-label">Passed</span>
                <span class="stat-value pass">${passCount}</span>
            </div>
            <div class="stat">
                <span class="stat-label">Failed</span>
                <span class="stat-value fail">${failCount}</span>
            </div>
        </div>
    `;
    
    return summaryDiv;
}

function createResultElement(name, icon, passed, failMessage) {
    const resultDiv = document.createElement('div');
    resultDiv.className = `check-result ${passed ? 'pass' : 'fail'}`;
    
    const statusIcon = passed ? '✓' : '✗';
    const description = passed ? 'Check passed' : failMessage;
    
    resultDiv.innerHTML = `
        <div class="check-result-icon">${icon} ${statusIcon}</div>
        <div class="check-result-content">
            <div class="check-result-title">${name}</div>
            <div class="check-result-description">${description}</div>
        </div>
    `;
    
    return resultDiv;
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    const checkBtn = document.getElementById('checkBtn');
    checkBtn.addEventListener('click', runChecks);
    
    // Allow Enter key in filename input to trigger check
    document.getElementById('fileName').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            runChecks();
        }
    });

    // Load example code on page load
    const exampleCode = `// Example JavaScript file
function greet(name) {
    console.log("Hello, " + name);
}

// TODO: Add more features
greet("World");
`;
    document.getElementById('codeInput').value = exampleCode;
});
