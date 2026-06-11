const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// CREATE
app.post("/leads", (req, res) => {
  const { name, email } = req.body;
  db.run(
    "INSERT INTO leads (name, email) VALUES (?, ?)",
    [name, email],
    function (err) {
      if (err) return res.send(err);
      res.send({ id: this.lastID });
    }
  );
});

// READ
app.get("/leads", (req, res) => {
  db.all("SELECT * FROM leads", (err, rows) => {
    if (err) return res.send(err);
    res.json(rows);
  });
});

// UPDATE
app.put("/leads/:id", (req, res) => {
  const { status, notes } = req.body;
  db.run(
    "UPDATE leads SET status=?, notes=? WHERE id=?",
    [status, notes, req.params.id],
    function (err) {
      if (err) return res.send(err);
      res.send({ updated: this.changes });
    }
  );
});

// DELETE
app.delete("/leads/:id", (req, res) => {
  db.run("DELETE FROM leads WHERE id=?", [req.params.id], function (err) {
    if (err) return res.send(err);
    res.send({ deleted: this.changes });
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});