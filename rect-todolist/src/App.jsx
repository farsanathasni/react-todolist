import { useState } from "react";

function App(){

const[task,SetTask]=useState("")
const[newtask,SetNewtask]=useState([])
function Changeitem(e){
  SetTask(e.target.value)
}

function Additem(){
  if(task.trim()=="")return;
  SetNewtask([...newtask,task])
  SetTask("")
}
function Deleteitem(index){
  const Delete=newtask.filter((item,one)=> one!==index);
  SetNewtask(Delete)
}

return(
  <>
  <h1>todolist</h1>  
<input type="text" placeholder="enter your item" value={task} onChange={Changeitem}/>
<button onClick={Additem}>ADD</button>
  <ul>
    {newtask.map((item,index)=>(
      <li key={index}>{item}
      <button onClick={()=>Deleteitem(index)}>delete</button>
      </li>
    ))}
  </ul>
  </>
)


}
export default App;