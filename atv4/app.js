const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/soma', (req, res) => {

  try {
    const numeros = req.body.numeros;

    if (!Array.isArray(numeros)) {
      return res.status(400).json({ erro: 'Insira um array no campo "numeros"' });
    }

    const numerosValidos = numeros.filter(n => n === 'numero');

   let soma = 0;

    res.json({ soma, ignorados: numeros.length - numerosValidos.length });
  } catch (error) {
    res.status(500).json({ erro: 'Erro interno do servidor' });
  }
});

app.listen(PORT, () => {
    console.log(`servidor rodando em http://localhost:${PORT}`);
})