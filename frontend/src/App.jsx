import { Routes, Route } from 'react-router-dom';
import SpendyStatistics from './pages/SpendyStatistics';

function App() {
  return (
      <Routes>
        <Route path="/" element={<SpendyStatistics />} />
      </Routes>
  );
}

export default App;
