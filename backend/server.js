// backend/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const authMiddleware = require('./middleware/auth');

const app = express();
const mongoose = require('mongoose');
const tripRoutes = require('./routes/trips');

// Connexion MongoDB (utilise MongoDB Atlas gratuit ou local)
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/tripplanner');

// Après mongoose.connect(...)
const db = mongoose.connection;
db.on('connected', () => {
  console.log('✅ Connecté à MongoDB Atlas');
});
db.on('error', (err) => {
  console.error('❌ Erreur de connexion à MongoDB:', err);
});



app.use(cors());
app.use(express.json());
app.use('/api/trips', tripRoutes);
app.use('/api/auth', authRoutes);



const PORT = process.env.PORT || 5000;

app.get('/api/test', authMiddleware, (req, res) => {
  res.json({ message: 'Accès autorisé', user: req.user.username });
});

app.get('/', (req, res) => {
  res.json({ message: "TripPlanner API is running!" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});