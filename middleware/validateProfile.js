const validateProfile = (req, res, next) => {
  const { name, email, title, bio } = req.body || {};

  if (typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'Name is required' });
  }

  if (typeof email !== 'string' || !email.trim() || !email.includes('@')) {
    return res.status(400).json({ error: 'A valid email is required' });
  }

  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'Professional title is required' });
  }

  if (typeof bio !== 'string' || !bio.trim()) {
    return res.status(400).json({ error: 'Biography is required' });
  }

  next();
};

module.exports = validateProfile;