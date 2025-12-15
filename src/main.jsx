import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import './TailwindCSS.css'
import App from './App.jsx'
import DashboardComponent from './DashboardComponent.jsx'
import NewComponent from './NewComponent.jsx'
import JSXBasics from './JSXBasics.jsx'
import LaptopFunction from './LaptopFunction.jsx'
import UniversityClass from './UniversityClass.jsx'
import StudentFunction from './StudentFunction.jsx'
import CSSInline from './CSSInline.jsx'
import CSSExternal from './CSSExternal.jsx'
import CSSModule from './CSSModule.jsx'
import TailwindExample from './TailwindExample.jsx'
import Task2 from './Task2.jsx'
import EventHandling from './EventHandling.jsx'
import EventHandling1 from './EventHandling1.jsx'
import LaptopComponent from './LaptopComponent.jsx'
import IncreaseCounter from './IncreaseCounter.jsx'
import UseState from './UseState.jsx'
import UseState1 from './UseState1.jsx'
import UseState2 from './UseState2.jsx'
import UseEffect from './UseEffect.jsx'
import UseEffect1 from './UseEffect1.jsx'
import ParentComp from './ParentComp.jsx'
import UseMemoExa1 from './UseMemo/UseMemoExa1.jsx'
import UseReducerExa1 from './useReducer/UseReducerExa1.jsx'
import UseReducerExa2 from './useReducer/UseReducerExa2.jsx'
import UseRefExa1 from './useRef/UseRefExa1.jsx'
import UseRefExa2 from './useRef/UseRefExa2.jsx'
import Task3 from './CustomHook/Task3.jsx'
import ControlledClassComponent from './WorkingWithForm/ControlledClassComponent.jsx'
import ControlledFunctionComponent from './WorkingWithForm/ControlledFunctionComponent.jsx'
import Sample3 from './Sample3.jsx'
import UncontrolledFunComponent from './WorkingWithForm/UncontrolledFunComponent.jsx'
import FormValidation from './WorkingWithForm/FormValidation.jsx'
import HTTPRequestComp from './HTTP_METHODS/HTTPRequestComp.jsx'
import HttpRequestComp1 from './HTTP_METHODS/HttpRequestComp1.jsx'
import HTTPRequestAxios from './HTTP_METHODS/HTTPRequestAxios.jsx'
import ParentRouting from './Routing/ParentRouting.jsx'
import TaskAxios from './HTTP_METHODS/TaskAxios.jsx'
import { Provider } from 'react-redux'
import {store2}  from './store2.jsx'
import CounterUI from './ReduxPractical/CounterUI.jsx'
import TodoUI from './ReduxToDoList/TodoUI.jsx'
// There are two types of components -> 1. Function components 2. Class components

const firstElt = <h2>This is my new element.</h2>
let config = {
  RAM : "4GB",
  camera : "30MP"

}
let versions = [1,2,3,4,5];
function Laptop() {
  return <div>This is a laptop function</div>
}

function Box() {
  return (
    <div>
      <h4>Hiii, I am a box</h4>
      <Laptop />
      {firstElt}
    </div>
  )
}

class University extends React.Component {
  render() {
    return (
      <div>
        <h1>This is university class!</h1>
      </div>
    )
  }
}

class Student extends React.Component {
  render() {
    return (
      <div>
        <h1>This is student class!</h1>
        <University />
      </div>
    )
  }
}

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   {/* <App />
  //   <DashboardComponent />
  //   <NewComponent />
  //   <JSXBasics />
  //   <Box />
  //   <Student />
  //   <LaptopFunction brand = "Dell" color = "Grey" con = {config} ver = {versions}/>
  //   {/* <LaptopFunction brand = "HP" color = "Sliver" con = {config} ver = {versions}/> */}
  //   {/* <UniversityClass name = "LPU"/>
  //   <StudentFunction name = "Romi" age = {20} state = "Bihar" course = "CSE"/>
  //   <CSSInline/>
  //   <CSSExternal/>
  //   <CSSModule/>
  //   <TailwindExample/>  
  //   <Task2/> */}
  //   {/* <EventHandling />
  //   <EventHandling1 />
  //   <LaptopComponent/>
  //   <IncreaseCounter/>
  //   <UseState/>
  //   <UseState1/>
  //   <UseState2 />
  //   <UseEffect/> */}
  //   {/* <UseEffect1/> */}
  //   {/* <ParentComp/> */}
  //   {/* <UseMemoExa1/> */}
  //   {/* <UseReducerExa2/> */}
  //   {/* <UseRefExa2/> */}
  //   {/* <Task3/> */}
  //   {/* <ControlledClassComponent/> */}
  //   {/* <ControlledFunctionComponent/>  */}
  //   {/* <UncontrolledFunComponent/> */}
  //   {/* <FormValidation/> */}
  //   {/* <HTTPRequestComp/> */}
  //   {/* <HttpRequestComp1/> */}
  //   {/* <HTTPRequestAxios/> */}
  //   {/* <ParentRouting/> */}
  //   {/* <TaskAxios/> */}
  //   {/* <Home/> */}
  //   {/* <ParentRouting1/> */}
  // </StrictMode>
  <Provider store={store2}>
    <TodoUI/>
  </Provider>
)
