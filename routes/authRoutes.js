const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../firebase");

const router = express.Router();

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;


    const userRef = db.collection("users");
    const snapshot = await userRef.where("email", "==", email).get();

    if (!snapshot.empty) {
      return res.status(400).send("Email already exists");
    }

    if (!name || !email || !password) {
      return res.status(400).send("All fields are required");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await userRef.add({
      name,
      email,
      password: hashedPassword,
      createdAt: new Date()
    });

    res.send("Signup successful! Please login.");
  } catch (err) {
    res.status(500).send(err.message);
  }
});



router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const snapshot = await db
      .collection("users")
      .where("email", "==", email)
      .get();

    if (snapshot.empty) {
      return res.status(400).send("User not found");
    }

    const user = snapshot.docs[0].data();

    
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).send("Invalid password");
    }

    req.session.user = user.email;

    res.send("Login successful!");
  } catch (err) {
    res.status(500).send(err.message);
  }
});


router.get("/logout", (req, res) => {
  req.session.destroy();
  res.send("Logged out");
});

module.exports = router;
