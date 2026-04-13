import { useDispatch } from 'react-redux';
import { deleteUser, setEditingUser } from '../redux/slices/userSlice';
import { Button } from '@mui/material';

function UserItem({ item }) {
  const dispatch = useDispatch();

  return (
    <li style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0'}}>
      {item.name}, {item.email}
      <div style={{display: 'flex', gap: '8px'}}>
        <Button variant="contained" color="primary" onClick={() => dispatch(setEditingUser(item))}>
          Edit
        </Button>
        <Button variant="contained" color="error" onClick={() => dispatch(deleteUser(item.id))}>
          Delete
        </Button>
      </div>
    </li>
  );
}

export default UserItem;
