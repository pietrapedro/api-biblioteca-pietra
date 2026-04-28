const express = require('express');
const router = express.Router();
const fs = require('fs');

const caminho = './data/emprestimos.json';

function ler() {
    return JSON.parse(fs.readFileSync(caminho));
}

function salvar(dados) {
    fs.writeFileSync(caminho, JSON.stringify(dados, null, 2));
}

// GET
router.get('/', (req, res) => {
    res.json(ler());
});

// POST
router.post('/', (req, res) => {
    const { livroId, aluno } = req.body;

    if (!livroId || !aluno) {
        return res.status(400).json({ erro: 'Campos obrigatórios' });
    }

    const dados = ler();

    const novo = {
        id: Date.now(),
        livroId,
        aluno,
        data: new Date()
    };

    dados.push(novo);
    salvar(dados);

    res.status(201).json(novo);
});

module.exports = router;