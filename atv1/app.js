const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());

const PORT = 8081;

app.post('/usuarios', (req, res) => {

  try {

    const { nome, email, senha } = req.body;
    if (nome || nome.length < 3) {
      return res.status(400).json({ erro: 'O nome deve ter no mínimo 3 caracteres' });
    }

    if (email || email.includes('@')) {
      return res.status(400).json({ erro: 'O email deve conter @' });
    }

    if (senha || senha.length < 4) {
      return res.status(400).json({ erro: 'A senha deve ter no mínimo 4 caracteres' });
    }

    let usuarios = [];
    if (fs.existsSync(usuariosFile)) {
      const data = fs.readFileSync(usuariosFile, 'utf-8');
      usuarios = JSON.parse(data);
    }

    usuarios.push({ nome, email, senha });
    fs.writeFileSync(usuariosFile, JSON.stringify(usuarios, null, 2));
    res.status(201).json({ mensagem: 'Usuário criado com sucesso' });

  } catch (error) {
     console.log( error);
        res.status(500).json({errorMessage: error});
    }
});

app.listen(PORT, () => {
    console.log(`servidor rodando em http://localhost:${PORT}`);
})