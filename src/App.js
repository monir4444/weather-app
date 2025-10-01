import { useState } from 'react';
import './App.css';


const api ={
  key:"f53b95ad239c2a76f95a1bd703bf5a24",
  base:"https://api.openweathermap.org/data/2.5/",
};
function App() {

  const [search,setSearch]=useState("");
  const [weather,setWeather]=useState({});
  const searchbtn = ()=>{

      fetch(`${api.base}weather?q=${search}&units=metric&APPID=${api.key}`)
      .then((res) => res.json())
      .then((result) => {
        setWeather(result);

      });

  };
  return (
    <div className="App">
      <header className="App-header">
       <h1>Weather App</h1>
       <div>

        <input type='text' placeholder='Enter City' onChange={(e)=>setSearch(e.target.value)} />
         <button onClick={searchbtn}>Search</button>
       </div>

       {typeof weather.main != "undefined" ? 


        <div>
              <p>{weather.name}</p>
              <p>{weather.main.temp} C</p>
              

                <p>{weather.weather[0].main}</p>
              <p>({weather.weather[0].description})</p>
              </div>


       :
       ''
       }
       
      
      
      </header>
    </div>
  );
}

export default App;
