
const mysql2 = require("mysql2/promise");
const express = require("express");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// app.use(cors());

// Step 1: Database configuration
const myDBconnection = mysql2.createPool({
    host: "localhost",
    user: "agustibache",
    password: "agustibachipassword",
    database: "agusbachdatabase",
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit: 0
});

// Step 2: Test route
app.get("/test", (req, res) => {
    res.send("Backend is running!");
});

// Step 3: Create table
app.get("/createTable", async (req, res) => {
    try {
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS userInfo (
                user_id INT AUTO_INCREMENT,
                user_first_name VARCHAR(255) NULL,
                user_last_name VARCHAR(255) NULL,
                user_email VARCHAR(255) NOT NULL,
                user_batch VARCHAR(255) NOT NULL,
                user_group VARCHAR(255) NOT NULL,
                user_course VARCHAR(255) NOT NULL,
                PRIMARY KEY(user_id)
            )
        `;

        const [result] = await myDBconnection.query(createTableQuery);

        console.log(result);

        res.send("Table created successfully!");

    } catch (error) {
        console.log(error);
        res.status(500).send("Error creating table");
    }
});
// insert data
app.post("/insertUser", async (req, res) => {
    try {
        // Get data from request body
        const {
            user_first_name,
            user_last_name,
            user_email,
            user_batch,
            user_group,
            user_course
        } = req.body;

        // SQL query
        const insertQuery = `
            INSERT INTO userInfo
            (user_first_name, user_last_name, user_email,
             user_batch, user_group, user_course)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        // Insert data into database
        const [result] = await myDBconnection.query(
            insertQuery,
            [
                user_first_name,
                user_last_name,
                user_email,
                user_batch,
                user_group,
                user_course
            ]
        );

        res.send({
            message: "User inserted successfully!",
            user_id: result.insertId
        });

    } catch (error) {
        console.log(error);
        res.status(500).send("Error inserting user");
    }
});

// Step 4: Connect database and start server
async function startServer() {
    try {
        const connection = await myDBconnection.getConnection();

        console.log("Database connected successfully!");

        connection.release();

        const PORT = 3036;
    app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
      });
    } catch (error) {
        console.log("Database connection failed:", error);
    }
}

startServer();
