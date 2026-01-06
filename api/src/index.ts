import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Backend Typescript rodando diretamente!",
    ip_client: req.headers["x-real-ip"] || req.ip,
  });
});

app.get("/api", (req, res) => {
  res.json({
    message: "Backend Typescript rodando atrás do Nginx!",
    ip_client: req.headers["x-real-ip"] || req.ip,
  });
});

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
