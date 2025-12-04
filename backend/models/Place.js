// backend/models/Place.js
const placeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  country: { type: String, required: true },
  type: { type: String, enum: ['restaurant', 'museum', 'park', 'hotel', 'viewpoint'] },
  avgRating: { type: Number, default: 0 },
  visitCount: { type: Number, default: 0 }
});