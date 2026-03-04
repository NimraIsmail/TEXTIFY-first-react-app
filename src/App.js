import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Aboutus from './components/Aboutus';
import Textform from './components/Textform';
import Alert from './components/Alert';
import {
  BrowserRouter as Router,
  Route,
  Routes
} from "react-router-dom";


function App() {
  const [mode, setMode] = useState("light");
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) =>{
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  }

    const removeBodyClasses = () =>{
      document.body.classList.remove('bg-light');
      document.body.classList.remove('bg-dark');
      document.body.classList.remove('bg-primary');
      document.body.classList.remove('bg-danger');
      document.body.classList.remove('bg-success');
      document.body.classList.remove('bg-warning');
    }
  const toggleMode = (cls) =>{
    removeBodyClasses();
    document.body.classList.add('bg-'+cls);
    showAlert(cls+" mode has been activated", "success");
    if(mode === "light"){
      setMode("dark");
      document.body.style.backgroundColor ="#636268";
      showAlert("Dark mode has been activated", "success");
      }
      else{
        setMode('light');
        document.body.style.backgroundColor ="white";
        showAlert("Light mode has been activated", "success");
      }
  }
  return (
    <>
    <Router>
      <Navbar title= "TEXTIFY" mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert}/>
        <div className="container my-2"> 
            <Routes>
              <Route path="/" element={<Textform  heading="Try TEXTIFY - word counter | character counter | lowercase to uppercase | uppercase to lowercase | remove extra spaces" mode={mode} showAlert={showAlert}/>}>  
              </Route>
              <Route path="/Aboutus" element={<Aboutus mode={mode}/>} >
              </Route>
            </Routes>
        </div>
    </Router>
    </>
  );
}

export default App;
