
// Step 1: Import packages
const mysql2 = require("mysql2/promise");
const express = require("express");

// Step 2: Initialize Express
const app = express();

// Step 3: Database configuration
const myDBconnection = mysql2.createPool({
    host: "localhost",
    user: "agustibache",
    password: "agustibachipassword",
    database: "agusbachdatabase",
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit: 0
});
  //step 5: crash and database connecte
  // step 6: test route
  app.get("/test", (req,res) =>{
    res.send("backend is ruuning")
  })
// Step 4: Connect to database and start server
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
