import { useState } from 'react';
import './App.css';
import Navbar from './components/navbar';
import TextForm from './components/textform';
import Alertt from './components/Alertt';


function App() {
  const [Mode, setMode] = useState('light');
  const [alert, setAlert ]= useState(null);
  
  const toggleMode = () => {
    setMode(Mode === 'dark' ? 'light' : 'dark');
    document.body.style.backgroundColor = Mode === 'dark' ? 'white' : '#042743';
    showAlert(`${Mode === 'dark' ? 'Light' : 'Dark'} mode has been enabled`, 'success');
  };
  
  const showAlert = (message,type) => {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };
  
  return (
    <>
    <Navbar mode={Mode} toggleMode={toggleMode}  />
    <Alertt alert={alert} />
    <TextForm mode={Mode} showAlert={showAlert} />  
    </>
  );
}
export default App;
