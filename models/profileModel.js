let profiles = [
  {
    id: 1,
    name: 'Ali Tulindinov',
    email: 'ali@example.com',
    title: 'Backend Developer',
    bio: 'Software engineering student learning Node.js and Express.'
  },
  {
    id: 2,
    name: 'Amina Serik',
    email: 'amina@example.com',
    title: 'Frontend Developer',
    bio: 'Builds clean web interfaces with HTML, CSS and JavaScript.'
  }
];

let nextId = 3;

const getAll = () => {
  return profiles;
};

const getById = (id) => {
  return profiles.find((p) => p.id === id);
};

const create = ({ name, email, title, bio }) => {
  const newProfile = {
    id: nextId++,
    name: name.trim(),
    email: email.trim(),
    title: title.trim(),
    bio: bio.trim()
  };

  profiles.push(newProfile);
  return newProfile;
};

const update = (id, { name, email, title, bio }) => {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return null;

  profiles[index] = {
    id,
    name: name.trim(),
    email: email.trim(),
    title: title.trim(),
    bio: bio.trim()
  };

  return profiles[index];
};

const remove = (id) => {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const deleted = profiles.splice(index, 1)[0];
  return deleted;
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};