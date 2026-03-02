const express = require('express');
const cors = require('cors');

// Inicializa o app corretamente
const app = express();
const PORT = 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// "Banco de dados" em memória
let contacts = [
  { id: 1, name: 'João Silva', email: 'joao@email.com', phone: '11999999999' }
];

// Rota 1: Listar todos os contatos (GET)
app.get('/contacts', (req, res) => {
  res.json(contacts);
});

// Rota 2: Adicionar contato (POST)
app.post('/contacts', (req, res) => {
  const { name, email, phone } = req.body;
  
  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'Dados incompletos' });
  }

  const newContact = {
    id: Date.now(),
    name,
    email,
    phone
  };

  contacts.push(newContact);
  res.status(201).json(newContact);
});

// Rota 3: Editar contato (PUT)
app.put('/contacts/:id', (req, res) => {
  const { id } = req.params;
  const { name, email, phone } = req.body;

  const index = contacts.findIndex(c => c.id == id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Contato não encontrado' });
  }

  contacts[index] = { id: Number(id), name, email, phone };
  res.json(contacts[index]);
});

// Rota 4: Remover contato (DELETE)
app.delete('/contacts/:id', (req, res) => {
  const { id } = req.params;
  contacts = contacts.filter(c => c.id != id);
  res.status(204).send();
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});