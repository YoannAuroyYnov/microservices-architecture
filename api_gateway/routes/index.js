import { Router } from "express";
import axios from "axios";

axios.interceptors.request.use((config) => {
  config.headers.Origin = `http://localhost:${process.env.PORT || 5002}`;
  return config;
});

const router = Router();

const ORDER_SERVICE_URL = process.env.ORDER_SERVICE_URL || "http://localhost:5051";
const USER_SERVICE_URL = process.env.USER_SERVICE_URL || "http://localhost:5050";

router.get("/users", async (_, res) => {
  const {
    data: { data: users },
  } = await axios.get(`${USER_SERVICE_URL}/users`);
  res.status(200).json({ message: "Index users", data: users });
});

router.get("/users/:id", async (req, res) => {
  const userId = req.params.id;
  try {
    const {
      data: { data: user },
    } = await axios.get(`${USER_SERVICE_URL}/users/${userId}`);
    res.status(200).json({ message: "Show user", data: user });
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/orders", async (_, res) => {
  const {
    data: { data: orders },
  } = await axios.get(`${ORDER_SERVICE_URL}/orders`);
  res.status(200).json({ message: "Index orders", data: orders });
});

router.get("/orders/:id", async (req, res) => {
  const userId = req.params.id;
  try {
    const {
      data: { data: orders },
    } = await axios.get(`${ORDER_SERVICE_URL}/orders/${userId}`);
    const {
      data: { data: user },
    } = await axios.get(`${USER_SERVICE_URL}/users/${userId}`);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: "Show order", data: orders, user: user });
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.status(500).json({ message: "Internal server error" });
  }
});

export { router };
