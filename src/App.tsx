import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Stats from './pages/Stats';
import Profile from './pages/Profile';
import AddHobby from './pages/AddHobby';
import HobbyDetail from './pages/HobbyDetail';

// 获取基础路径，处理生产环境的子路径
// 在生成应用时，这个值会被替换为实际的仓库名
const basename = import.meta.env.PROD ? '/paraflow-ed88ae54' : '';

function App() {
  return (
    <Router basename={basename}>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/add-hobby" element={<AddHobby />} />
          <Route path="/hobby/:id" element={<HobbyDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;