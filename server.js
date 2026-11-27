
const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());

const FILE = "./users.json";

// Read users from JSON file
function readUsers() {
    return JSON.parse(fs.readFileSync(FILE, "utf8"));
}

// Write users to JSON file
function writeUsers(data) {
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}


// 1. Create User (POST)
app.post("/user", (req, res) => {

    const data = readUsers();

    const { name, age, email } = req.body;

    const users = data.users;

    for (let id in users) {
        if (users[id].email === email) {
            return res.json({
                message: "Email already exists."
            });
        }
    }

    const newId = data.nextId;

    users[newId] = {
        id: newId,
        name,
        age,
        email
    };

    data.nextId++;

    writeUsers(data);

    res.json({
        message: "User added successfully."
    });

});


// 2. Update User (PATCH)
app.patch("/user/:id", (req, res) => {

    const data = readUsers();

    const id = req.params.id;

    const user = data.users[id];

    if (!user) {
        return res.json({
            message: "User ID not found."
        });
    }

    const { name, age, email } = req.body;

    let updatedField = null;

    if (name !== undefined) {
        user.name = name;
        updatedField = "name";
    }

    if (age !== undefined) {
        user.age = age;
        updatedField = updatedField ? "multiple fields" : "age";
    }

    if (email !== undefined) {
        user.email = email;
        updatedField = updatedField ? "multiple fields" : "email";
    }

    writeUsers(data);

    const message = updatedField === "multiple fields"
        ? "User updated successfully."
        : updatedField
            ? `User ${updatedField} updated successfully.`
            : "User updated successfully.";

    res.json({
        message: message
    });

});


// 3. Delete User (DELETE)
app.delete("/user/:id", (req, res) => {

    const data = readUsers();

    const id = req.params.id;

    if (!data.users[id]) {
        return res.json({
            message: "User ID not found."
        });
    }

    delete data.users[id];

    writeUsers(data);

    res.json({
        message: "User deleted successfully."
    });

});


// 4. Get All Users (GET)
app.get("/user", (req, res) => {

    const data = readUsers();

    res.json(Object.values(data.users));

});


// 5. Get User By ID (GET)
app.get("/user/:id", (req, res) => {

    const data = readUsers();

    const id = req.params.id;

    const user = data.users[id];

    if (!user) {
        return res.json({
            message: "User not found."
        });
    }

    res.json(user);

});


// Start Server
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
