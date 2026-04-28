const express = require('express');
const router = express.Router();
const fs = require('fs');

const caminho = './data/livros.json';

// Ler dados
function lerDados() {
    return JSON.parse(fs.readFileSync(caminho));
}

// Salvar dados
function salvarDados(dados) {
    fs.writeFileSync(caminho, JSON.stringify(dados, null, 2));
}

// GET - listar todos
router.get('/', (req, res) => {
    const livros = lerDados();
    res.json(livros);
});

// GET - buscar por ID
router.get('/:id', (req, res) => {
    const livros = lerDados();
    const livro = livros.find(l => l.id == req.params.id);

    if (!livro) {
        return res.status(404).json({ erro: 'Livro não encontrado' });
    }

    res.json(livro);
});

// POST - criar livro
router.post('/', (req, res) => {
    const { titulo, autor } = req.body;

    if (!titulo || !autor) {
        return res.status(400).json({ erro: 'Título e autor são obrigatórios' });
    }

    const livros = lerDados();

    const novoLivro = {
        id: Date.now(),
        titulo,
        autor
    };

    livros.push(novoLivro);
    salvarDados(livros);

    res.status(201).json(novoLivro);
});

// PUT - atualizar livro
router.put('/:id', (req, res) => {
    const livros = lerDados();
    const index = livros.findIndex(l => l.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ erro: 'Livro não encontrado' });
    }

    livros[index] = {
        ...livros[index],
        ...req.body
    };

    salvarDados(livros);

    res.json(livros[index]);
});

// DELETE - remover livro
router.delete('/:id', (req, res) => {
    const livros = lerDados();
    const index = livros.findIndex(l => l.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ erro: 'Livro não encontrado' });
    }

    const removido = livros.splice(index, 1);

    salvarDados(livros);

    res.json({
        mensagem: 'Livro removido com sucesso',
        livro: removido
    });
});

module.exports = router;