import { Router } from "express";
import orders from "../jsonData/orders.json" with { type: "json" };
const router = Router();

router.get("/", (_, res) => {
  res.status(200).json({ message: "Orders list endpoint", data: orders });
});
  
router.get("/:user_id", (req, res) => {
  const userId = req.params.user_id;
  const order = orders.filter(o => o.userId.toString() === userId);
  if (!order || order.length === 0) {
    return res.status(404).json({ message: "User not found" });
  }
  res.status(200).json({ message: "Order details endpoint", data: order });
});

export { router };
