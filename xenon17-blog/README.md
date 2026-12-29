# Xenon-17 development journal

A static blog written in plain HTML, CSS and JavaScript. No dependencies, accounts, API keys or build tools needed.

## Open in VS Code
1. Extract the ZIP.
2. Open the xenon17-blog folder with File > Open Folder.
3. Open index.html in your browser, or use a local web server if you prefer. With Live Server installed, right-click index.html and select Open with Live Server.

## Customize
- index.html: homepage layout and intro.
- post.html: layout for individual posts.
- css/style.css: design, colors, spacing, fonts and responsive rules.
- js/posts.js: posts. Copy an existing object, use a unique id and set its date, category, title, summary and body. New posts appear automatically, newest first.
- js/blog.js: post listing, search, categories, and detail page behavior.
- assets/: add your own game screenshots, logos and fonts here.

The three included development posts are examples. Replace them before publishing. There are no external images or dependencies.

## Free hosting with GitHub Pages
1. Create a public GitHub repository for the blog, e.g. xenon17-blog.
2. Upload the CONTENTS of this folder (index.html must be at the root of the repository).
3. In repository Settings > Pages, choose Deploy from a branch.
4. Choose main and / (root), then Save.
5. The published address will appear in Settings > Pages. It will normally be https://YOUR-USERNAME.github.io/xenon17-blog/.

When you push changes, Pages will update automatically. Keep private information, unpublished game source, credentials and API keys out of this public repository.

Optional Git commands from inside this folder after creating an empty repository:
    git init
    git add .
    git commit -m "Initial development journal"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/xenon17-blog.git
    git push -u origin main

Replace YOUR-USERNAME with your GitHub username. If your repository already has files, clone it first instead.
