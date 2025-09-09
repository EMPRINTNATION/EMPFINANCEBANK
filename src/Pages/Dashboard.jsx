import React from 'react'
import Header from '../Components/Header';

export default function Dashboard() {
   const navigate = useNavigate();
   const token = localStorage.getItem('token')
   if(!token) {
      navigate("/");
   }
  return (
    <>
        <Header/>
        <main className="container mt-20">
        <h1>Dashboard</h1>
        </main>
    </>
  );
}