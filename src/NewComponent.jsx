// React.createElement(1,2,3) 1 -> element, 2-> properties, 3-> child
// using React.createElement()
import React from "react";
class NewComponent extends React.Component{
    render(){
        return React.createElement('div', {style:{backgroundColor:'purple'}},
            React.createElement('h1',{style:{color:"black"}},
                'This is new heading inside the div'
            ))
    }
}
export default NewComponent;