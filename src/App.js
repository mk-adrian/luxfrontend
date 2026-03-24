
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import GetProducts from './components/GetProducts';
import AddProducts from './components/AddProducts';
import Mpesa from './components/Mpesa';


function App() {
  return (

    <BrowserRouter>
    <div className="App">
      <header className="App-header" id='#top-nav'>
        Luxe Perfumes- Men's luxury designer perfumes.


      </header><br /><br />

      <nav>
        <Link to='/signup' className='btn bg-black text-white m-2'>Sign Up</Link>
        <Link to='/signin' className='btn bg-black  text-white m-2'>Sign In</Link>
        <Link to='/' className='btn bg-black  text-white m-2'>Get Products</Link>
        <Link to='/addproducts' className='btn bg-black  text-white m-2'>Add Products</Link>

      </nav>

      <Routes>

        <Route path='/signup'element={<SignUp/>}/>
        <Route path='/signin'element={<SignIn/>}/>
        <Route path='/'element={<GetProducts/>}/>
        <Route path='/addproducts'element={<AddProducts/>}/>
        <Route path='/mpesa'element={<Mpesa/>}/>
        
      </Routes>
        <div  className='row bg-darkgrey text-black text-center p-3'>
          <div  className='row'>
            <footer>

              <h1 class="text-center text-dark pb-5"    >
              More Info
              </h1>

              <div  className='col-md-4 text-dark'>
                <h4>Contact us</h4>
              </div>

              <div  className='col-md-4'>
                <a href="https://www.instagram.com/">insta</a>

                <a href="https://x.com/"> x</a>

                <p>Feel free to contact us on our handles.</p>
              
              </div>




              <b>Developed by Adrian &copy; All rights reserved</b> <hr />
              <a href="#top-nav" class="btn btn-primary">Back to Top</a>
            </footer>
          </div>

        </div>


    </div>
    </BrowserRouter>
  );
}

export default App;

