import React, { Component } from 'react'

export default class ControlledClassComponent extends Component {
    constructor(){
        super();
        this.state = {
            firstname: " ",
            lastname: " ",
            review : " "
        }
    }
    // changeFirstName = (e) => {
    //     this.setState({firstname: e.target.value})
    // }
    // changeLastName = (e) => {
    //     this.setState({lastname: e.target.value})
    // }
    // changeReview = (e) => {
    //     this.setState({review: e.target.value})
    // }
    // handling multiple inputs
    handleInputs = (e) => {
        const  {name, value} = e.target
        this.setState({
            [name] : value
        })
    }
    handleSubmit = (e) => {
        alert(`welcome ${this.state.firstname} ${this.state.lastname} and your review is ${this.state.review}`)
        e.preventDefault();
    }
  render() {
    return (
      <div>
        <form onSubmit={this.handleSubmit}>
            First Name: <input type = "text" className='border-2 border-solid-white'
            value={this.state.firstname} onChange={this.handleInputs} name='firstname'/>
            <br/>
            Last Name: <input type = "text" className='border-2 border-solid-white'
            value={this.state.lastname} onChange={this.handleInputs} name='lastname'/>
            <br/>
            Write review: <textarea className='border-2 border-solid-white' 
            value={this.state.review} onChange={this.handleInputs} name='review'></textarea>
            <br/>
            <button>Submit form</button>
        </form>
      </div>
    )
  }
}
