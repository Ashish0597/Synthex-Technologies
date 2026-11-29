SYNTHEX WEBSITE — deploy notes

1. Deploy: upload this whole folder to Vercel/Netlify (static site, no build step). Entry file: index.html
2. Contact forms (EmailJS): Home page and Contact page use the SAME fields, so one EmailJS service + one template is enough.
   - EmailJS template variables: {{from_name}} {{company}} {{reply_to}} {{interest}} {{message}} {{source_page}} {{subject}}
     ({{source_page}} tells you whether the enquiry came from the Home page or the Contact page.)
   - Put your Service ID, Template ID and Public Key in js/config.js. Until then the form opens the visitor's email app (mailto).
3. sitemap.xml / robots.txt use https://www.synthex-tech.com — change the domain if the live site uses another one.
4. Images in the hero/industries are Unsplash placeholders; the About page picture is images/woman.jpg (replace as needed).
5. Pending client content: subsidiary brands (subsidiaries.html), real customer logos (about.html#customers).
