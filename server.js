// server.js

const express = require('express'); // Import Express
const app = express();              // Create an Express app
const PORT = 3000;                  // Define port

// Define a GET route
app.get('/', (req, res) => {
    res.send({ message: 'Hello World!' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
