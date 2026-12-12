import { Router } from "express";
import { protect } from "../middleware/auth.js";
import {
  getItems,
  getItem,
  createItem,
  updateItem,
  deleteItem,
} from "../controllers/wishlistController.js";
const router = Router();
router.use(protect);
router.route("/").get(getItems).post(createItem);
router.route("/:id").get(getItem).put(updateItem).delete(deleteItem);
export default router;
