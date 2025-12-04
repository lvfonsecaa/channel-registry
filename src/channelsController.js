const { pool } = require('./db');

async function getChannels(req, res) {
  try {
    const result = await pool.query(
      'SELECT id, name, display_name, webhook_url, active FROM sales_channel'
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
}

async function createChannel(req, res) {
  const { name, display_name, webhook_url } = req.body;

  try {
    const result = await pool.query(
      'INSERT INTO sales_channel (name, display_name, webhook_url) VALUES ($1,$2,$3) RETURNING *',
      [name, display_name, webhook_url]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
}

async function updateChannel(req, res) {
  const { id } = req.params;
  const { active, webhook_url } = req.body;

  try {
    const result = await pool.query(
      'UPDATE sales_channel SET active = COALESCE($1, active), webhook_url = COALESCE($2, webhook_url) WHERE id = $3 RETURNING *',
      [active, webhook_url, id]
    );

    if (!result.rows.length) {
      return res.status(404).json({ error: 'Channel not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
}

module.exports = {
  getChannels,
  createChannel,
  updateChannel,
};
