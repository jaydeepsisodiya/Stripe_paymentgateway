import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Header from './components/Header';
import Home from './components/Home';
import CartDetails from './components/CartDetails';
import { Route,Routes } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import Sucess from './components/Sucess';
import Cancel from './components/Cancel';
function App() {
  

  return (
 <div>
<Header/>
<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/cart' element={<CartDetails/>} />
  <Route path='/sucess' element={<Sucess/>}/>
  <Route path='/cancel' element={<Cancel/>}/>

</Routes>
 <Toaster />
 </div>
  )
}

export default App
