import { useReducer } from "react";

const initialVal = { condition: "OFF" };

const reducerCondition = (state, action) => {
  switch (action.type) {
    case "on":
      return { condition: "ON" };
    case "off":
      return { condition: "OFF" };
    default:
      return state;
  }
};

const useToggle = () => {
  const [state, dispatch] = useReducer(reducerCondition, initialVal);

  // helper functions
  const turnOn = () => dispatch({ type: "on" });
  const turnOff = () => dispatch({ type: "off" });

  return { state, turnOn, turnOff };
};

export default useToggle;

