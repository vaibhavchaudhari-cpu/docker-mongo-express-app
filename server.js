// 1. Import Dependencies
const express = require("express");
const { MongoClient } = require("mongodb");

// 2. Setup the Express App
const app = express();
const PORT = 5050;

// 3. Configure Express Middleware (to understand request data)
app.use(express.json()); // For JSON requests
app.use(express.urlencoded({ extended: true })); // For HTML form requests
app.use(express.static("public")); // To serve static files like index.html

// 4. MongoDB Connection Setup
// This URL assumes MongoDB is running on your local machine (not in Docker yet)
const MONGO_URL = "mongodb://root:root@mongo:27017";
const client = new MongoClient(MONGO_URL);
let db; // This variable will hold our database connection

// 5. Main function to connect to DB and start the server
async function startServer() {
  try {
    // Connect to MongoDB
    await client.connect();
    console.log("Connected successfully to local MongoDB server");
    db = client.db("mydata"); // Select the 'mydata' database

    // Start the Express server ONLY after the DB connection is successful
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (err) {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1); // Exit the application if the database connection fails
  }
}

// 6. Define API Routes (Endpoints)
app.get("/getUsers", async (req, res) => {
  try {
    const users = await db.collection('users').find({}).toArray();
    res.status(200).json(users);
  } catch (err) {
    // ADD THIS LINE HERE AS WELL
    console.error("ERROR GETTING USERS:", err);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

app.post("/addUser", async (req, res) => {
  try {
    const user = { name: req.body.name, email: req.body.email };
    const result = await db.collection('users').insertOne(user);
    console.log("User added with ID:", result.insertedId);
    res.redirect('/');
  } catch (err) {
    // THIS IS THE IMPORTANT CHANGE
    console.error("ERROR ADDING USER:", err); 
    res.status(500).json({ error: "Failed to add user" });
  }
});
// 7. Call the main function to start everything
startServer();