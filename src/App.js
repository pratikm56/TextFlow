import { useState } from 'react';
import './App.css';
import Navbar from './components/navbar';
import TextForm from './components/textform';

function App() {
  const [Mode, setMode] = useState('light');
  const toggleMode = () => {
    setMode(Mode === 'dark' ? 'light' : 'dark');
    document.body.style.backgroundColor = Mode === 'dark' ? 'white' : '#042743';
    
  };
  return (
    <>
    <Navbar mode={Mode} toggleMode={toggleMode}  />
    <TextForm mode={Mode}  />  
    </>
  );
}

export default App;
