// import TextField from '@mui/material/TextField';
// import Button from '@mui/material/Button';
// import "./SearchBox.css";
// import {useState} from "react";
// export default function SearchBox(){
//     const API_URL="https://api.openweathermap.org/data/2.5/weather";
//     const API_KEY="7da828a58b46be6c15e72cdf4243e25c";
//     let getWeatherInfo=async (updateInfo)=>{
//         await fetch(`${API_URL}?Q=${city}:appid={API_KEY} &units=metric`);
//    let jsonResponse=await Response.json();
//    console.log(jsonResponse);
//    let result= {
    
// temp:jsonResponse.main.temp,
// tempMin:jsonResponse.main.temp_min,
// tempMax:jsonResponse.main.temp_max,
// humidity:jsonResponse.main.humidity,
// feelsLike:jsonResponse.main.feels_like,
// weather : jsonResponse.weather[0].description,

//    };
//    console.log(result);
//    return result;
//     };
//     let [city,setCity]=useState("");
//     let handleChange=(evt)=>{
//         setCity(evt.target.value)
//     } ;
//     let handleSubmit=(evt) =>{
//         evt.preventDefault();
//         console.log(city);
//         setCity("");
//        await  getWeatherInfo();
//     }
//     return(
//         <div classNmae="SearchBox"> 
//         <h3>Search For the  Weather</h3>
//             <form>
//      <TextField id="city" label="City Name" variant="outlined"  required value={city} onChange={handleChange}/>
//      <br></br>
//      <br></br>
//      <Button varient="contained" type="Submit">Search</Button>
//             </form>
//         </div>
//     );
// }

 


import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox({updateInfo}) {
    let [city,setCity]=useState("");
 let [error,setError]=useState(false);   
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "7da828a58b46be6c15e72cdf4243e25c";

  const getWeatherInfo = async ( ) => {
    try {
      const response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      let jsonResponse = await response.json();


      let result = {
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      };

//       console.log(result);
//       updateInfo(result); // <-- call the update function with data
//     } catch (error) {
//       console.error("Error fetching weather data:", error);
//     }
//   };


//   const [city, setCity] = useState("");
console.log(result);
return result;
    }
    catch(err){
        throw err;
    }
};
  const handleChange = (evt) => {
    setCity(evt.target.value);
  };

  let handleSubmit = async (evt) => {
    try{
    evt.preventDefault();
    console.log(city);
    let newInfo=await getWeatherInfo(() => {}); // replace () => {} with actual update function
    

    updateInfo(newInfo);
  }
  catch(err)
  {
    setError(true);
  }
};
 
  return (   
    <div className="SearchBox">
      <h3>Search For the Weather</h3>
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br />
        <br />
        <Button variant="contained" type="submit">
          Search
        </Button>
        {error && <p style={{color:red}}> No such Place exist</p>}
      </form>
    </div>
  );

}
