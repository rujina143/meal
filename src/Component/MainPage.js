import React, { useState } from 'react'
import MEalCards from './MEalCards'

const MainPage = () => {
  const [data, setData] = useState();
  const [search, setsearch] = useState("");
  const [msg, setMsg] = useState("");
   const handleInput = (e) => {
  setsearch(e.target.value)
  }
  const func = async () => {
    if (search =="")
    {
      setMsg("Please Enter Something!!")
    }
    else {
       const get = await fetch(
         `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
       );
       const jsonData = await get.json();
       //console.log(jsonData.meals)
       setData(jsonData.meals);
    }
  
     
  }
  //console.log(data);
  return (
    <>
      <h1 className='head'>Food recipie App</h1>
      <div className="Container">
        <div className="SearchBar">
          <input
            type="text"
            placeholder="Enter Dishes"
            onChange={handleInput}
          />
          <button onClick={func}>Search</button>
        </div>
        <h4 className='error'>{ msg}</h4>
        <div>
          <MEalCards detail={data} />
        </div>
      </div>
    </>
  )
}

export default MainPage
