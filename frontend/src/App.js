
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';

import Userrouter from './Routers/Userrouter';
import AdminRouter from './Routers/AdminRouter';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
         
            <Route path='/*'element={<Userrouter/>}/>
            <Route path='/admin/*'element={<AdminRouter/>}/>
        </Routes> 
      </BrowserRouter>
    </div>
  );
}

export default App;
