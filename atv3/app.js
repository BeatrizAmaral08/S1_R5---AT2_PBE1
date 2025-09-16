const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/soma', (req, res) => {

  try {
    const numeros = req.body.numeros;

    if (!Array.isArray(numeros)) {
      return res.status(400).json({ erro: 'Insira algum numero' });
    }

    if (numeros(n => n !== 'numero')) {
      return res.status(400).json({ erro: 'Os valores inseridos precisam ser números' });
    }

    const soma = 0;



  } catch (error) {
     console.log( error);
        res.status(500).json({errorMessage: error});
    }
});

app.listen(PORT, () => {
    console.log(`servidor rodando em http://localhost:${PORT}`);
})