import './App.css'
import Button from './components/Button/Button.jsx'
import { useState, useEffect } from 'react';

function App() {
      const[theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem('user-theme');
        return savedTheme ? savedTheme : 'light'
    });

    useEffect(() => {
        localStorage.setItem('user-theme', theme);
    }, [theme])

    const toggleTheme = () => {
        setTheme((prevTheme) => prevTheme === 'light' ? 'dark' : 'light' )
    }

    const themeStyles = {
        light: {
            backgroundColor: '#fff',
            color: '#333'
        },
        dark: {
            backgroundColor: '#333',
            color: '#fff'
        }
    }

  return(
    <div className='primary-container'>
        <div className='theme-container' >
            <h2>Dark Theme Switcher</h2>
            <Button onClick={toggleTheme} label={theme === 'light' ? 'light' : 'dark'} />
        </div>
    </div>
  );
}

export default App;