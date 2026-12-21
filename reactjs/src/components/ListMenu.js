import React from 'react';
import { Link } from 'react-router-dom';
import { NavDropdown } from 'react-bootstrap';
import Button from 'react-bootstrap/Button'
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import axiosWithToken from '../API';
import getErrorMessage from '../utils/getErrorMessage';

const styles = {
  toggler: {
    border: 'none',
    color: '#000',
    // background: 'red'
  },
  navbar: {},
  deleteButton: {
    color: 'red',
  },
};

function ListMenu({ shoppingListId }) {
  const params = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  async function handleDeleteList() {
    if (window.confirm('Are you sure you want to delete this list? This cannot be undone.')) {
      try {
        await axiosWithToken(`/shoppinglists/${shoppingListId}`, {
          method: 'DELETE'
        })
        navigate('/', { replace: true, state: { message: 'List deleted' } })
      } catch (err) {
        navigate(location.pathname, { replace: true, state: { message: getErrorMessage(err) } });
      }
    } else {
      return;
    }
  }
  return (
    <NavDropdown
      align="end"
      id="dropdown-menu-align-end"
      variant='light'
    >
      <NavDropdown.Item>
        <Link to={`/shoppinglists/${params.id}/edit`}>Edit list name</Link>
      </NavDropdown.Item>
      <NavDropdown.Divider />
      <NavDropdown.Item>
        <Button onClick={handleDeleteList} variant="link" style={styles.deleteButton}>Delete List</Button>
      </NavDropdown.Item>
    </NavDropdown>
  );
}

export default ListMenu;
