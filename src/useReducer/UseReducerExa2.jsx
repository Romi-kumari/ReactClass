import React, {useReducer} from 'react'

const UseReducerExa2 = () => {
    const initialCartState = {count:0}
    const inidiscountState = {Discount: false}
    const reducerCart = (state,action) => {
        switch(action.type){
            case 'addcart' :
                return {count: state.count + 1};
            case 'removecart' :
                return {count: state.count <=0 ? 0 : state.count  - 1};
            case 'reset' :
                return initialCartState;
            default:
                return state;
        }

    }
    const discountCheck = (state,action) => {
      switch(action.type){
        case 'applyDis' :
          return {Discount: "Applied"};
        case 'removeDis' :
           return {Discount: "Removed"};
        default :
        return state;
      }
    }
    const [cartState, dispatchCount] = useReducer(reducerCart, initialCartState);
    const [discountState, dispatch] = useReducer(discountCheck, inidiscountState);

  return (
    <div>
      <h2>Cart: {cartState.count}</h2>
      <button onClick={() => dispatchCount({type:'addcart'})}>Add to cart</button>
      <button onClick={() => dispatchCount({type:'removecart'})}>Remove from cart</button>
      <button onClick={() => dispatchCount({type:'reset'})}>Reset</button>
      <h2>Discount: {discountState.Discount}</h2>
      <button onClick={()=> dispatch({type:'applyDis'})}>Apply discount</button>
      <button onClick={()=> dispatch({type:'removeDis'})}>Remove discount</button>
      


    </div>
  )
}

export default UseReducerExa2
