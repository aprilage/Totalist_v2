import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom'
import { Outlet } from 'react-router-dom';
import MainHeader from './MainHeader';
import { Toast, ToastContainer } from 'react-bootstrap';

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (location.state?.message) {
      setToastMessage(location.state?.message);
      navigate(location.pathname, { replace: true, state: null })
    }
  }, [location.key, location.state, location.pathname, navigate]);

  return (
    <main>
      <MainHeader />
      <ToastContainer position="top-end" className="p-3">
        <Toast show={!!toastMessage} onClose={() => setToastMessage(null)} delay={3000} autohide>
          <Toast.Body>{toastMessage}</Toast.Body>
        </Toast>
      </ToastContainer>
      <Outlet />
    </main>
  );
};

export default Layout;