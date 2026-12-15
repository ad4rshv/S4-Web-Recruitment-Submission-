const express = require('express');
const pool = require('./db');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.send('Lost and Found API is running!');
});

// Get all items from PostgreSQL
app.get('/items', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM items');

        res.json(result.rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Database error'
        });
    }
});


// Create a new item
app.post('/items', async (req, res) => {
    try {
        const { item_name, description, category, location, status } = req.body;
        if (!item_name || !item_name.trim()) {
    return res.status(400).json({
        error: 'Item name is required'
    });
}
        if (status && !['Lost', 'Found'].includes(status)) {
    return res.status(400).json({
        error: 'Invalid status'
    });
}
        const result = await pool.query(
            `INSERT INTO items
            (item_name, description, category, location, status)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [item_name, description, category, location, status || 'Lost']
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Database error' });
    }
});


// Update an existing item
app.put('/items/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { item_name, description, category, location, status } = req.body;

        const result = await pool.query(
            `UPDATE items
             SET item_name = $1,
                 description = $2,
                 category = $3,
                 location = $4,
                 status = $5
             WHERE id = $6
             RETURNING *`,
            [item_name, description, category, location, status, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: 'Item not found'
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Database error' });
    }
});


app.delete('/items/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM items WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: 'Item not found'
            });
        }

        res.json({
            message: 'Item deleted successfully',
            deletedItem: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Database error'
        });
    }
});


const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
