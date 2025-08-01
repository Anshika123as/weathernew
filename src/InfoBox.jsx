import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
 export default function InfoBox({info}){
    const  INIT_URL="https://plus.unsplash.com/premium_photo-1706625682839-ebde16e16a9b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGR1c2t5JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
 let COLD_URL="https://plus.unsplash.com/premium_photo-1664301524345-90a694774519?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
 let HOT_URL="https://images.unsplash.com/photo-1524594081293-190a2fe0baae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
 let RAIN_URL="https://media.istockphoto.com/id/1476190237/photo/summer-rain-raindrops-bad-weather-depression.webp?a=1&b=1&s=612x612&w=0&k=20&c=AqmeafeXtSEbnuq1mxdDr9nSrXunta3huhlXpLRMnes=";
 if(info || !info.city)
 return (
    <div className="InfoBox">
        <h1>WeatherInfo</h1>
<div className="cardContainer">
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity>80?RAIN_URL: info.temp>15?HOT_URL:COLD_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}{""}
          {info.humidity>80?(<ThunderstormIcon/>): info.temp>15?(<SunnyIcon/>):(<AcUnitIcon/>)}
        </Typography>
        <Typography variant="body2"  color="text.secondary" component={"span"} >
<p>Temperature={info.temp}&deg;C</p>
<p>Humidity={info.humidity}</p>
<p>Min Temp={info.tempMin}&deg;C</p>
<p>Max Temp={info.tempMax}&deg;C</p>
<p>the weather feel like {info.feelslike}&deg;C</p>
<p>The weather can be described as <i>{info.weather}</i> and feels like<i> {info.feelslike}</i></p>






        </Typography>
      </CardContent>
     
    </Card>
    </div>
    </div>

  );
 }

