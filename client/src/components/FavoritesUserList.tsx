import { HeartOutlined, HeartFilled } from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { toggleFavorite } from '../store/favoritesSlice';

export default function FavoritesUserList() {
  const users = useAppSelector(state => state.favorites.users);
  const dispatch = useAppDispatch();

  return (
    <div style={{ width: 300, border: '1px solid #ddd', padding: 12 }}>
      <h3>List Favorites User</h3>
      {users.map(user => (
        <div key={user.id} style={{ borderBottom: '1px solid #eee', padding: 8 }}>
          <p>UserName: {user.name}</p>
          <p>Favorites: {user.favorite ? <HeartFilled style={{ color: 'red', cursor: 'pointer' }} onClick={() => dispatch(toggleFavorite(user.id))} /> : <HeartOutlined style={{ cursor: 'pointer' }} onClick={() => dispatch(toggleFavorite(user.id))} />}</p>
        </div>
      ))}
    </div>
  );
}
