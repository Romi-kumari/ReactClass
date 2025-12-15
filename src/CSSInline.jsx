const myStyle = {
    color: "bLack",
    backgroundColor : "plum",
    border : "2px solid black",
    borderRadius : "20px"
}
function CSSInline(){
    return(
        <div style={myStyle}>
            <h4>This is an inline CSS example!</h4>
        </div>
    )
}
export default CSSInline;