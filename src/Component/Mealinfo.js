import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
const Mealinfo = () => {
  const { id } = useParams(); 
  const [info, setinfo] = useState();
  console.log(id);
  const getInfo =async () => {
    const getinfo = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      const jsonData = await getinfo.json();
    console.log(jsonData.meals[0]);
    setinfo(jsonData.meals[0])
    
  }
  if (info != "") {
    getInfo()
  }
  return (
    <div>
      {
        !info ? "" :
          <div className='MealInfo'>
            <img src={info.strMealThumb} />
            <div className='info'>
              <h1>Recipie Detail</h1>
            <button>{ info.strMeal}</button>
            <h3>Instruction's</h3>
            <p >{info.strInstructions }</p>
            </div>

          </div>
      }
    </div>
  )
}

export default Mealinfo
