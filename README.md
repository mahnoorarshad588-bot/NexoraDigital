# Nexora Digital website

Open `index.html` in a browser, or upload the whole folder to Netlify / Vercel / any static host. No build step.

## Files
- `index.html` page content
- `styles.css` all styling (one file)
- `script.js` interactions, motion graph, reviews, FAQ, contact form
- `config.js` EmailJS keys and reviews (the only file you normally edit)
- `assets/` logo mark, hero illustration, self-hosted fonts

## Connect EmailJS (contact form)
1. dashboard.emailjs.com -> Email Services -> Add service (Gmail) -> copy the **Service ID**.
2. Email Templates -> Create template. Set **To email** to `{{to_email}}` and **Reply-To** to `{{reply_to}}`.
   Subject: `New inquiry: {{service}}`
   Body:
   ```
   Name: {{from_name}}
   Email: {{reply_to}}
   Service: {{service}}
   Sent: {{sent_at}}

   {{message}}
   ```
   Copy the **Template ID**.
3. Account -> General -> copy the **Public Key**.
4. Paste the 3 values into `config.js`.
5. EmailJS -> Security: add your live domain to allowed origins, then test on the live site.

Until the keys are added, the form opens the visitor's email app (mailto fallback). Never put passwords or the EmailJS private key in this folder.

## Reviews
Edit `NEXORA_REVIEWS` in `config.js`. The average rating and bars update automatically.
The four starter reviews are samples (tagged "Sample"). Replace them with real, permitted client feedback; the tag disappears once `sample:true` is removed.
