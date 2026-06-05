# Cypress E2E Portfolio - Sauce Demo

Automation framework built with Cypress for an e-commerce web application.

## 🧪 Test Coverage

| # | Test Suite | Test Cases |
|---|-----------|------------|
| 01 | Login | Valid credentials |
| 02 | Add to Cart | Add product, verify cart |
| 03 | Checkout | Complete purchase flow |
| 04 | Logout | Session termination |
| 05 | Login Negative | Invalid credentials, empty fields |

## 🛠️ Tech Stack

- Cypress 14+
- JavaScript
- Node.js

## ▶️ How to Run

Clone the repository:
```bash
git clone <your-repo-url>
cd cypress-ecommerce-portfolio
```

Install dependencies:
```bash
npm install
```

Open Cypress:
```bash
npx cypress open
```

Run headless:
```bash
npx cypress run
```

## 🌐 Application Under Test

[Sauce Demo](https://www.saucedemo.com) — E-commerce demo application