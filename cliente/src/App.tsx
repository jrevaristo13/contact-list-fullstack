import React, { useState } from 'react';
import { GlobalStyle } from './styles/global';
import { Container, Title } from './components/styles';
import { FormContact } from './components/FormContact';
import { ContactList } from './components/ContactList';
import { Contact } from './store/slices/contactsSlice';

function App() {
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleEdit = (contact: Contact) => {
    setEditingId(contact.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEditCancel = () => {
    setEditingId(null);
  };

  return (
    <>
      <GlobalStyle />
      <Container>
        <Title>📋 Lista de Contatos</Title>
        <FormContact editingId={editingId} onEditCancel={handleEditCancel} />
        <ContactList onEdit={handleEdit} />
      </Container>
    </>
  );
}

export default App;