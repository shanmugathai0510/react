import React from 'react';
import './App.css';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './Routes/AppRoutes';
import Navbar from './Components/Navbar';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <h1>Welcome to React</h1>
        
        <AppRoutes />
      </BrowserRouter>
    </div>
  )
}

export default App;
