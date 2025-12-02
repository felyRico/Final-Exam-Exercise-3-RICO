import { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [employees, setEmployees] = useState([]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    // Load from localStorage if available
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) setTheme(savedTheme);
    const savedUser = localStorage.getItem('userName');
    if (savedUser) setUserName(savedUser);
    const savedDept = localStorage.getItem('selectedDepartment');
    if (savedDept) setSelectedDepartment(savedDept);
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('userName', userName);
  }, [userName]);

  useEffect(() => {
    localStorage.setItem('selectedDepartment', selectedDepartment);
  }, [selectedDepartment]);

  return (
    <AppContext.Provider value={{
      theme,
      toggleTheme,
      isLoggedIn,
      setIsLoggedIn,
      userName,
      setUserName,
      selectedDepartment,
      setSelectedDepartment,
      employees,
      setEmployees
    }}>
      {children}
    </AppContext.Provider>
  );
};
