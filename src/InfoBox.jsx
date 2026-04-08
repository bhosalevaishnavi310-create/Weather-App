import { useState } from "react"
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";   
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import FlareIcon from '@mui/icons-material/Flare';    


export default function InfoBox({Info}){
    const INIT_URL="https://images.unsplash.com/photo-1641970304222-b2b332808a4b?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const HOT_URL="https://media.istockphoto.com/id/828198028/photo/wood-thermometer.webp?a=1&b=1&s=612x612&w=0&k=20&c=Db111wbzmMrpY5qq5azFXkc5FKEizdb_vIHHPfgvxjA=";
    const COLD_URL="https://images.unsplash.com/photo-1514632595-4944383f2737?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
    const RAIN_URL="https://plus.unsplash.com/premium_photo-1664303017917-71ebeb42343d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
    
    return(
    <div className="InfoBox">
        <div className="CardInfo">
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
            Info.humidity >80
             ? RAIN_URL
             :Info.temp >15
              ?HOT_URL 
              : COLD_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
         <b>{Info.city}</b>
         {
            Info.humidity >80
             ? <ThunderstormIcon/>
             :Info.temp >15
              ?<FlareIcon/>
              :  <AcUnitIcon/>}
        </Typography>
         <Typography variant="body2" sx={{ color: 'text.secondary'}} component={"span"}>
          <p>Temparature:{Info.temp}&deg;C</p>
          <p>Humidity:{Info.humidity}</p>
          <p>Min Temp:{Info.tempMin}&deg;C</p>
          <p>Max Temp:{Info.tempMax}&deg;C</p>
          <p><i>The Weather can be description as {Info.weather}</i> Feels Like {Info.feelsLike}&deg;C</p>
        </Typography>
      </CardContent>
      <CardActions>
        
      </CardActions>
    </Card>
    </div>
    </div>)
}