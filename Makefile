.PHONY: git-init git-push all clean

# Initialize git repository
git-init:
	@echo "🚀 Initializing git repository..."
	@git init
	@echo "✅ Git repository initialized"

# Add and commit all files
git-commit:
	@echo "📝 Adding and committing files..."
	@git add .
	@git commit -m "Initial commit: Claude Chat App - ChatGPT benzeri Claude AI arayüzü"
	@echo "✅ Files committed"

# Add remote and push
git-push:
	@echo "🔗 Adding remote repository..."
	@git remote add origin https://github.com/lekesiz/claude-chat-app.git || echo "Remote already exists"
	@git branch -M main
	@echo "📤 Pushing to GitHub..."
	@git push -u origin main
	@echo "✅ Successfully pushed to GitHub!"
	@echo "🌐 Visit: https://github.com/lekesiz/claude-chat-app"

# Run all steps
all: git-init git-commit git-push

# Clean git repository (careful!)
clean:
	@echo "⚠️  Removing .git directory..."
	@rm -rf .git
	@echo "✅ Git repository removed"

# Help
help:
	@echo "Available commands:"
	@echo "  make all       - Initialize, commit and push to GitHub"
	@echo "  make git-init  - Initialize git repository"
	@echo "  make git-commit - Add and commit all files"
	@echo "  make git-push  - Add remote and push to GitHub"
	@echo "  make clean     - Remove git repository (careful!)"
	@echo "  make help      - Show this help message"