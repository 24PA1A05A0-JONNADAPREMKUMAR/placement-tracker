const express = require("express");
const db = require("../firebase");

const router = express.Router();

function isAuth(req, res, next) {
  if (!req.session.user) {
    return res.status(401).send("Login required");
  }
  next();
}

router.post("/addApplication", isAuth, async (req, res) => {
  try {
    const { company, role, status, date, notes } = req.body;

    await db.collection("applications").add({
      userEmail: req.session.user,
      company,
      role,
      status,
      date,
      notes
    });

    res.send("Application added!");
  } catch (err) {
    res.status(500).send(err.message);
  }
});


router.get("/dashboard", isAuth, async (req, res) => {
  try {
    const snapshot = await db
      .collection("applications")
      .where("userEmail", "==", req.session.user)
      .get();

    let stats = {
      total: 0,
      interview: 0,
      rejected: 0,
      offer: 0
    };

    snapshot.forEach(doc => {
      stats.total++;
      const status = doc.data().status;

      if (status === "Interview") stats.interview++;
      if (status === "Rejected") stats.rejected++;
      if (status === "Offer") stats.offer++;
    });

    res.json(stats);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;
