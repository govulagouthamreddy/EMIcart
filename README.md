# ⚡ EMIKart — Shop Now, Pay Later

An e-commerce storefront where every product can be bought on EMI. Browse products, filter by category, and use the built-in EMI calculator to see the monthly payment before you buy.

### 🔗 Live preview: **https://govulagouthamreddy.github.io/EMIcart/**

---

## ✨ Features

- **Product catalogue**: 12 products across Smartphones, Laptops, Audio, TVs, Tablets, Cameras and Appliances, with ratings, discounts and feature lists
- **Category filters**: show one category or all products
- **Product details page**: full description and features for each product
- **EMI calculator**: pick 3, 6, 9 or 12 months, or set your own amount, interest rate and tenure; shows monthly EMI, total amount and total interest
- **"EMI from ₹X/mo"** shown on every product card
- **Login / sign-up / logout**: accounts are stored in the browser's `localStorage` (no server needed)
- Responsive layout for mobile and desktop

## 🧮 EMI formula

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
P = loan amount, r = monthly interest rate (annual rate / 12 / 100), n = number of months
```

## 🛠 Tech stack

| Technology | Used for |
|---|---|
| HTML5 | Page structure (`index.html`, `product.html`, `login.html`) |
| CSS3 | Styling, layout and responsiveness (`style.css`) |
| JavaScript (ES6) | Product data, filters, EMI calculator, auth (`script.js`) |
| localStorage | Saving users and the logged-in session |

## 📁 Project structure

```
EMIcart/
├── index.html     ← Home page, product grid, EMI calculator modal
├── product.html   ← Single product details page
├── login.html     ← Login and sign-up
├── script.js      ← All app logic
└── style.css      ← All styles
```

## ▶️ Run locally

No installation needed. Download the repo and open `index.html` in a browser.

## 👤 Author

**Govula Goutham Reddy** — B.Tech CSE, SR University

[GitHub](https://github.com/govulagouthamreddy) · [LinkedIn](https://www.linkedin.com/in/govulagouthamreddy)
