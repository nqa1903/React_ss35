import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { toggleTheme } from '../store/themeSlice';

export default function ThemeToggle() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector(state => state.theme.mode);

  const styles = {
    backgroundColor: mode === 'light' ? '#fff' : '#222',
    color: mode === 'light' ? '#000' : '#fff',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column' as const
  };

  return (
    <div style={styles}>
      <h1>{mode === 'light' ? '🌞 Light Mode' : '🌙 Dark Mode'}</h1>
      <button onClick={() => dispatch(toggleTheme())}>Chuyển sang {mode === 'light' ? 'Dark' : 'Light'}</button>
    </div>
  );
}
