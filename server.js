const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.get('/hello', (req, res) => {
  res.json({
    message: "API REST com Node.js funcionando!"
  });
});

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});