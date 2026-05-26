const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const dealers = [
    { id: 1, name: "ABC Motors", location: "New York", rating: 4.5 },
    { id: 2, name: "XYZ Auto", location: "Los Angeles", rating: 4.2 },
    { id: 3, name: "Best Cars Inc", location: "Chicago", rating: 4.8 },
];

const pricing = {
    1: [{ dealerId: 1, price: 28500 }, { dealerId: 2, price: 27800 }, { dealerId: 3, price: 29200 }],
    2: [{ dealerId: 1, price: 23500 }, { dealerId: 2, price: 22900 }, { dealerId: 3, price: 24100 }],
    3: [{ dealerId: 1, price: 45000 }, { dealerId: 2, price: 44500 }, { dealerId: 3, price: 46200 }],
    4: [{ dealerId: 1, price: 42000 }, { dealerId: 2, price: 41500 }, { dealerId: 3, price: 43000 }],
    5: [{ dealerId: 1, price: 48000 }, { dealerId: 2, price: 47500 }, { dealerId: 3, price: 49000 }],
};

app.get('/api/dealers', (req, res) => {
    res.json(dealers);
});

app.get('/api/dealers/:productId', (req, res) => {
    const productId = parseInt(req.params.productId);
    const productDealers = pricing[productId] || [];
    const result = productDealers.map(p => {
        const dealer = dealers.find(d => d.id === p.dealerId);
        return { ...dealer, price: p.price };
    });
    res.json(result);
});

app.get('/api/dealer/:dealerId/:productId', (req, res) => {
    const dealerId = parseInt(req.params.dealerId);
    const productId = parseInt(req.params.productId);
    const productDealers = pricing[productId] || [];
    const dealerPrice = productDealers.find(p => p.dealerId === dealerId);
    const dealer = dealers.find(d => d.id === dealerId);
    if (dealer && dealerPrice) {
        res.json({ ...dealer, price: dealerPrice.price });
    } else {
        res.status(404).json({ error: "Not found" });
    }
});

app.listen(5001, () => console.log('Dealer pricing service running on port 5001'));
