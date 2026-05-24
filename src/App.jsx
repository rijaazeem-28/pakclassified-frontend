import './App.css';
import Layout from './layout/layout';
import Home from './pages/home';
import { Route, Routes } from 'react-router-dom';
import CategoryDetails from './components/adcard';
import AdvertisementDetails from './components/details';
import About from './pages/about';
import User from './user/user';
import Contact from './pages/contact';
import VerifyOtp from './user/otp';

export default function App() {
  return (
    <div className="App">
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Home />} />
          <Route path='/category/:id' element={<CategoryDetails />} />
          <Route path='/advertisement/:id' element={<AdvertisementDetails />} />
          <Route path='/otp' element={<VerifyOtp />} />
          <Route path='/about' element={<About />} />
          <Route path='/profile' element={<User />} />
          <Route path='/contact' element={<Contact/>} />

        </Route>
      </Routes>

    </div>
  );

}