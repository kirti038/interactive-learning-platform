const express = require("express");
const router = express.Router();

const contents = [
  { _id: 1, title: "First Post", description: "This is a test content." },
  { _id: 2, title: "Second Post", description: "Another test content." },
];


// Example GET route
router.get("/", (req, res) => {
  res.json({ message: "Content API is working!" });
});

// Example Dashboard data
router.get("/dashboard", (req, res) => {
  res.json({
    stats: {
      users: 120,
      posts: 45,
      comments: 300,
    },
  });
});

module.exports = router;
