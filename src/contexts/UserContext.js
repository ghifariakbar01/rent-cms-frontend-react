import { createContext, useContext, useState } from "react";

const UserContext = createContext();

export default function UserProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Function to get CSRF token from cookies
    const getCSRFToken = () => {
        const name = 'XSRF-TOKEN'; // or 'csrf_token' depending on your Laravel config
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop().split(';').shift();
        return null;
    };


    // Function to login API calls
    const login = async (email, password) => {
        setLoading(true);
        setError(null);

        try {
            // First, get a fresh CSRF token (if needed)
            await fetch('http://127.0.0.1:8000/sanctum/csrf-cookie', {
                credentials: 'include'
            });

            // Small delay to ensure cookie is set (sometimes needed)
            await new Promise(resolve => setTimeout(resolve, 100));

            const response = await fetch('http://127.0.0.1:8000/api/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': getCSRFToken(),
                        'X-Requested-With': 'XMLHttpRequest'

                    },
                    credentials: 'include',
                    body: JSON.stringify({ email, password })
                });

            const data = await response.json();

            if (response.status === 200) {
                localStorage.setItem('token', data.token);
                const user = await _getUser(data.token);
                setUser({
                    id: user.id,
                    name: user.name,
                    email: user.email,
                });
            } else {
                setError(data.message || 'Login failed');
                console.log('Error response:', data);
            }
        } catch (err) {
            setError("Something wrong " + err);
            console.error('Login error:', err);
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    }

    const checkAuth = async () => {
        const token = localStorage.getItem('token');
        if (token !== null && !user) {
            const user = await _getUser(token);
            setUser({
                id: user.id,
                name: user.name,
                email: user.email,
            });
        } else {
            setUser(null);
        }
    }


    const _getUser = async (token) => {
        console.log(token);
        const response = await fetch('http://127.0.0.1:8000/api/user',
            {
                method: 'GET',
                credentials: 'include',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || 'Get user failed');
        }

        return data.data;
        //  "data": {
        //     "id": 1,
        //     "name": "John Owner",
        //     "email": "john@example.com",
        //     "email_verified_at": null,
        //     "created_at": "2026-04-16T04:17:37.000000Z",
        //     "updated_at": "2026-04-16T04:17:37.000000Z"
        //  }
    };


    return (
        <UserContext.Provider value={{
            user,
            loading,
            error,
            login,
            logout,
            checkAuth
        }}>
            {children}
        </UserContext.Provider>
    )
}

export function useUser() {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within UserProvider');
    }
    return context;
}

