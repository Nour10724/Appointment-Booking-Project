
import { type } from '@testing-library/user-event/dist/type';
import './App.css';
import { useReducer,useRef } from 'react';

//initeState
const initState=[
  {id:0,name:"houda",service:"cardiology",time:{hour:"04:00",day:"2027/04/19"},isConfirmed:false},
  {id:2,name:"ikram",service:"dintestry",time:{hour:"09:00",day:"2027/04/20"},isConfirmed:false}
]

//function reducer
const reducer=(state,action)=>{
switch(action.type){
case "CREATE":
  return[...state,{
    id:crypto.randomUUID(),
    name:action.payload.name,
    service:action.payload.service,
    time:{
      hour:action.payload.hour,
      day:action.payload.day
    },
    isConfirmed:false
  }]
  case"UPDATE":
  return state.map(item=>item.id ===action.payload
    ?{...item ,isConfirmed: !item.isConfirmed}
    :item
  )
  case "CLEAR":
    return[]
  default:return state
}
}

const App =()=> {
  const[appointments,dispatch]=useReducer(reducer,initState)
  const nameRef=useRef(null)
  const serviceRef=useRef(null)
  const hourRef=useRef(null)
  const dayRef=useRef(null)
  //function button
  const handleClick=()=>{
       const name=nameRef.current.value
       const service=serviceRef.current.value
       const hour=hourRef.current.value
       const day=dayRef.current.value
      
    if(!name || !service ||!hour ||!day ) return
    dispatch({
      type:"CREATE",
      payload:{name,service,hour,day}
       
    })
    nameRef.current.value=''
    serviceRef.current.value=''
    hourRef.current.value=''
    dayRef.current.value=''
    nameRef.current.focus()
}

    return (
    <>
      <h2>Appointment Booking</h2>
      <div>
        <input ref={nameRef} placeholder='enter name'/>
        <select ref={serviceRef}>
          <option>Cardiology</option>
          <option>Dentistry</option>
          <option>Ophthalmology</option>
          <option>Dermatology</option>
          <option>Orthopedics</option>
          <option>Pediatrics</option>
          <option>Neurology</option>
          <option>General Surgery</option>
          <option>Internal Medicine</option>
          <option>Physiotherapy</option>
          </select>
          <input ref={hourRef} type='time'/>
          <input ref={dayRef} type='date'/>
          <button onClick={handleClick}>Book</button>
      </div>
      {appointments.map(item=>{
        return(
          <div style={{
            display:"flex",
            justifyContent:"space-between",
            alignItems:"center",
            border:"1px solid black",
            margin:"10px",
            padding:"10px"
          }}
          
          key={item.id}>
            <h2>{item.name}</h2>
            <h3>{item.service}</h3>
            <p>{item.time.hour}</p>
            <p>{item.time.day}</p>
            <button onClick={()=>dispatch({type:"UPDATE",payload:item.id})}>{item.isConfirmed?"cancel":"confirm"}</button>

          </div>
        )
      })}
      {appointments.length > 0 &&
       <button onClick={()=>dispatch({type:"CLEAR"})}>clear</button>}
    </>
);
}

export default App;
