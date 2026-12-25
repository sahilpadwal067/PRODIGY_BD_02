import app from "./app.js";
import prisma from "./config/prisma.js";

const PORT = 5000;

const startServer = async () => {
    try {
        await prisma.$connect();

        console.log("MySQL database connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();