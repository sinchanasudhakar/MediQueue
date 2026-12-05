const express = require("express");
const db = require("./db");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));
app.get("/", (req, res) => {
    res.send("Welcome to MediQueue Backend!");
});

// Patient registration
app.post("/register", (req, res) => {

    const { name, phone, email } = req.body;

    if (!name || !phone) {
        return res.status(400).send("Name and phone are required.");
    }

    const sql = `
        INSERT INTO patients
        (patient_name, phone, email)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [name, phone, email || null], (err, result) => {

        if (err) {
            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).send("Phone number already registered.");
            }

            console.error(err);
            return res.status(500).send("Registration failed.");
        }

        res.status(201).json({
            message: "Patient registered successfully!",
            patientId: result.insertId
        });
    });
});

const PORT = process.env.PORT||3000;

app.listen(PORT, () => {
    console.log(`MediQueue server running at http://localhost:${PORT}`);
});