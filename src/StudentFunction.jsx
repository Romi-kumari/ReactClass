// WAY 1
function StudentFunction(props){
    const {age, course} = props;
    return(
        <div>
            <p>
                age is {age}, course is {course}
            </p>
        </div>
    )
}
export default StudentFunction;