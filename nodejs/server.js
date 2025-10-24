const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Node.js backend is running!');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on port ${PORT}`);
});