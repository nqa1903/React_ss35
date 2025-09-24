import { Select } from 'antd';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { setLanguage } from '../store/languageSlice';

const { Option } = Select;

export default function LanguageSwitcher() {
  const dispatch = useAppDispatch();
  const lang = useAppSelector(state => state.language.current);

  const handleChange = (value: string) => {
    dispatch(setLanguage(value as 'vi' | 'en'));
  };

  return (
    <div style={{ padding: '20px' }}>
      <Select value={lang} style={{ width: 160 }} onChange={handleChange}>
        <Option value="vi">Vietnamese</Option>
        <Option value="en">English</Option>
      </Select>

      <h2 style={{ marginTop: '20px' }}>{lang === 'vi' ? 'Học viện Rikkei' : 'Rikkei Academy'}</h2>
    </div>
  );
}
