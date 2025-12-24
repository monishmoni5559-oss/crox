import './App.css';
import Navbar from "./components/Navbar";
import { Footer } from './components/Footer';
import Home from './pages/Home';
import Men from './pages/Men';
import Women from './pages/Women';
import { BrowserRouter, Route, Routes } from "react-router-dom"
import About from './About';
import Cartpage from './pages/Cartpage';
import Upload from './pages/Upload';
import Get from './pages/Get';
import Edit from './pages/Edit';
import Form from './pages/From';
import Singlecrud from './pages/Singlecrud';
import Register from './pages/Register';
import Login from './pages/Login';
import ProtectedRoute from './pages/ProtectedRoute';
function App() {
  return (
    <div className='app'>
      <BrowserRouter>

        <Navbar />   {/* Always visible */}

        <Routes>
          <Route path='/' element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } />
          <Route path='/style' element={
            <ProtectedRoute>
              <Women />
            </ProtectedRoute>
          } />
          <Route path='/men' element={
            <ProtectedRoute>
              <Men />
            </ProtectedRoute>
          } />
          <Route path='/cart' element={
            <ProtectedRoute>
              <Cartpage />
            </ProtectedRoute>
          } />
          <Route path='/upload' element={<Upload />} />
          <Route path='/get' element={<Get />} />
          <Route path='/About' element={<About />} />
          <Route path='/edit/:id' element={<Edit />} />
          <Route path='/form/' element={<Form />} />
          <Route path='/singlecrud/' element={<Singlecrud />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
        </Routes>

        <Footer />   {/* Always visible */}

      </BrowserRouter>
    </div>
  );
}

export default App;
