#!/usr/bin/osascript

tell application "Terminal"
    activate
    
    set newTab to do script "cd /Users/mikail/Desktop/claude-chat-app"
    
    delay 0.5
    do script "git init" in newTab
    
    delay 0.5
    do script "git add ." in newTab
    
    delay 0.5
    do script "git commit -m 'Initial commit: Claude Chat App'" in newTab
    
    delay 0.5
    do script "git remote add origin https://github.com/lekesiz/claude-chat-app.git" in newTab
    
    delay 0.5
    do script "git branch -M main" in newTab
    
    delay 0.5
    do script "git push -u origin main" in newTab
    
    delay 1
    do script "echo '✅ Git push completed! Check https://github.com/lekesiz/claude-chat-app'" in newTab
end tell