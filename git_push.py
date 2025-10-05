#!/usr/bin/env python3
import subprocess
import os

def run_command(command, cwd=None):
    """Run a shell command and return the result"""
    try:
        result = subprocess.run(
            command, 
            shell=True, 
            cwd=cwd,
            capture_output=True, 
            text=True,
            check=True
        )
        print(f"✓ {command}")
        if result.stdout:
            print(result.stdout)
        return True
    except subprocess.CalledProcessError as e:
        print(f"✗ {command}")
        print(f"Error: {e.stderr}")
        return False

def main():
    # Change to claude-chat-app directory
    project_dir = "/Users/mikail/Desktop/claude-chat-app"
    os.chdir(project_dir)
    print(f"Working directory: {os.getcwd()}")
    
    # Git commands
    commands = [
        "git init",
        "git add .",
        "git commit -m 'Initial commit: Claude Chat App - ChatGPT benzeri Claude AI arayüzü'",
        "git remote add origin https://github.com/lekesiz/claude-chat-app.git",
        "git branch -M main",
        "git push -u origin main"
    ]
    
    print("\n🚀 Starting git push process...\n")
    
    for cmd in commands:
        if not run_command(cmd, cwd=project_dir):
            print(f"\n❌ Failed at: {cmd}")
            print("Please run the remaining commands manually in Terminal")
            break
    else:
        print("\n✅ Successfully pushed to GitHub!")
        print("Check: https://github.com/lekesiz/claude-chat-app")

if __name__ == "__main__":
    main()