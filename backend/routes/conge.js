import express from "express";
import {
  createConge,
  deleteConge,
  getAllConges,
  getConge,
  updateConge,
} from "../controllers/conge.controller.js";

const router = express.Router();

router.route("/").get(getAllConges).post(createConge);

router.route("/:id").get(getConge).put(updateConge).delete(deleteConge);

export default router;
