import React from "react";

class EventHandling1 extends React.Component{
    // in the class we do not need to define the function using function keyword or const keyword(arrow function)
            newFun = () => {
                alert("OK");
            }
    render(){
        return (
            <div> 
                <h1>Event Handling class component using class</h1>
                <button onClick={this.newFun}>Click Me!</button>
            </div>
            
        )
    }
}
export default EventHandling1;