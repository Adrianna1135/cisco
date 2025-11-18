import express from "express";
import cors from "cors";

import personnelRoutes from "./routes/personnel.js";
import congeRoutes from "./routes/conge.js";
import typeConges from "./routes/type_conge.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/personnels", personnelRoutes);
app.use("/api/conges", congeRoutes);
app.use("/api/type_conges", typeConges);

app.listen(4000, () => {
  console.log("Backend test démarré sur http://localhost:4000");
});
