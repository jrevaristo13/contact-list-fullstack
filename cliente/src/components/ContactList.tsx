import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeContact, fetchContacts, RootState, Contact } from '../store/slices/contactsSlice';
import { List, ListItem, ContactInfo, Actions, EditButton, DeleteButton, Message } from './styles';
interface ContactListProps {
  onEdit: (contact: Contact) => void;
}

export const ContactList: React.FC<ContactListProps> = ({ onEdit }) => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state: RootState) => state.contacts);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  const handleRemove = async (id: number) => {
    if (window.confirm('Tem certeza que deseja remover este contato?')) {
      try {
        await dispatch(removeContact(id)).unwrap();
      } catch (err: any) {
        alert('Erro ao remover: ' + err.message);
      }
    }
  };

  if (status === 'loading' && items.length === 0) {
    return <Message type="loading">🔄 Carregando contatos...</Message>;
  }

  if (error) {
    return <Message type="error">❌ Erro: {error}</Message>;
  }

  if (items.length === 0) {
    return <Message type="loading">📭 Nenhum contato cadastrado ainda.</Message>;
  }

  return (
    <List>
      {items.map((contact: Contact) => (
        <ListItem key={contact.id}>
          <ContactInfo>
            <h3>👤 {contact.name}</h3>
            <p>📧 {contact.email}</p>
            <p>📱 {contact.phone}</p>
          </ContactInfo>
          <Actions>
            <EditButton onClick={() => onEdit(contact)}>✏️ Editar</EditButton>
            <DeleteButton onClick={() => handleRemove(contact.id)}>🗑️ Remover</DeleteButton>
          </Actions>
        </ListItem>
      ))}
    </List>
  );
};