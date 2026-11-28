import React, { createContext, useState, useContext } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuth, setIsAuth] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (uni) => {
    setFavorites(prev =>
      prev.find(item => item.id === uni.id)
        ? prev.filter(item => item.id !== uni.id)
        : [...prev, uni]
    );
  };

  return (
    <UserContext.Provider value={{ user, setUser, isAuth, setIsAuth, isAdmin, setIsAdmin, favorites, toggleFavorite }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);