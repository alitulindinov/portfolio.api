const Profile = require('../models/profileModel');

exports.getAllProfiles = (req, res) => {
  const profiles = Profile.getAll();
  res.status(200).json(profiles);
};

exports.getProfileById = (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid profile ID' });
  }

  const profile = Profile.getById(id);
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json(profile);
};

exports.createProfile = (req, res) => {
  const created = Profile.create(req.body);
  res.status(201).json(created);
};

exports.updateProfile = (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid profile ID' });
  }

  const updated = Profile.update(id, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json(updated);
};

exports.deleteProfile = (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid profile ID' });
  }

  const deleted = Profile.remove(id);
  if (!deleted) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json({
    message: 'Profile deleted successfully',
    profile: deleted
  });
};