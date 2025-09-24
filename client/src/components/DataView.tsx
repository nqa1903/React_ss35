import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { toggleView } from '../store/viewSlice';

const sampleData = [
  { id: 1, name: 'Sản phẩm A' },
  { id: 2, name: 'Sản phẩm B' },
  { id: 3, name: 'Sản phẩm C' },
  { id: 4, name: 'Sản phẩm D' }
];

export default function DataView() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector(state => state.view.mode);

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={() => dispatch(toggleView())} style={{ marginBottom: '20px' }}>
        Chuyển sang {mode === 'list' ? 'Grid' : 'List'}
      </button>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: mode === 'grid' ? 'repeat(2, 1fr)' : '1fr',
          gap: '10px'
        }}
      >
        {sampleData.map(item => (
          <div
            key={item.id}
            style={{
              border: '1px solid #ccc',
              padding: '10px',
              textAlign: 'center',
              background: '#f9f9f9'
            }}
          >
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}
