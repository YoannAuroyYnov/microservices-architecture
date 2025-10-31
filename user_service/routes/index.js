import { Router } from "express";
import users from "../jsonData/users.json" with { type: "json" };
const router = Router();

router.get("/", (_, res) => {
  res.status(200).json({ message: "Users list endpoint", data: users });
});

router.get("/:id", (req, res) => {
  const userId = req.params.id;
  const user = users.find(u => u.id.toString() === userId);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.status(200).json({ message: "User details endpoint", data: user });
});

export { router };
