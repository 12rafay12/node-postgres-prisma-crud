import prisma from "../config/prismaClient.js";

export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res
      .status(500)
      .json({ error: "Something went wrong while fetching users" });
  }
};

export const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ error: "Name, email, and password are required" });
    }

    // ✅ Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({ error: "Email already in use" });
    }

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password,
        role: role || "Normal",
      },
    });

    res.status(201).json(newUser);
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ error: "Something went wrong while creating user" });
  }
};

export const getUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const user = await prisma.user.findUnique({
      where: {
        id: id,
      },
    });
    if (!user) {
      return res.status(400).json({ error: "user not found!" });
    }
    res.status(200).json(user);
  } catch (error) {
    console.error("error fetching one user", error);
    res.status(500).json({ error: "Something went wrong while fetching user" });
  }
};

export const updateUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updatedUser = await prisma.user.update({
      where: { id: id },
      data: req.body,
    });
    if (!updatedUser) {
      return res.status(400).json({ error: "User not found!" });
    }
    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("error fetching one user", error);
    res.status(500).json({ error: "Something went wrong while updating user" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const user = await prisma.user.delete({
      where: {
        id: id,
      },
    });
    if (!user) {
      return res.status(400).json({ error: "user not found!" });
    }
    res.status(200).json(user);
  } catch (error) {
    console.error("error fetching one user", error);
    res.status(500).json({ error: "Something went wrong while fetching user" });
  }
};
