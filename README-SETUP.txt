ABRIHAM DIDA – OFFICIAL WEBSITE (AI + INSTALLABLE APP)

PUBLISH:
1. Extract this ZIP.
2. Upload the CONTENTS of this folder to Netlify (keep index.html, books/, icons/, sw.js, manifest.webmanifest, netlify/, netlify.toml together).
3. In Netlify: Site configuration > Environment variables, add GEMINI_API_KEY.
4. Create a Gemini API key from Google AI Studio and paste it as the value of GEMINI_API_KEY. Do NOT put the key in index.html or share it publicly.
5. Redeploy the site after adding the key.

AI:
The AI question page is included. It responds after GEMINI_API_KEY is configured in Netlify. Without the key it displays a setup message.

INSTALL APP:
The website includes a PWA manifest, app icon, service worker and an install invitation. Browsers decide when the native install prompt is available. If it does not appear, use Chrome menu > Install app / Add to Home screen. The custom invitation cannot force the browser's native prompt to appear automatically.

PDF BOOKS:
Keep the books/ folder in the same place beside index.html. Do not upload index.html alone.
