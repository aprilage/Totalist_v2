import React, { useState } from 'react';
import Container from 'react-bootstrap/esm/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/esm/Button';
import { Link, useNavigate } from 'react-router-dom';
import axiosWithToken from '../API';
import useAuth from '../hooks/useAuth';
import getErrorMessage from '../utils/getErrorMessage';
import ErrorMessage from './ErrorMessage';

const styles = {
  header: {
    marginBottom: '1.5rem',
  },
  button: {
    float: 'right',
    textDecoration: 'none',
  },
  title: {
    display: 'inline-block',
  },
};

function EditProfile() {
  const {
    auth: { user },
    setAuth
  } = useAuth();
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  async function handleFormSubmit(e) {
    e.preventDefault();

    let formValues = new FormData(e.target);
    const changes = {
      firstName: formValues.get('firstName'),
      lastName: formValues.get('lastName'),
      email: formValues.get('email'),
    }
    try {
      await axiosWithToken(`/users/${user.id}`, {
        method: 'PUT',
        data: changes
      });
      const updatedUser = { ...user, ...changes };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setAuth((prev) => ({ ...prev, user: updatedUser }));
      navigate(`/profile`, { replace: true, state: { message: "Profile updated." } });
    } catch (err) {
      setErrorMsg(getErrorMessage(err));
    }
  }

  return (
    <>
      {errorMsg && <ErrorMessage message={errorMsg} />}
      <Container>
        <header style={styles.header}>
          <h2 style={styles.title}>Edit Profile</h2>
        </header>
        <Form onSubmit={handleFormSubmit}>
          <Button style={styles.button} type="submit" variant="link">
            Done
          </Button>
          <Form.Group className="mb-3" controlId="firstName">
            <Form.Label>First Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="enter first name"
              defaultValue={user.firstName}
              name="firstName"
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="lastName">
            <Form.Label>Last Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="enter last name"
              defaultValue={user.lastName}
              name="lastName"
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="emailAddress">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="name@example.com"
              defaultValue={user.email}
              name="email"
            />
          </Form.Group>
        </Form>
        <Link to="/login">Sign Out</Link>
      </Container>
    </>
  );
}

export default EditProfile;
