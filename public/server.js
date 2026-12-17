const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Conexão com o banco de dados
const db = mysql.createConnection({
host: 'localhost',
user: 'root',
password: '', // Coloque sua senha, se houver
database: 'usuarios_db'
});

// Testar conexão
db.connect((err) => {
if (err) {
    console.error('Erro ao conectar ao MySQL:', err.message);
    return;
}

console.log('Conectado ao MySQL!');
});

// ===================== ROTAS =====================

// Listar todos os usuários
app.get('/usuarios', (req, res) => {
  db.query('SELECT * FROM usuarios', (err, results) => {
    if (err) {
    return res.status(500).json({ erro: err.message });
    }

    res.json(results);
});
});

// Buscar usuário por ID
app.get('/usuarios/:id', (req, res) => {
const id = req.params.id;

db.query(
    'SELECT * FROM usuarios WHERE id = ?',
    [id],
    (err, results) => {
    if (err) {
        return res.status(500).json({ erro: err.message });
    }

    if (results.length === 0) {
        return res.status(404).json({
    erro: 'Usuário não encontrado'
        });
    }

    res.json(results[0]);
    }
);
});

// Criar usuário
app.post('/usuarios', (req, res) => {
const { nome } = req.body;

if (!nome) {
    return res.status(400).json({
    erro: 'Nome é obrigatório'
    });
}

db.query(
    'INSERT INTO usuarios (nome) VALUES (?)',
    [nome],
    (err, result) => {
    if (err) {
        return res.status(500).json({ erro: err.message });
    }

    res.status(201).json({
        id: result.insertId,
        nome
    });
    }
);
});

// Atualizar usuário
app.put('/usuarios/:id', (req, res) => {
const id = req.params.id;
const { nome } = req.body;

if (!nome) {
    return res.status(400).json({
    erro: 'Nome é obrigatório'
    });
}

db.query(
    'UPDATE usuarios SET nome = ? WHERE id = ?',
    [nome, id],
    (err, result) => {
    if (err) {
        return res.status(500).json({ erro: err.message });
    }

    if (result.affectedRows === 0) {
        return res.status(404).json({
        erro: 'Usuário não encontrado'
        });
    }

    res.json({
        id,
        nome
    });
    }
);
});

// Deletar usuário
app.delete('/usuarios/:id', (req, res) => {
const id = req.params.id;

db.query(
    'DELETE FROM usuarios WHERE id = ?',
    [id],
    (err, result) => {
    if (err) {
        return res.status(500).json({ erro: err.message });
    }

    if (result.affectedRows === 0) {
        return res.status(404).json({
        erro: 'Usuário não encontrado'
        });
    }

    res.json({
        mensagem: 'Usuário deletado com sucesso'
    });
    }
);
});

// Iniciar servidor
const PORT = 3000;

app.listen(PORT, () => {
console.log(`Servidor rodando em http://localhost:${PORT}`);
});