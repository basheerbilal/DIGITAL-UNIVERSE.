# Localhost PHP + MySQL Setup Guide 🚀
*Aasan tareen tareeqa Digital Universe ko local machine par run karne ka!*

Iss folder (`/php-backend`) me complete PHP files aur MySQL Database schema database structures ke sath ready hai. App isko apne computer par **XAMPP / WAMP** use karte hue easily run kar sakte hain.

---

## Step 1: Install XAMPP
Agar aapke paas XAMPP install nahi hai:
1. [Apache Friends Website](https://www.apachefriends.org/) se local server package **XAMPP** download karein aur install karein.

## Step 2: MySQL Database Create aur Import karein
1. **XAMPP Control Panel** open karein.
2. `Apache` aur `MySQL` ke sath lage button **Start** par click karein.
3. Kisi bhi browser me `http://localhost/phpmyadmin/` open karein.
4. Top menu me **Databases** par click karein.
5. Create database box me likhein: `digital_universe` aur **Create** dabayein.
6. Banayi hui database `digital_universe` select karein aur top menu me **Import** tab par click karein.
7. Choose File box me hamari banayi hui `/php-backend/schema.sql` file select karein aur page ke end me **Import** (ya **Go**) button dabayein. All tables database me automatically ban jayengi aur demo products seed ho jayenge.

## Step 3: PHP Files copy karein
1. Apne XAMPP folder me jayein (normally `C:\xampp\htdocs\`).
2. Wahan ek new folder banayein: `digital_universe_api`.
3. Hamari saari `.php` files (jaise `config.php`, `products.php`, `categories.php`, `reviews.php`, `orders.php`, `logs.php`) iss new banaye huye `xampp/htdocs/digital_universe_api/` folder me copy-paste kar dein.

## Step 4: React App se local PHP connect karna
Ab local react-app ko PHP api ke sath connect karne ke do customizable tarike hain:

### Option A: API Proxy (Recommended)
Apni React app ke `vite.config.ts` me api proxy address ko change karein:
```ts
server: {
  proxy: {
    '/api': {
      target: 'http://localhost/digital_universe_api',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, '') // direct .php endpoints handle karne ke liye
    }
  }
}
```
Is tarah react fetch requests automatically local PHP server par route ho jayengi!

### Option B: Base URL Direct call karna
Aap React app me backend API URL configured kar sakte hain. Jaise:
`const API_BASE = 'http://localhost/digital_universe_api';`
Aur endpoints ko fetch karte waqt direct: `${API_BASE}/products.php` call karein.

---

## PHP Endpoints Reference:
* **Category API**: `http://localhost/digital_universe_api/categories.php`
* **Products API**: `http://localhost/digital_universe_api/products.php`
* **Reviews API**: `http://localhost/digital_universe_api/reviews.php`
* **Orders API**: `http://localhost/digital_universe_api/orders.php`
* **Logs API**: `http://localhost/digital_universe_api/logs.php`
