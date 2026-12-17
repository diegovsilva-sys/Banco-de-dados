const mysql = require('mysql');
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Conexão com banco
const db = mysql.createConnection({
host: 'localhost',
user: 'root',
password: '', // coloque sua senha se tiver
database: 'usuarios_db'
});

db.connect(err => {
if (err) {
    console.error('Erro ao conectar:', err);
} else {
    console.log('Conectado ao MySQL');
}
});

// ================= ROTAS =================

// Listar usuários
app.get('/usuarios', (req, res) => {
  db.query('SELECT * FROM usuarios', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
});
});

// Buscar por ID
app.get('/usuarios/:id', (req, res) => {
const id = parseInt(req.params.id);

  db.query('SELECT * FROM usuarios WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
    return res.status(404).json({ erro: 'Usuário não encontrado' });
    }

    res.json(results[0]);
});
});

// Criar usuário
app.post('/usuarios', (req, res) => {
const { nome } = req.body;

if (!nome) {
    return res.status(400).json({ erro: 'Nome é obrigatório' });
}

db.query(
    'INSERT INTO usuarios (nome) VALUES (?)',
    [nome],
    (err, result) => {
    if (err) return res.status(500).json(err);

    res.status(201).json({
        id: result.insertId,
        nome
    });
    }
);
});

// Atualizar usuário
app.put('/usuarios/:id', (req, res) => {
const id = parseInt(req.params.id);
const { nome } = req.body;

if (!nome) {
    return res.status(400).json({ erro: 'Nome é obrigatório' });
}

db.query(
    'UPDATE usuarios SET nome = ? WHERE id = ?',
    [nome, id],
    (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
        return res.status(404).json({ erro: 'Usuário não encontrado' });
    }

    res.json({ id, nome });
    }
);
});

// Deletar usuário
app.delete('/usuarios/:id', (req, res) => {
const id = parseInt(req.params.id);

db.query(
    'DELETE FROM usuarios WHERE id = ?',
    [id],
    (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
        return res.status(404).json({ erro: 'Usuário não encontrado' });
    }

    res.json({ mensagem: 'Usuário deletado com sucesso' });
    }
);
});

// Iniciar servidor
app.listen(3000, () => {
console.log('Servidor rodando em http://localhost:3000   ');
});