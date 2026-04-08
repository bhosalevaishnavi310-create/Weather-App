import SearchBox from "./searchBox";
import InfoBox from './InfoBox'
import { useState } from "react";

export default function (){
    const[weatherInfo,setWeatherInfo]=useState({
        city:"Pune",
 feelsLike: 23.89,
humidity: 53,
temp: 24.05,
tempMax: 24.05,
tempMin: 24.05,
weather: "haze",
    });
    let updateInfo=(newInfo)=>{
setWeatherInfo(newInfo);
    }
    return(<div style={{textAlign:"center"}}>
        <h2>Weather App By Delta</h2>
        <SearchBox updateInfo={updateInfo}/>
        <InfoBox Info={weatherInfo}/>
    </div>)
}