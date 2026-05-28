 const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Имитация базы данных (Тағамдар мәзірі)
const menu = [
    { id: 1, name: "Плов", price: 1800, category: "Горячее", img: "https://via.placeholder.com/150" },
    { id: 2, name: "Лагман", price: 1600, category: "Горячее", img: "https://via.placeholder.com/150" },
    { id: 3, name: "Шашлык", price: 1200, category: "Мясо", img: "https://via.placeholder.com/150" },
    { id: 4, name: "Кола", price: 500, category: "Напитки", img: "https://via.placeholder.com/150" }
];

// Түскен тапсырыстарды сақтау орны
let orders = [];

// 1. Мәзірді алу API-ы
app.get('/api/menu', (req, res) => {
    res.json(menu);
});

// 2. Тапсырыс қабылдау API-ы
app.post('/api/order', (req, res) => {
    const { table, items, total } = req.body;
    if (!table || !items || items.length === 0) {
        return res.status(400).json({ success: false, message: "Деректер қате!" });
    }
    
    const newOrder = {
        id: orders.length + 1,
        table,
        items,
        total,
        status: "Жаңа",
        time: new Date().toLocaleTimeString()
    };
    
    orders.push(newOrder);
    console.log(`[ЖАҢА ТАПСЫРЫС] Үстел №${table}, Соммасы: ${total} ₸`);
    res.json({ success: true, message: "Тапсырыс қабылданды!", orderId: newOrder.id });
});

// 3. Админ үшін тапсырыстарды көру API-ы
app.get('/api/admin/orders', (req, res) => {
    res.json(orders);
});

app.listen(PORT, () => {
    console.log(`Сервер мына мекенжайда қосылды: http://localhost:${PORT}`);
});