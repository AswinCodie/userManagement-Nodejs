const express = require("express");
const app = express();

let users = [
    {
        id: 1,
        name: "Arjun",
        email: "arjun@gmail.com"
    },
    {
        id: 2,
        name: "Rahul",
        email: "rahul@gmail.com"
    }
];

let nextId = 3;

app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is running");
});


app.get("/users", (req, res) => {
    res.status(200).json(users);
});


app.get("/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
});



app.post("/users", (req, res) => {
    const { name, email } = req.body || {};

    if (typeof name !== "string" || typeof email !== "string" ||
        !name.trim() || !email.trim()) {
        return res.status(400).json({ message: "Name and email are required" });
    }

    const newUser = {
        id: nextId++,
        name: name,
        email: email
    };

    users.push(newUser);

    res.status(201).json(newUser);
});



app.put("/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    const { name, email } = req.body || {};

    if (typeof name !== "string" || typeof email !== "string" ||
        !name.trim() || !email.trim()) {
        return res.status(400).json({ message: "Name and email are required" });
    }

    user.name = name;
    user.email = email;

    res.status(200).json(user);
});



    app.delete("/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    users.splice(index, 1);

    res.status(200).json({ message: "User deleted successfully" });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});