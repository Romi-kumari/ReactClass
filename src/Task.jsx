const dis = {
  display: "flex",
  justifyContent: "space-evenly", // evenly distribute items
  alignItems: "center",            // vertically align them (optional)
  gap: "40px",                     // extra safety gap
  padding: "20px"                  // optional for spacing from edges
};

const myStyle = {
  color: "black",
  backgroundColor: "plum",
  border: "2px solid blue",
  borderRadius: "20px",
  padding: "20px",                 // add padding inside the box
  textAlign: "center",
  width: "150px"                   // uniform width
};

const Style1 = {
  ...myStyle,                      // copy myStyle
  backgroundColor: "beige"
};

const style2 = {
  ...myStyle,
  backgroundColor: "aqua"
};

const back = {
  color: "black",
  backgroundColor: "white",
  textAlign: "center"
};

function Task(props) {
  return (
    <div style={back}>
      <h1>My Favourite Foods</h1>
      <div style={dis}>
        <div style={myStyle}>
          {props.Italian}
          <h5>Italian</h5>
        </div>
        <div style={Style1}>
          {props.Chinese}
          <h5>Chinese</h5>
        </div>
        <div style={style2}>
          {props.Indian}
          <h5>Indian</h5>
        </div>
      </div>
    </div>
  );
}

export default Task;
