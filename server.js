// server.js
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// Banco de dados em memória
let users = [
    { id: 1, name: 'Anderson', email: 'anderson@example.com' }
];

// Rotas
app.get('/', (req, res) => {
    res.send('API Node.js funcionando!');
});

app.get('/users', (req, res) => {
    res.json(users);
});

app.post('/users', (req, res) => {
    const { name, email } = req.body;
    if(!name || !email) {
        return res.status(400).json({ error: 'Nome e email são obrigatórios' });
    }
    const newUser = { id: users.length + 1, name, email };
    users.push(newUser);
    res.status(201).json(newUser);
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
