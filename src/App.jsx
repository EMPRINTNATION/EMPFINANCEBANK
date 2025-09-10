// import './App.css'
import Header from './Components/Header';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from './Pages/Home';
import Register from './Pages/Register';
import Login from './Pages/Login';
import Dashboard from './Pages/Dashboard';
import ProtectedRoute from './Components/ProtectedRoute';


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          {/* <Route path="/dashboard" element={<ProtectedRoute cmp={<Dashboard />}/>} /> */}
        </Routes>
      </BrowserRouter>
        {/* <Header/> */}
    </>
  );
}

export default App;
