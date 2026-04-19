const db = require('../config/db');

exports.addContact = async (req, res) => {
  const { name, email, message } = req.body;

  await db.query(
    'INSERT INTO contacts(name, email, message) VALUES(?,?,?)',
    [name, email, message]
  );

  res.send("Contact saved");
};
