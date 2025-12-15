import React from "react";
class IncreaseCounter extends React.Component{
    constructor(){
        super();
        this.state = {
            counter: 0
        }
    }
        increase = () => {
            this.setState({
                counter : this.state.counter + 1
            })
        }
        decrease = () => {
            this.setState({
                counter : this.state.counter - 1
            })
        }
    render(){
        return(
           <div>
            <h1>click to increase the count {this.state.counter}</h1>
            <button onClick={this.increase}>+</button>
            <button onClick={this.decrease}>-</button>

           </div>
        )
    }
}

export default IncreaseCounter;