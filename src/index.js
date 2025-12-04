const express = require('express');
const dotenv = require('dotenv');
const {
  getChannels,
  createChannel,
  updateChannel,
} = require('./channelsController');

dotenv.config();

const app = express();
app.use(express.json());

// Rutas del microservicio
app.get('/channels', getChannels);
app.post('/channels', createChannel);
app.patch('/channels/:id', updateChannel);

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`Channel Registry Service running on port ${PORT}`);
});
