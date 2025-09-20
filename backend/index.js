const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let orders = [
  {
    order_id: '12345',
    product_name: 'Premium Cotton T-Shirt',
    supplier_video_hash: null,
    customer_return_video_hash: null,
    status: 'Pending'
  },
  {
    order_id: '67890',
    product_name: 'Wireless Bluetooth Headphones',
    supplier_video_hash: null,
    customer_return_video_hash: null,
    status: 'Pending'
  }
];

app.post('/api/generate_seal', (req, res) => {
  const { order_id } = req.body;
  const order = orders.find(o => o.order_id === order_id);
  if (order) {
    order.supplier_video_hash = 'supp_hash_' + Math.random().toString(36).substring(2, 15);
    res.json({ "message": "TrustShield Seal Generated Successfully" });
  } else {
    res.status(404).json({ "message": "Order not found" });
  }
});

app.post('/api/submit_return', (req, res) => {
  const { order_id, video_filename } = req.body;
  const order = orders.find(o => o.order_id === order_id);
  if (order) {
    if (video_filename === 'correct_item.mp4') {
      order.customer_return_video_hash = 'correct_hash';
    } else if (video_filename === 'wrong_item.mp4') {
      order.customer_return_video_hash = 'wrong_hash';
    }
    res.json({ "message": "Return video submitted for verification" });
  } else {
    res.status(404).json({ "message": "Order not found" });
  }
});

app.get('/api/get_verification_result', (req, res) => {
  const { order_id } = req.query;
  const order = orders.find(o => o.order_id === order_id);
  if (order) {
    if (order.customer_return_video_hash === 'correct_hash') {
      res.json({ "status": "Match Verified", "message": "Your refund has been initiated." });
    } else if (order.customer_return_video_hash === 'wrong_hash') {
      res.json({ "status": "Mismatch Detected", "message": "The returned item does not match the original shipment." });
    } else {
      res.json({ "status": "Pending", "message": "Verification in progress." });
    }
  } else {
    res.status(404).json({ "message": "Order not found" });
  }
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
