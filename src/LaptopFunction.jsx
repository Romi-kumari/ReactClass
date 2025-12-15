import Task from './Task'; // adjust the path if Task is in another folder

function LaptopFunction(props) {
    return (
        <div>
            <h6>This is a laptop function component</h6>
            <p>
                The color of laptop is {props.color}, brand is {props.brand}, 
                RAM is {props.con.RAM}, and version is {props.ver[2]}.
            </p>

            {/* Render Task component here */}
            <Task 
                Italian="Pizza" 
                Chinese="Noodles" 
                Indian="Pav Bhaji" 
            />
        </div>
    );
}

export default LaptopFunction;
