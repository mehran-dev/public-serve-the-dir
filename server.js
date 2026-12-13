import express from "express";
import path from "path";
import serveIndex from "serve-index";

const app = express();
const PORT = 8000;

const PUBLIC_DIR = path.resolve("./public");

app.use(express.static(PUBLIC_DIR));
app.use("/", serveIndex(PUBLIC_DIR, { icons: true }));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Serving files from ${PUBLIC_DIR}`);
  console.log(`Open: http://0.0.0.0:${PORT}`);
});
