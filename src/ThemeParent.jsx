import React, { useCallback, useState } from 'react'
import ThemeChild from './ThemeChild';

const ThemeParent = () => {
    const [count, setCount] = useState(0);
    const [theme, setTheme] = useState('light');
    const changeCount = useCallback(() => {
        setCount(pre => pre + 1)
    },[])
    const changeTheme = () => {
        setTheme((theme) => theme == 'light' ? 'dark' : 'light')
    }
  return (
    <div>
      <h2>
        count: {count}
      </h2>
      <ThemeChild countFunc = {changeCount} />
      <h2>Theme : {theme}</h2>
      <button onClick={changeTheme}>ThemeChange</button>
    </div>
  )
}

export default ThemeParent
