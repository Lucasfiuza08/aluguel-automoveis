const express = require("express");
const cookieParser = require("cookie-parser");
const conectar = require("./config/db");
const routes = require("./routes/routes");

const app = express();
const PORTA = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());
app.use(express.static("public"));
app.use("/api", routes);

conectar()
  .then(() => {
    app.listen(PORTA, () => console.log("Servidor rodando em http://localhost:" + PORTA));
  })
  .catch((e) => {
    console.log("Erro ao conectar no MongoDB:", e.message);
  });
