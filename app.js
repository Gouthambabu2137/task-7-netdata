const express = require('express');
const client = require('prom-client'); // Prometheus client

const app = express();
const PORT = 3000;

// Collect default metrics (CPU, memory, event loop, etc.)
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics();

// Metrics endpoint for Prometheus
app.get('/metrics', async (req, res) => {
    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
});

// Your existing endpoint
app.get('/', (req, res) => {
    res.send('Hello from Goutham!');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
