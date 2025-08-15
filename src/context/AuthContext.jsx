import { createContext, useContext, useState } from 'react';

const API = 'https://fsa-jwt-practice.herokuapp.com';
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState();
  const [location, setLocation] = useState('GATE');

  const signup = async (username) => {
    try {
      const res = await fetch(API + '/signup', {
        method: 'POST',
        headers: {
          'Content.Type': 'application.json',
        },
        body: JSON.stringify({ username }),
      });
      const data = await res.json();

      console.log(data.message);

      setToken(data.token);
      setLocation('TABLET');
    } catch (err) {
      console.error(err);
    }
  };

  const authenticate = async () => {
    try {
      if (!token) {
        throw new Error('No token found!');
      }

      const res = await fetch(API + '/authenticate', {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();

      console.log(data.message);

      setLocation('TUNNEL');
    } catch (err) {
      console.error(err.message);
    }
  };

  const value = { location, signup, authenticate };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) throw Error('useAuth must be used within an AuthProvider');

  return context;
};
