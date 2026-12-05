const express = require('express');
const chat = require('./routes/chatRoute');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use('/chat', chat);

app.listen(PORT, () => {
    console.log(`Chat API server running on port ${PORT}`);
});
