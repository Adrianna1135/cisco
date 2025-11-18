import express from "express";
import {
  createPersonnel,
  deletePersonnel,
  getAllPersonnels,
  getPersonnel,
  updatePersonnel,
} from "../controllers/personnel.controller.js";

const router = express.Router();

router.route("/").get(getAllPersonnels).post(createPersonnel);

router
  .route("/:id")
  .get(getPersonnel)
  .put(updatePersonnel)
  .delete(deletePersonnel);

export default router;
