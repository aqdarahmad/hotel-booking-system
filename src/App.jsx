
import Navbar from "./components/navbar/navbar";
import Login from "./components/Login/Login";
import {Routes , Route} from 'react-router-dom';
import Register from "./components/Login/Register";

export default function App() {
  return (
    
  <>
  <Navbar/>
  <Routes>
    <Route path='/login' element = {<Login/>}/><Route path='/signup' element = {<Register/>}/>
  </Routes>
  </>

  );
}
