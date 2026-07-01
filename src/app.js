// SERVER---KO---CREATE---KRNA

const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Home Page")
});

const notes = []

//POST Notes
app.post("/notes", (req, res) => {

    console.log(req.body);
    notes.push(req.body);

    console.log(notes);

    res.send("notes created")
})

//GET Notes
app.get("/notes", (req, res) => {
    res.send(notes);
})

//DELETE Notes
app.delete("/notes/:index", (req, res) => {
    delete notes[req.params.index];

    res.send("note deleted successfully")
})

//PATCH Notes
app.patch("/notes/:index", (req, res) => {
    notes[req.params.index].contentdescription = req.body.contentdescription;

    res.send("Note Updated Successfully")
})

module.exports = app;