import logo from './logo.svg';
import './App.css';
import MainPage from './Component/MainPage';
import Mealinfo from './Component/Mealinfo';
import { Route,Routes } from 'react-router-dom';

function App() {
  return (
    <Routes>
      <Route path='/' element={<MainPage/>} />
      <Route path='/:id'element={<Mealinfo/>}/>
   </Routes>
  );
}

export default App;
