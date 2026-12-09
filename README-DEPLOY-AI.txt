ABRIHAM DIDA – OFFICIAL WEBSITE: DEPLOYMENT WITH AI FUNCTION

IMPORTANT
A Netlify Drop upload publishes static website files only. It does NOT build/deploy the Netlify Function. That is why /.netlify/functions/ask-ai returned 404.

This package is arranged with the correct project root:
- index.html
- netlify.toml
- netlify/functions/ask-ai.mjs
- books/ (12 PDF books)
- manifest.webmanifest, sw.js, icons/

To deploy the AI function, connect this project as a Git repository to Netlify and let Netlify run its build/deploy process. Do not use Netlify Drop for this AI-enabled deployment.

After the Git-connected deploy:
1. In Netlify > Project configuration > Environment variables, keep GEMINI_API_KEY set to the NEW Gemini API key.
2. Trigger a new production deploy (Deploys > Trigger deploy > Deploy site) after changing the variable.
3. Test the AI page. The endpoint /.netlify/functions/ask-ai should no longer return 404.

SECURITY
Never put the Gemini API key in index.html or any public file. Keep it only in Netlify Environment variables. If a key was exposed in a screenshot, revoke it in Google AI Studio and create a new one.

If using GitHub from Android, create a private repository, upload/extract the contents of this package so index.html and netlify.toml are at the repository root, then in Netlify choose Add new project > Import an existing project > GitHub and select that repository. Build command can be left blank; publish directory is '.'. Netlify reads netlify.toml and deploys the function directory.
