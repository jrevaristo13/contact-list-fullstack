import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  addContact, 
  editContact, 
  RootState, 
  Contact 
} from '../store/slices/contactsSlice';
import { 
  FormCard, 
  FormGroup, 
  Input, 
  Button, 
  Message 
} from './styles';

interface FormContactProps {
  editingId: number | null;
  onEditCancel: () => void;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
}

const initialForm: FormData = { name: '', email: '', phone: '' };

export const FormContact: React.FC<FormContactProps> = ({ 
  editingId, 
  onEditCancel 
}) => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state: RootState) => state.contacts);
  
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    if (editingId) {
      const contact = items.find((c: Contact) => c.id === editingId);
      if (contact) {
        setFormData({
          name: contact.name,
          email: contact.email,
          phone: contact.phone
        });
      }
    } else {
      setFormData(initialForm);
    }
  }, [editingId, items]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone) {
      setMessage({ text: 'Preencha todos os campos!', type: 'error' });
      return;
    }

    try {
      if (editingId) {
        await dispatch(editContact({ id: editingId,  formData })).unwrap();
        setMessage({ text: 'Contato atualizado com sucesso!', type: 'success' });
      } else {
        await dispatch(addContact(formData)).unwrap();
        setMessage({ text: 'Contato adicionado com sucesso!', type: 'success' });
      }
      
      setFormData(initialForm);
      onEditCancel();
      setTimeout(() => setMessage(null), 3000);
      
    } catch (err: any) {
      setMessage({ text: err.message || 'Erro ao salvar contato', type: 'error' });
    }
  };

  return (
    <FormCard>
      <h2>{editingId ? '✏️ Editar Contato' : '➕ Novo Contato'}</h2>
      
      {message && <Message type={message.type}>{message.text}</Message>}
      {status === 'loading' && items.length === 0 && (
        <Message type="loading">Carregando...</Message>
      )}
      {error && <Message type="error">{error}</Message>}
      
      <form onSubmit={handleSubmit}>
        <FormGroup>
          <label htmlFor="name">Nome Completo *</label>
          <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Ex: João Silva" required />
        </FormGroup>
        
        <FormGroup>
          <label htmlFor="email">E-mail *</label>
          <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Ex: joao@email.com" required />
        </FormGroup>
        
        <FormGroup>
          <label htmlFor="phone">Telefone *</label>
          <Input id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="Ex: (11) 99999-9999" required />
        </FormGroup>
        
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <Button type="submit">{editingId ? '💾 Atualizar' : '✅ Adicionar'}</Button>
          {editingId && (
            <Button type="button" onClick={onEditCancel} style={{ background: '#95a5a6' }}>❌ Cancelar</Button>
          )}
        </div>
      </form>
    </FormCard>
  );
};