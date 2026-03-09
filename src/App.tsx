import { useState } from 'react';
import  '../src/assets/app.scss'


type Person=
{
 

  id:number;
  name:string;
  likes:number
}

const intial=[
  {id:0,name:'Marta Colvin Andrade',likes:234},
  {id:1,name:'lamidi Olonade Fakeye',likes:44},
  {id:2,name:'Louise Nevelon',likes:34},
]
let num=0;


function List()
{

  const [name,setName]=useState('');
  const[artists,setArtist]=useState<Person[]>(intial);
  //const[like,setLike]=useState(0)
  const handleAdd=()=>
  {
    setArtist([...artists,{id:num++,name:name,likes:0}])
    setName("");
   
  }




  return (
    <div className='container p-5 my-5 border'>
      <div className="input-group mb-3">
       <span className="input-group-text">Enter the name:</span>
       <input   type="text"  className='form-control' value={name} onChange={(e)=>setName(e.target.value)} />
      <button className="btn btn-primary"  onClick={handleAdd}        
      > Add</button>
      </div>
     
     

      <ul className='list-group '>
{
  artists.map(artist=><li className='list-group-item text-primary' key={artist.id}>{artist.name} ({artist.likes})
  <button 
  onClick={()=>   
      setArtist(artists.map(a=>
    a.id===artist.id?
    {...a, likes:a.likes+1 }:a))

    }
   className='btn btn-success m-1'>❤</button><button 
    onClick={ ()=>
      {setArtist(artists.filter(a=>a.id!==artist.id))}


  } className='btn btn-primary m-1'> Delete</button></li>)
}

      </ul>
    </div>
  )
}

export default List
