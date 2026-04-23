const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

const photos = [
  {
    id: 1,
    title: "Mountain Sunrise",
    caption: "A breathtaking view of the Alps at dawn.",
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
  },
  {
    id: 2,
    title: "Ocean Waves",
    caption: "Peaceful waves crashing on a sandy shore.",
    url: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600"
  },
  {
    id: 3,
    title: "Forest Path",
    caption: "A quiet walk through an ancient forest.",
    url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600"
  },
  {
    id: 4,
    title: "Desert Dunes",
    caption: "Golden sand dunes stretching to the horizon.",
    url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600"
  },
  {
    id: 5,
    title: "City Lights",
    caption: "A glittering skyline reflected in the river.",
    url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600"
  },
  {
    id: 6,
    title: "Snowy Peaks",
    caption: "Pure white snow covering mountain tops.",
    url: "https://images.unsplash.com/photo-1520962922320-2038eebab146?w=600"
  }
];

app.get('/api/photos', (req, res) => {
  res.json(photos);
});

app.listen(3000, () => {
  console.log('Backend running on http://localhost:3000');
});