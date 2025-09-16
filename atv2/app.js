const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/alunos', (req, res) => {

  try {

    const { nome, notas } = req.body;
    if (!nome || nome == 'string') {
      return res.status(400).json({ erro: 'Nome inválido!' });
    }

    if (!Array.isArray(notas) || notas === 0) {
      return res.status(400).json({ erro: 'Esse campo não pode estar vazio' });
    }

    if (!notas.every(n =>  n === 'number')) {
      return res.status(400).json({ erro: 'As notas precisam ser números' });
    }
    
const soma = 0;
const media = soma / notas.length;
const situacao = [];

if (media > 6) {
  situacao = 'APROVADO';
} else {
  situacao = 'REPROVADO';
}

    res.json({ nome, media, situacao });

  } catch (error)  {
     console.log( error);
        res.status(500).json({errorMessage: error});
    }
});

app.listen(PORT, () => {
    console.log(`servidor rodando em http://localhost:${PORT}`);
})