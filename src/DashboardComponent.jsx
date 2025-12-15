// example of class component
import React from "react";
class DashboardComponent extends React.Component{
    constructor(){
        super();
        this.state = {color: " red", type: " D1", year: 2000};
    }
    newFunc = () => {
        this.setState({type: "D2"})

    }
    // render is a function, it means adding!
    render(){
        return (
            <div>
                <h2>This is our new dashboard! It's of
                     {this.state.color} and type 
                     {this.state.type}
                </h2>
                <p>Manufacturing year is {this.state.year}</p>
                <button onClick={this.newFunc}> Change Property</button>
            </div>
        )
    }
}
export default DashboardComponent;