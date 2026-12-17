
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    userType: String,
    password: String,
    online: Boolean,
    createdAt: String
});

const User = mongoose.model("User", userSchema);

const bcrypt = require("bcrypt");

app.get("/", (req, res) => {
    res.send("Argon2 Authentication API is running!");
});

app.post("/register", async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 12);
        const newUser = new User({
            name: req.body.name,
            email: req.body.email,
            userType: req.body.userType,
            password: hashedPassword,
            online: false,
            createdAt: new Date().toISOString()
        });

        newUser.save();

        res.status(201).json({
            message: "User saved successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error saving user"
        });
    }
});

app.get("/users", async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json(users);

    } catch (error) {

        res.status(500).json({
            message: "Database connection failed"
        });

    }
});
    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid credentials"
            });
        }

    res.json({
        message: "Data received successfully",
        user: {
            name,
            email
        }
    });

});

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected!"))
    .catch(err => console.log(err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
