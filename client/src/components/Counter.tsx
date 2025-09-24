import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { increment, decrement, randomValue, reset } from '../store/counterSlice';

export default function Counter() {
  const dispatch = useAppDispatch();
  const count = useAppSelector(state => state.counter.value);

  return (
    <div style={{ textAlign: 'center', marginTop: 50 }}>
      <h1>Counter: {count}</h1>

      <div style={{ marginBottom: 20 }}>
        <button onClick={() => dispatch(increment())}>+</button>
        <button onClick={() => dispatch(decrement())} style={{ marginLeft: 8 }}>
          -
        </button>
        <button onClick={() => dispatch(randomValue())} style={{ marginLeft: 8 }}>
          Random
        </button>
        <button onClick={() => dispatch(reset())} style={{ marginLeft: 8 }}>
          Reset
        </button>
      </div>
    </div>
  );
}
