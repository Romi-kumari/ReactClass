function EventHandling(){
    function clickFun(){
        alert("This is an alert!")
    }
    return (
        <div>
            <h1>Event handling function component using function</h1>
            <button onClick={clickFun}>Click Here!!</button>
        </div>
    )
}
export default EventHandling;