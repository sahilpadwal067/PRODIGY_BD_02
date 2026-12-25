import prisma from "./prisma.js";

const testConnection = async () => {
    try {
        await prisma.$connect();

        console.log("MySQL database connected successfully!");

        const result = await prisma.$queryRaw`SELECT 1`;
        console.log("Database test:", result);

    } catch (error) {
        console.error("Database connection failed:", error.message);
    } finally {
        await prisma.$disconnect();
    }
};

testConnection();