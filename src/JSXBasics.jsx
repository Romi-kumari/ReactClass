import './JSXBasics.css'
function calculateWeight(x){
    return x*100;
}
function f(){
    alert("Submitted successfully!")
}
function JSXBasics(){
    const x = 5+5;
    const TV = {
        model : "LCD",
        Size : 65,
        price : 25000
    }
    const style1= {
        color: "black",
        backgroundColor : "purple"
    }
    return (
        
        <div className='myclass'>
        <h1>I have calculated {10*5}</h1>
        <h3>The sum is: {x}</h3>
        <h3>The calculation of weight is : {calculateWeight(5)}</h3>
        <h4>The model of the tv is {TV.model} and its price is {TV.price}</h4>
        <button onClick={f} disabled={false}>Done</button>
        <div style = {style1}>
            <h2>This is the child div section</h2>
        </div>
        </div>
        
    )
}
export default JSXBasics;