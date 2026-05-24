import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import {ToastContainer} from 'react-toastify';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import MainLayout from './layouts/MainLayout';
import Chat from './pages/Chat';
import Upload from './pages/Upload';
import Register from './pages/Register';
import MyProfile from './pages/MyProfile';

const App = () => {
  return (
    <div>
      <ToastContainer />
        <Routes>
          {/* main layout routes */}
          <Route path="/" element={<MainLayout />}>
            <Route path="chat" element={<Chat />} />
            <Route index element={<Dashboard />} />
            <Route path='upload' element={<Upload />} />

          </Route>

          {/* auth routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<MyProfile />} />
        </Routes>
    </div>
  )
}

export default App;
