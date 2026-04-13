import { useSelector } from 'react-redux';
import UserItem from './UserItem';

function UserList() {
  const { data } = useSelector((state) => state.user);

  return (
    <ul style={{ listStyle: 'none', paddingLeft: '0' }}>
      {data.map((item) => {
        return <UserItem key={item.id} item={item} />;
      })}
    </ul>
  );
}

export default UserList;
