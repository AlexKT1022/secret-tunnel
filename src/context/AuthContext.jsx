import { createContext, useContext, useState } from 'react';

const API = 'https://fsa-jwt-practice.herokuapp.com';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState();
  const [location, setLocation] = useState('GATE');

  // TODO: signup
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

  // TODO: authenticate

  const value = { location, signup };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) throw Error('useAuth must be used within an AuthProvider');

  return context;
};
