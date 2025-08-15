import { useAuth } from './context/AuthContext';
import Entrance from './components/Entrance';
import Tablet from './components/Tablet';
import Tunnel from './components/Tunnel';

const App = () => {
  const { location } = useAuth();

  if (location === 'GATE') {
    return <Entrance />;
  }

  if (location === 'TABLET') {
    return <Tablet />;
  }

  return <Tunnel />;
};

export default App;
