import styled from 'styled-components';

export const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
`;

export const Title = styled.h1`
  text-align: center;
  color: #2c3e50;
  margin-bottom: 2rem;
  font-size: 1.8rem;
`;

export const FormCard = styled.div`
  background: #fff;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  margin-bottom: 2rem;
`;

export const FormGroup = styled.div`
  margin-bottom: 1rem;
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #555;
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  &:focus {
    outline: none;
    border-color: #3498db;
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
  }
`;

export const Button = styled.button`
  background: #3498db;
  color: #fff;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  font-weight: 500;
  font-size: 1rem;
  &:hover {
    background: #2980b9;
  }
`;

export const List = styled.ul`
  list-style: none;
  padding: 0;
`;

export const ListItem = styled.li`
  background: #fff;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 0.75rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ContactInfo = styled.div`
  flex: 1;
  h3 {
    margin: 0 0 0.25rem 0;
    color: #2c3e50;
    font-size: 1.1rem;
  }
  p {
    font-size: 0.9rem;
    color: #666;
    margin: 0.1rem 0;
  }
`;

export const Actions = styled.div`
  display: flex;
  gap: 0.5rem;
  button {
    padding: 0.5rem 1rem;
    font-size: 0.9rem;
    border-radius: 4px;
  }
`;

export const EditButton = styled(Button)`
  background: #f39c12;
  &:hover { background: #e67e22; }
`;

export const DeleteButton = styled(Button)`
  background: #e74c3c;
  &:hover { background: #c0392b; }
`;

export const Message = styled.div<{ type: 'success' | 'error' | 'loading' }>`
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1rem;
  background: ${props => {
    switch(props.type) {
      case 'success': return '#d4edda';
      case 'error': return '#f8d7da';
      case 'loading': return '#cce5ff';
      default: return '#fff';
    }
  }};
  color: ${props => {
    switch(props.type) {
      case 'success': return '#155724';
      case 'error': return '#721c24';
      case 'loading': return '#004085';
      default: return '#333';
    }
  }};
`;