import { useNavigate } from 'react-router-dom';
import useAuth from './useAuth';

const useAuthSuccess = () => {
    const navigate = useNavigate();
    const { setAuth } = useAuth();

    return (response, message) => {
        const token = response?.data?.token;
        const user = response?.data?.user
        localStorage.setItem('storedToken', token);
        localStorage.setItem('user', JSON.stringify(user));
        setAuth({ token, user })
        navigate('/', { replace: false, state: { message } });
    }
}

export default useAuthSuccess;