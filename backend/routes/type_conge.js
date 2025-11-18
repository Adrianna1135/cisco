import express from "express";
import { getAllTypeConges } from "../controllers/type_conge.controller.js";

const router = express.Router();

router.route("/").get(getAllTypeConges);

export default router;
