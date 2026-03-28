# 📦 Inventory Management System

A full-stack **Inventory Management System** built with **Laravel** (PHP) and **TypeScript**, designed to help businesses track products, monitor stock levels, and generate sales reports.

---

## 🚀 Features

- 📊 **Dashboard Overview** — At-a-glance view of products, low-stock alerts, today's sales, and monthly revenue
- 🛍️ **Product Management** — Add, edit, and manage your product catalog
- 📦 **Stock Tracking** — Record stock-in and stock-out movements with quantities and values
- ⚠️ **Low Stock Alerts** — Set thresholds per product and get notified when stock runs low
- 📈 **Sales Reports** — View recent sales and generate full reports with revenue breakdown
- 👤 **User Authentication** — Secure login with role-based access

---

## 🛠️ Tech Stack

| Layer      | Technology          |
|------------|---------------------|
| Backend    | PHP / Laravel       |
| Frontend   | TypeScript / Inertia.js |
| Styling    | CSS / Bootstrap     |
| Database   | MySQL               |
| Build Tool | Vite / Node.js      |

---

## ⚙️ Installation & Setup

### Prerequisites

- PHP >= 8.1
- Composer
- Node.js >= 18
- MySQL

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/rajg18342-lang/Inventory_system.git
cd Inventory_system

# 2. Install PHP dependencies
composer install

# 3. Install Node dependencies
npm install

# 4. Copy environment file and configure
cp .env.example .env

# 5. Generate application key
php artisan key:generate

# 6. Set up your database in .env, then run migrations
php artisan migrate

# 7. (Optional) Seed sample data
php artisan db:seed

# 8. Build frontend assets
npm run build

# 9. Start the development server
php artisan serve
```

Visit `http://localhost:8000` in your browser.

---

## 📂 Project Structure

```
Inventory_system/
├── app/              # Laravel application logic (Models, Controllers)
├── bootstrap/        # App bootstrap files
├── config/           # Configuration files
├── database/         # Migrations and seeders
├── public/           # Public assets
├── resources/        # Views, TypeScript, CSS
├── routes/           # Web and API routes
├── storage/          # Logs and file storage
└── tests/            # Feature and unit tests
```

---

## 📸 Screenshots

### Dashboard
![Dashboard](./screenshots/dashboard.png)

> Stock levels, low-stock alerts, and recent sales at a glance.

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

## 👩‍💻 Author

**G Padmavathi** — [@rajg18342-lang](https://github.com/rajg18342-lang)
