const express = require("express");
const cors = require("cors");
const db = require("./db");
const app = express();

const PORT = process.env.PORT || 5001;
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello from the backend");
});

// GET METHOD
app.get("/notes", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM notes");

    res.json(result.rows);
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Server error");
  }
});
app.get("/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query("SELECT * FROM notes WHERE id = $1", [id]);
    if (result.rowCount === 0) {
      return res.status(404).json(`Note with id ${id} not found`);
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Server error");
  }
});
app.put("/notes/:id", async (req, res) => {
  try {
    const { id } = req.params; //params come from the /notes/:id in the route
    const { description } = req.body; // body of the request comes from the DB ()

    const result = await db.query(
      "UPDATE notes SET description = $1 WHERE id = $2",
      [description, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json("Could NOT change note description.");
    }

    res.json(`Note with id ${id} was updated`);

  } catch (err) {
    console.log(err.message);
    res.status(500).send("Server error");
  }
});
//DELETE METHOD
app.delete("/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query("DELETE FROM notes WHERE id = $1", [id]);

    if (result.rowCount === 0) {
      return res.status(404).json(`Note with id ${id} not found`);
    }

    res.json(`Successfully deleted note with id ${id}`);
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Server error");
  }
});
//POST METHOD
app.post("/notes", async (req, res) => {
  try {
    const { description } = req.body;

    const note = await db.query(
      "INSERT INTO notes (description) VALUES($1) RETURNING *",
      [description]
    );

    res.json({body: note.rows[0], message:"successfully created note"});
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Server error");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
