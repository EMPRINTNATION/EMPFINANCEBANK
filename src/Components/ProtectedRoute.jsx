import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProtectedRoute({cmp}) {
    // const navigate = useNavigate();
    // useEffect(() => {
    //     const token = localStorage.getItem('token')
    //     if(!token) {
    //       navigate("/");
    //     }
    // }, [navigate]);    
  return (
    <>
        {cmp}
    </>
  )
}
