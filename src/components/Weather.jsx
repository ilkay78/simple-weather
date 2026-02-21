import "./Weather.css";
import Alert from "@mui/material/Alert";
import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import humidity_icon from "../assets/humidity.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";
import wind_icon from "../assets/wind.png";
import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import { styled } from "@mui/material/styles";
import InputAdornment from "@mui/material/InputAdornment";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";

import SearchIcon from "@mui/icons-material/Search";

import { inputBaseClasses } from "@mui/material/InputBase";
import Skeleton from '@mui/material/Skeleton';
function Weather() {
  const API_KEY = "0407ec1c1e6af6f7f7be936175e69a5c";
  const [weatherData, setWeatherData] = useState(false);
  const inputRef = useRef();
const [error, setError] = useState("");
const [loading, setLoading] = useState(true);
console.log(weatherData);
  const allIcons = {
    "01d": rain_icon,
    "01n": rain_icon,
    "02d": snow_icon,
    "02n": snow_icon,
    "03d": cloud_icon,
    "03n": cloud_icon,
    "05d": drizzle_icon,
    "05n": drizzle_icon,
    "4d": clear_icon,
    "4n": clear_icon,
  };
  const search = async (city) => {
     if (!city || city.trim() === "") {
    setError("Stadt Name eingeben");
    setWeatherData(null);
    return;
  }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
      const res = await fetch(url);
      const data = await res.json();
      console.log(data);
      setTimeout(() => {
      if (data.cod !== 200) {
      setError("Stadt nicht gefunden");
      setWeatherData(null);
      return;
    }

      const icon = allIcons[data.weather[0].icon] || snow_icon;
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperatur: Math.floor(data.main.temp).toFixed(0),
        location: data.name,
        icon: icon,
      });
       setError("");
     setLoading(false);
    },2000);

    } catch (error) {
        setError("Fehler beim Laden der Daten");
      setWeatherData(null)
    }
    setTimeout(() => {
     inputRef.current.value = ""; 
      
    },2000);
    
  };
  useEffect(() => {
    search("Vienna");
   
    
  }, []);

  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: "#0985f8",
    ...theme.typography.body2,
    padding: theme.spacing(0),
    width: "200px",
    textAlign: "center",
    
  borderRadius: "0px",
    color: (theme.vars ?? theme).palette.text.secondary,
    ...theme.applyStyles("dark", {
      backgroundColor: "#1A2027",}),
  }));
  return (
    <div className="weather">
      <Box sx={{ "& > :not(style)": { m:0, width: "25ch" } }}
        component="form"
      noValidate
      autoComplete="off"
      >
        
          
        <TextField
       className="city-search-icon"
          inputRef={inputRef}
          id="outlined-suffix-shrink outlined-size-small"
          label="Suchstadt"
          variant="outlined"
         placeholder="Stadt eingeben"
          size="small"
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment
                  position="end"
                  sx={{
                    opacity: 0,
                    pointerEvents: "auto",
                    [`[data-shrink=true] ~ .${inputBaseClasses.root} > &`]: {
                      opacity: 1,
                    },
                  }}
                >
                  <SearchIcon
                  style={{cursor: "pointer" }}
                   sx={{ color: "action.active", mr: 1 }}
                    onClick={() => search(inputRef.current.value)}
                  />
                </InputAdornment>
              ),
            },
          }}
        />
     
 
   <Stack >
       {loading && (
   <Stack spacing={1}>
      {/* For variant="text", adjust the height via font-size */}
      <Skeleton variant="text" sx={{ fontSize: '2rem' }} />
      {/* For other variants, adjust the size with `width` and `height` */}
      <Skeleton variant="circular" width={40} height={40} />
      <Skeleton variant="rectangular" width={210} height={60} />
      <Skeleton variant="rounded" width={210} height={60} />
    </Stack>
)}
    {error
     && (<Alert severity="warning">{error}</Alert>)}

{weatherData && (
  <>
    <Item>
      <img src={weatherData.icon} alt="weather-icon" width={100} height={60} />
    </Item>

    <Item>{weatherData.location}</Item>
    <Item>{weatherData.temperatur}°C</Item>

    <Item>
      <Stack direction="row">
        <Avatar src={wind_icon} sx={{ width: 24, height: 24, mr: 2 }} />
        Wind Geschwindigkeit {weatherData.windSpeed} m/s
      </Stack>
    </Item>

    <Item>
      <Stack direction="row">
        <Avatar src={humidity_icon} sx={{ width: 24, height: 24, mr: 2 }} />
        Feuchtigkeit {weatherData.humidity}%
      </Stack>
    </Item>
  </>
)} 
      
            
   
           
           
           

        
        
         
  </Stack>
       
      </Box>
    </div>
  );
}

export default Weather;
