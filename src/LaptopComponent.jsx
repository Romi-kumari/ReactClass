import React from "react";
class LaptopComponent extends React.Component{
    constructor(){
        super();
        this.state = {
            brand : "DELL",
            procesor : "P1",
            color: "Blue"
        }
    } 
    changeColor = () => {
        this.setState({color: "red"})
    }
    render(){
        return(
            <div>
                <h2>This laptop is of {this.state.brand} brand and the processor is 
                    {this.state.procesor} & color is {this.state.color}
                </h2>
                <button onClick={this.changeColor}>Click</button>
            </div>
        )
    }
}
export default LaptopComponent;