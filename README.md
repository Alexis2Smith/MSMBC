# Maggie Street Missionary Baptist Church — Luxury Rebrand

A complete luxury rebrand of [maggiestreetchurch.org](https://www.maggiestreetchurch.org/) built as a deployable static site.

## Tech Stack
- Pure HTML5, CSS3, Vanilla JS (zero dependencies, zero build step)
- Fonts: Cinzel + Cormorant Garamond + Lato (Google Fonts)
- Fully responsive (mobile, tablet, desktop)

## Color Palette
| Name | Hex |
|------|-----|
| Deep Navy | `#1a1428` |
| Champagne Gold | `#c9a84c` |
| Ivory | `#faf8f2` |

## Deploy to Netlify via GitHub

### Step 1 — Push to GitHub
```bash
cd maggie-street
git init
git add .
git commit -m "Initial luxury rebrand"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/maggie-street-mbc.git
git push -u origin main
```

### Step 2 — Connect Netlify
1. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import an existing project**
2. Choose **GitHub** and select your repo
3. Build settings:
   - **Build command**: *(leave blank)*
   - **Publish directory**: `.`
4. Click **Deploy site**

### Step 3 — Custom Domain (Optional)
In Netlify dashboard → **Domain settings** → **Add custom domain** → enter `maggiestreetchurch.org`

Update your DNS registrar:
- Add a **CNAME** record pointing `www` → your Netlify subdomain
- Add an **A** record pointing `@` → `75.2.60.5` (Netlify load balancer)

Netlify handles SSL/TLS automatically via Let's Encrypt.

## File Structure
```
maggie-street/
├── index.html          ← Main homepage
├── css/
│   └── style.css       ← All styles (luxury theme)
├── js/
│   └── main.js         ← Nav, scroll reveals, interactions
├── images/             ← Add pastor/church photos here
├── netlify.toml        ← Netlify config + cache headers
└── README.md
```

## Customization

### Adding Real Photos
Replace the placeholder elements in `index.html` with real `<img>` tags.
Place photos in the `/images/` folder:
```html
<!-- Replace leader-image-placeholder divs with: -->
<img src="images/pastor-pettway.jpg" alt="Pastor Ezekiel Pettway Sr." />
```

### Online Giving (Realm)
Update the Online Giving button href with your Realm giving URL:
```html
<a href="https://onrealm.org/YOUR_CHURCH_ID/Give" ...>Give Now</a>
```

### Contact Form
The form currently shows a success message client-side.
For real submissions, create a free [Netlify Forms](https://docs.netlify.com/forms/setup/) account and add `netlify` attribute:
```html
<form name="contact" netlify netlify-honeypot="bot-field" id="contact-form">
  <input type="hidden" name="form-name" value="contact" />
  ...
</form>
```

### Sermon Videos
Replace the video placeholder with a real YouTube embed:
```html
<div class="sermon-video">
  <iframe width="100%" height="100%" 
    src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
    frameborder="0" allowfullscreen></iframe>
</div>
```

## Pages to Add
The current site is a single-page layout. To expand:
- `sermons.html` — sermon archive
- `ministries.html` — full ministry listings
- `give.html` — dedicated giving page
- `contact.html` — contact + prayer request forms
- `about.html` — full leadership team
