# pre-hooks

## Preventing Large File Commits with a Pre-commit Hook

This repository demonstrates how to set up a Git pre-commit hook to prevent accidentally committing files larger than 100 MB.

### Steps to Set Up

1. **Create a Large Test File (for testing)**
	```bash
	fallocate -l 120M large_test_file.bin
	```
	This command creates a 120 MB file named `large_test_file.bin`.

2. **Create the Pre-commit Hook**
	- Save the following script as `.git/hooks/pre-commit` in your repository:
	  ```bash
	  #!/bin/bash
	  # Maximum allowed file size in bytes (100 MB)
	  max_size=$((100 * 1024 * 1024))
	  files=$(git diff --cached --name-only --diff-filter=AM)
	  for file in $files; do
			if [ -f "$file" ]; then
				 size=$(stat -c%s "$file")
				 if [ $size -gt $max_size ]; then
					  echo "Error: Attempting to commit '$file' ($size bytes), which exceeds the 100 MB limit."
					  exit 1
				 fi
			fi
	  done
	  exit 0
	  ```

3. **Make the Hook Executable**
	```bash
	chmod +x .git/hooks/pre-commit
	```
	This step is required so that Git can run the hook script.

4. **Test the Hook**
	- Try to add and commit a file larger than 100 MB. The commit should be blocked with an error message.

### Notes
- If you share this hook with others, they must also run `chmod +x .git/hooks/pre-commit` after copying the script.
- Git does not track files in the `.git/hooks` directory, so you may want to share the script separately or use a tool like [pre-commit](https://pre-commit.com/) for easier sharing and management.