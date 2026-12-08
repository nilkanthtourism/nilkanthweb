# Nilkanth Tourism Bootstrap Website

A complete responsive multi-page travel website created with Bootstrap 5, custom CSS and JavaScript.

## Folder Structure

- `index.html` — Home page
- `about.html` — About Us, Vision and Mission
- `services.html` — All travel services
- `domestic-packages.html` — Domestic tour packages
- `international-packages.html` — International tour packages
- `testimonials.html` — Customer testimonials
- `gallery.html` — Tour gallery
- `contact.html` — Contact details and inquiry form
- `assets/css/style.css` — Complete website design
- `assets/js/main.js` — Quick inquiry and WhatsApp form logic
- `assets/images/logo.png` — Uploaded Nilkanth Tourism logo

## How to Run

1. Extract the ZIP file.
2. Open the project folder in VS Code.
3. Open `index.html` directly in Chrome, or install the VS Code **Live Server** extension.
4. Right-click `index.html` and choose **Open with Live Server**.

## Important Changes Before Publishing

### 1. Add Official WhatsApp Number
Open `assets/js/main.js` and replace:

```js
const WHATSAPP_NUMBER = "919033221100";
```

Use country code without `+`, spaces or dashes.

### 2. Add Phone Number and Social Media Links
Search all HTML files for:

- `+91 90332 21100`
- `https://facebook.com/`
- `https://instagram.com/`
- `https://wa.me/919033221100`

Replace them with official details.

### 3. Replace Example Packages
The package cards are professional samples. Replace titles, prices, dates, inclusions and images with actual upcoming tours.

### 4. Contact Form Behaviour
All inquiry forms open WhatsApp with the customer's entered details. No server/backend is required.

### 5. Publish
You can upload the full extracted folder to Hostinger `public_html`, cPanel, Netlify, GitHub Pages or any normal web hosting.
