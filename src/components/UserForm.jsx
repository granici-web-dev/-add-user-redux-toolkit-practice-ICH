import { FormGroup, TextField, Button, Box } from '@mui/material';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addUser, editUser } from '../redux/slices/userSlice';

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

function UserForm() {
  const dispatch = useDispatch();
  const editingUser = useSelector((state) => state.user.editingUser);

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState(false);

  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setAge(editingUser.age);
      setEmail(editingUser.email);
    }
  }, [editingUser]);

  const handleSubmit = () => {
    if (!name.trim() || !age || !email.trim()) return;

    if (!isValidEmail(email)) {
      setEmailError(true);
      return;
    }
    setEmailError(false);

    if (editingUser) {
      dispatch(editUser({ id: editingUser.id, name, age, email }));
    } else {
      dispatch(addUser({ id: Date.now(), name, age, email }));
    }

    setName('');
    setAge('');
    setEmail('');
  };

  return (
    <FormGroup>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <TextField
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          fullWidth
        />
        <TextField
          label="Age"
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          fullWidth
        />
        <TextField
          label="Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setEmailError(false);
          }}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          error={emailError}
          helperText={emailError ? 'Некорректный email' : ''}
          fullWidth
        />
        <Button variant="contained" onClick={handleSubmit} size="large" sx={{ height: '56px' }}>
          {editingUser ? 'Save' : 'Add'}
        </Button>
      </Box>
    </FormGroup>
  );
}

export default UserForm;
