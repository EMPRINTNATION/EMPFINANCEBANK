import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProtectedRoute({cmp}) {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    console.log(token);
    // if (!token) {
    //     navigate("/");
    // }
  return (
    <>
        {token ? cmp : navigate("/")}
    </>
  )
}
