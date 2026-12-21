import React, { useRef, useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import { BsArrowRight } from 'react-icons/bs';
import axios from 'axios';
import useAuthSuccess from '../hooks/useAuthSuccess';
import getErrorMessage from '../utils/getErrorMessage';
import ErrorMessage from '../components/ErrorMessage';


const styles = {
  container: {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
  },
  submitButton: {
    float: 'right',
    margin: '3rem 0',
  },
  pageTitle: {
    fontWeight: '800',
    fontSize: '3.5rem',
    textAlign: 'left',
    marginBottom: '3rem',
  },
  wrapper: {
    width: '90%',
    marginBottom: '1rem',
  },
  loginHelp: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'start',
  },
  link: {
    fontWeight: '600',
    width: 'fit-content',
    textDecoration: 'none',
    color: 'black',
    padding: '1rem',
  },
  buttonLink: {
    textDecoration: 'none',
    color: 'white',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    flexGrow: '1',
    paddingBottom: '1rem',
  },
  input: {
    fontSize: '1.2rem',
    padding: '.5rem',
    width: '100%',
  },
};

function SignIn() {
  const userRef = useRef();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const onAuthSuccess = useAuthSuccess();

  useEffect(() => {
    userRef.current.focus();
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        '/auth/login',
        { email, password },
      );
      onAuthSuccess(response, "Welcome back!");

    } catch (err) {
      setErrorMsg(getErrorMessage(err));
    }
  };

  return (
    <>
      {errorMsg && <ErrorMessage message={errorMsg} />}
      <div style={styles.container}>
        <div style={styles.wrapper}>
          <h1 style={styles.pageTitle}>Sign In</h1>
          <form onSubmit={handleSubmit}>
            <div style={styles.form}>
              <label
                htmlFor="emailInput"
                label="Email address"
                className="mb-3"
              >
                <input
                  style={styles.input}
                  type="email"
                  id="emailInput"
                  ref={userRef}
                  placeholder="name@example.com"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  required
                />
              </label>
              <label
                htmlFor="passwordInput"
                label="Password"
                className="mb-3"
              >
                <input
                  style={styles.input}
                  type="password"
                  id="passwordInput"
                  placeholder="Password"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  required
                />
              </label>
            </div>

            <Button style={styles.submitButton} variant="dark" type="submit">
              <BsArrowRight size={30} />
            </Button>
          </form>
        </div>
      </div>
    </>
  );
}

export default SignIn;
