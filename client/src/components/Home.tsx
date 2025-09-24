import { Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { logout } from '../store/authSlice';

export default function Home() {
  const user = useAppSelector(state => state.auth.currentUser);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  if (!user) {
    return <p>Bạn chưa đăng nhập. Vui lòng quay lại trang Login.</p>;
  }

  return (
    <div style={{ maxWidth: 500, margin: '100px auto' }}>
      <h2>Trang chủ</h2>
      <p>
        <b>Tên đăng nhập:</b> {user.userName}
      </p>
      <p>
        <b>Email:</b> {user.email}
      </p>
      <p>
        <b>Mật khẩu:</b> {user.password}
      </p>
      <Button type="primary" danger onClick={handleLogout}>
        Đăng xuất
      </Button>
    </div>
  );
}
