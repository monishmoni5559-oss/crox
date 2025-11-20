import './App.css';
import Navbar from "./components/Navbar";
import { Footer } from './components/Footer';
import Home from './pages/Home';
import Men from './pages/Men';
import Women from './pages/Women';
import {BrowserRouter,Route,Routes} from "react-router-dom"
import About from './About';


function App(){


  return(
    <div className='app'>

      

      <BrowserRouter>

      <Routes>
        <Route path='/'element={<Home/>}/>
        <Route path='/style' element={<Women/>}/>
        <Route path='/men' element={<Men/>}/>
        <Route path='/About' element={<About/>}/>
 
      </Routes>
      
      </BrowserRouter>

      {/* <Navbar/>
      <Home/>
      <Women/>
      <Men/>
      <Footer/> */}
    </div>
  );
}

export default App;
