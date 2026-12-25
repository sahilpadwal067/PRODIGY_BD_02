import prisma from "../config/prisma.js";

const userController = {

    // CREATE USER
    async createUser(req, res) {
        try {
            const { name, email, age } = req.body || {};

            if (!name || !email || age === undefined) {
                return res.status(400).json({
                    message: "Name, email and age are required"
                });
            }

            if (typeof name !== "string" || !name.trim()) {
                return res.status(400).json({
                    message: "Name must be a valid string"
                });
            }

            if (
                typeof email !== "string" ||
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
            ) {
                return res.status(400).json({
                    message: "Please provide a valid email"
                });
            }

            if (
                typeof age !== "number" ||
                !Number.isInteger(age) ||
                age <= 0
            ) {
                return res.status(400).json({
                    message: "Age must be a positive integer"
                });
            }

            const newUser = await prisma.user.create({
                data: {
                    name: name.trim(),
                    email: email.trim().toLowerCase(),
                    age
                }
            });

            return res.status(201).json({
                message: "User created successfully",
                data: newUser
            });

        } catch (error) {
            if (error.code === "P2002") {
                return res.status(409).json({
                    message: "Email already exists"
                });
            }

            console.error("Create user error:", error);

            return res.status(500).json({
                message: "Internal server error"
            });
        }
    },


    // GET ALL USERS
    async getAllUsers(req, res) {
        try {
            const users = await prisma.user.findMany();

            return res.status(200).json({
                count: users.length,
                data: users
            });

        } catch (error) {
            console.error("Get users error:", error);

            return res.status(500).json({
                message: "Internal server error"
            });
        }
    },


    // GET USER BY ID
    async getUserById(req, res) {
        try {
            const { id } = req.params;

            const user = await prisma.user.findUnique({
                where: { id }
            });

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            return res.status(200).json({
                data: user
            });

        } catch (error) {
            console.error("Get user error:", error);

            return res.status(500).json({
                message: "Internal server error"
            });
        }
    },


    // UPDATE USER
    async updateUser(req, res) {
        try {
            const { id } = req.params;
            const { name, email, age } = req.body || {};

            if (
                name === undefined &&
                email === undefined &&
                age === undefined
            ) {
                return res.status(400).json({
                    message: "Provide at least one field to update"
                });
            }

            if (
                name !== undefined &&
                (typeof name !== "string" || !name.trim())
            ) {
                return res.status(400).json({
                    message: "Invalid name"
                });
            }

            if (
                email !== undefined &&
                (
                    typeof email !== "string" ||
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
                )
            ) {
                return res.status(400).json({
                    message: "Invalid email"
                });
            }

            if (
                age !== undefined &&
                (
                    typeof age !== "number" ||
                    !Number.isInteger(age) ||
                    age <= 0
                )
            ) {
                return res.status(400).json({
                    message: "Age must be a positive integer"
                });
            }

            const updateData = {};

            if (name !== undefined) {
                updateData.name = name.trim();
            }

            if (email !== undefined) {
                updateData.email = email.trim().toLowerCase();
            }

            if (age !== undefined) {
                updateData.age = age;
            }

            const updatedUser = await prisma.user.update({
                where: { id },
                data: updateData
            });

            return res.status(200).json({
                message: "User updated successfully",
                data: updatedUser
            });

        } catch (error) {
            if (error.code === "P2025") {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            if (error.code === "P2002") {
                return res.status(409).json({
                    message: "Email already exists"
                });
            }

            console.error("Update user error:", error);

            return res.status(500).json({
                message: "Internal server error"
            });
        }
    },


    // DELETE USER
    async deleteUser(req, res) {
        try {
            const { id } = req.params;

            const deletedUser = await prisma.user.delete({
                where: { id }
            });

            return res.status(200).json({
                message: "User deleted successfully",
                data: deletedUser
            });

        } catch (error) {
            if (error.code === "P2025") {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            console.error("Delete user error:", error);

            return res.status(500).json({
                message: "Internal server error"
            });
        }
    }

};

export default userController;