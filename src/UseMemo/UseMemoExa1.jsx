import React, { useCallback, useMemo, useState } from 'react'

const UseMemoExa1 = () => {
    const [count, setCount] = useState(0);
    const [theme, setTheme] = useState('light');

    const changeCount = useCallback(() => {
        setCount(pre => pre + 1);
    }, []);

    const changeTheme = () => {
        setTheme(theme => (theme === 'light' ? 'dark' : 'light'));
    };

    const complexCalculation = useMemo(() => {
        console.log("Heavy calculation running...");
        let i = 0; // FIX 1: Declare i
        while (i < 1000000000) {
            i++;
        }
        return count * 2;
    }, [count]); // runs only when count changes

    return (
        <div>
            <h2>count : {count}</h2>
            <h2>Multiplication by 2 : {complexCalculation}</h2>

            <button onClick={changeCount}>change count</button>

            <h2>theme : {theme}</h2>
            <button onClick={changeTheme}>change</button>
        </div>
    );
};

export default UseMemoExa1;
