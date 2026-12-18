require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const healthRoutes = require("./routes/health");
const membriRoutes = require("./routes/membri");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());
// Servește frontendul
app.use(express.static(path.join(__dirname, "../Frontend")));

// Rute
app.use("/", healthRoutes);
app.use("/api/membri", membriRoutes);
const abonamenteRoutes = require("./routes/abonamente");
app.use("/api/tipuri-abonament", abonamenteRoutes);
const antrenoriRoutes = require("./routes/antrenori");
app.use("/api/antrenori", antrenoriRoutes);
const claseRoutes = require("./routes/clase");
app.use("/api/clase", claseRoutes);

// Ruta inexistentă
app.use((req, res) => {
    res.status(404).json({ success: false, message: "Ruta nu există" });
});

// Handler de erori (mereu ultimul)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});