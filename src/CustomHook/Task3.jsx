import React from 'react';
import styles from './Task3.module.css';
import useToggle from './UseToggle';   // import custom hook

const Task3 = () => {

  const { state, turnOn, turnOff } = useToggle();

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Switch: {state.condition}</h2>

      <div className={styles.btnGroup}>
        <button className={styles.btnOn} onClick={turnOn}>ON</button>
        <button className={styles.btnOff} onClick={turnOff}>OFF</button>
      </div>
    </div>
  );
};

export default Task3;
