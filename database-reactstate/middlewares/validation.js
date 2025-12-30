const middle1 = (req, res, next) => {
  const { name, email, phone } = req.body;

  try {
    if (!name || name.length < 3) {
      return res.status(401).json({ error: "Name must be valid" });
    }

    if (!email || !email.endsWith("@gmail.com")) {
      return res.status(401).json({ error: "Email must be valid" });
    }

    if (!phone || phone.toString().length < 10) {
      return res.status(401).json({ error: "Phone number must be valid" });
    }

 
    next();

  } catch (err) {
    res.status(500).json({ error: "Failed to validate data" });
  }
};

module.exports = middle1;
