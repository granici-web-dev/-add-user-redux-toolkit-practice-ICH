import './App.css';
import { Typography } from '@mui/material';
import UserList from './components/UserList';
import UserForm from './components/UserForm';

function App() {
  return (
    <div style={{maxWidth: '800px', margin: '40px auto', width: '100%'}}>
      <Typography variant="h3" sx={{ fontWeight: '700' }}>
        User List
      </Typography>
      <UserList />
      <Typography variant="h3" sx={{ fontWeight: '700', marginBottom: '16px' }}>
        Add User
      </Typography>
      <UserForm />
    </div>
  );
}

export default App;
