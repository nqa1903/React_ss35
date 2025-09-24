import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { toggleMenu } from '../store/menuSlice';

import { DashboardOutlined, UserOutlined, DollarOutlined, BarChartOutlined, FileTextOutlined, LeftOutlined, RightOutlined } from '@ant-design/icons';

export default function SidebarMenu() {
  const dispatch = useAppDispatch();
  const collapsed = useAppSelector(state => state.menu.collapsed);

  const menuItems = [
    { key: 'dashboard', icon: <DashboardOutlined />, label: 'Bảng điều khiển' },
    { key: 'account', icon: <UserOutlined />, label: 'Tài khoản' },
    { key: 'asset', icon: <DollarOutlined />, label: 'Tài sản' },
    { key: 'stats', icon: <BarChartOutlined />, label: 'Thống kê' },
    { key: 'docs', icon: <FileTextOutlined />, label: 'Tài liệu' }
  ];

  return (
    <div
      style={{
        width: collapsed ? '60px' : '200px',
        background: '#001529',
        color: '#fff',
        height: '100vh',
        transition: 'width 0.3s',
        paddingTop: '20px'
      }}
    >
      {menuItems.map(item => (
        <div
          key={item.key}
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '10px',
            cursor: 'pointer'
          }}
        >
          {item.icon}
          {!collapsed && <span style={{ marginLeft: '10px' }}>{item.label}</span>}
        </div>
      ))}

      <div
        onClick={() => dispatch(toggleMenu())}
        style={{
          marginTop: '20px',
          padding: '10px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'flex-start'
        }}
      >
        {collapsed ? <RightOutlined /> : <LeftOutlined />}
        {!collapsed && <span style={{ marginLeft: '10px' }}>Thu gọn</span>}
      </div>
    </div>
  );
}
