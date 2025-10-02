# pre-hooks


## Pre-commit Hook: JavaScript & General Protections

This repository demonstrates how to set up a Git pre-commit hook to prevent common mistakes, including:
- Committing files larger than 100 MB
- Committing files with merge conflict markers
- Committing files with secrets (simple patterns)
- Committing JavaScript files with lint errors (requires eslint)

### Steps to Set Up

1. **Create Test Data (for testing)**
   ```bash
   fallocate -l 120M large_test_file.bin
   echo "// test.js - sample JavaScript file for pre-commit hook testing\nfunction helloWorld() { console.log(\"Hello, world!\"); }\nhelloWorld();" > test.js
   echo "// test_with_conflict.js - file with merge conflict markers for testing\nfunction foo() {\n<<<<<<< HEAD\n    console.log('A');\n=======\n    console.log('B');\n>>>>>>> branch\n}" > test_with_conflict.js
   echo "// test_with_secret.js - file with a fake secret for testing\nconst API_KEY = \"sk_test_1234567890abcdef\";" > test_with_secret.js
   ```

2. **Create the Pre-commit Hook**
   - Save the following script as `.git/hooks/pre-commit` in your repository:
	 ```bash
	 #!/bin/bash
	 # Maximum allowed file size in bytes (100 MB)
	 max_size=$((100 * 1024 * 1024))
	 files=$(git diff --cached --name-only --diff-filter=AM)
	 has_error=0
	 for file in $files; do
		 if [ -f "$file" ]; then
			 # 1. Large file check
			 size=$(stat -c%s "$file")
			 if [ $size -gt $max_size ]; then
				 echo "Error: Attempting to commit '$file' ($size bytes), which exceeds the 100 MB limit."
				 has_error=1
			 fi
			 # 2. Merge conflict marker check
			 if grep -qE '<<<<<<< |=======|>>>>>>>' "$file"; then
				 echo "Error: Merge conflict markers found in '$file'."
				 has_error=1
			 fi
			 # 3. Secret key check (simple pattern for 'sk_' and 'API_KEY')
			 if grep -qE 'sk_[a-zA-Z0-9]{10,}|API_KEY ?= ?["\'\"][^"\'\"]+["\'\"]' "$file"; then
				 echo "Error: Potential secret/API key found in '$file'."
				 has_error=1
			 fi
			 # 4. JavaScript linting (requires eslint installed globally or in project)
			 if [[ "$file" == *.js ]]; then
				 if command -v eslint >/dev/null 2>&1; then
					 eslint "$file"
					 if [ $? -ne 0 ]; then
						 echo "Error: Lint errors in '$file'."
						 has_error=1
					 fi
				 else
					 echo "Warning: eslint not found, skipping JS lint for '$file'."
				 fi
			 fi
		 fi
	 done
	 if [ $has_error -ne 0 ]; then
		 echo "Commit aborted due to pre-commit hook errors."
		 exit 1
	 fi
	 exit 0
	 ```

3. **Make the Hook Executable**
   ```bash
   chmod +x .git/hooks/pre-commit
   ```
   This step is required so that Git can run the hook script.

4. **Test the Hook**
   - Try to add and commit the test files. The commit should be blocked with an error message for each violation.

### Notes
- If you share this hook with others, they must also run `chmod +x .git/hooks/pre-commit` after copying the script.
- Git does not track files in the `.git/hooks` directory, so you may want to share the script separately or use a tool like [pre-commit](https://pre-commit.com/) for easier sharing and management.
- For JavaScript linting, ensure `eslint` is installed globally (`npm install -g eslint`) or in your project.