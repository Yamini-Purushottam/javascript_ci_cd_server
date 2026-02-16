const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

let students = [
    { id: 1, name: "A", mobileno: 8978735498, address: "ABC", age: 20 },
    { id: 2, name: "B", mobileno: 7873547890, address: "BCD", age: 25 }
];

// GET all students
app.get("/students", (req, res) => {
    res.json(students);
});

// POST - Add student
app.post("/students", (req, res) => {
    const newStudent = {
        id: students.length + 1,
        ...req.body
    };

    students.push(newStudent);
    res.json(newStudent);
});

// PUT - Update student
app.put("/students/:id", (req, res) => {
    const student = students.find(s => s.id == req.params.id);

    if (!student) return res.status(404).send("Student not found");

    Object.assign(student, req.body);
    res.json(student);
});

// DELETE - Delete student
app.delete("/students/:id", (req, res) => {
    students = students.filter(s => s.id != req.params.id);
    res.send("Student deleted");
});

app.listen(3000, () => console.log("Server running on 3000"));
