// Simple in-memory store for example purposes
const store = [];

exports.listItems = (req, res) => {
  res.json(store);
};

exports.createItem = (req, res) => {
  const item = req.body;
  if (!item || typeof item !== 'object') {
    return res.status(400).json({ error: 'invalid_payload' });
  }
  store.push(item);
  res.status(201).json(item);
};