// backend/models/Trip.js
const mongoose = require('mongoose');

// Schéma d'une activité (imbriquée dans destination)
const activitySchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['culture', 'food', 'nature', 'leisure'], default: 'culture' },
  date: { type: Date, required: true }
});

// Schéma d'une destination
const destinationSchema = new mongoose.Schema({
  city: { type: String, required: true },
  country: { type: String, required: true },
  arrivalDate: { type: Date, required: true },
  departureDate: { type: Date, required: true },
  //activities: [activity stoactivitySchema] // tableau d'activités
});

// Schéma principal du voyage (Trip)
const tripSchema = new mongoose.Schema({
  title: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  destinations: [destinationSchema],

  // 🔥 AJOUT DES 2 NOUVEAUX CHAMPS ICI 🔥
  author: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  isPublic: { 
    type: Boolean, 
    default: false 
  }

}, { timestamps: true }); // optionnel : ajoute createdAt / updatedAt

module.exports = mongoose.model('Trip', tripSchema);