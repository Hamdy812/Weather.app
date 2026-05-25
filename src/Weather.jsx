import * as React from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from '@mui/material/Button';
import CloudIcon from '@mui/icons-material/Cloud';
import axios from "axios";
import { useEffect,useState } from "react";
import moment from "moment";
import "moment/locale/ar";
moment.locale("ar");
import { useTranslation } from 'react-i18next';


export default function Weather() {
  const { t, i18n } = useTranslation();
    
  const[dataAndTime,setdataandtime]=useState("")
  const [weather, setWeather] = useState(null);
  const [local,setlocal]=useState("ar")
  const direction=local=="ar"?"rtl":"ltr";
  function handellanguage(){
     if (local=="en") {
        setlocal("ar")
         i18n.changeLanguage("ar")
         moment.locale("ar")
     }else{
        setlocal("en")
         i18n.changeLanguage("en")
         moment.locale("en")
     }

  }

  useEffect(()=>{
      i18n.changeLanguage(local)
  },[])
  
const currentDate = new Date().toLocaleDateString(
  local === "ar" ? "ar-EG" : "en-US",
  {
    year: "numeric",
    month: "long",
    day: "numeric",
      hour: "numeric",
    minute: "numeric",
    second: "numeric",
  }
);

  useEffect(() => {
    axios
      .get(
        "https://api.open-meteo.com/v1/forecast?latitude=30.0444&longitude=31.2357&current_weather=true"
      )
      .then((res) => setWeather(res.data.current_weather))
      .catch((err) => console.error("Error fetching weather:", err));
  }, []);

  return (
    <Container maxWidth="sm" style={{background:"#0277bd"}}>
        <div style={{height:"100vh",display:"flex",justifyContent:"center",alignItems:"center",width:"100%",flexDirection:"column"}}>
        {/*card*/ }
        <div dir={direction} style={{background:"#4fc3f7",padding:"15px",borderRadius:"15px",boxShadow:"5px 5px 1px #64b5f6 ",width:"100%"}}>
            {/*content */}
            <div >
                {/*city and time */}
               {/*city and time */}
                <div
                style={{
                    color: "white",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "end",
                }}
                >
                <Typography variant="h3">
                    
                    {t("Cairo")}
                </Typography>

                <Typography variant="h5">
                    {currentDate}
                </Typography>
                </div>
                <hr />
                {/*cloud and container */}
                <div style={{display:"flex",justifyContent:"space-around"}}>

                {/*degree and describtion */}
                <div>
                    {/*temp */}
                    <div>
                     <Typography  variant="h3" style={{color:"white",textAlign:"left"}}>
                         {weather?.temperature}°C          
                      </Typography>
                    <Typography  variant="h6" style={{color:"white",textAlign:"left"}}>
                       {t("Wind Speed")}: {weather?.windspeed} {t("km/h")}
                    </Typography>

                    </div>
                    <Typography  variant="h6" style={{color:"white",textAlign:"left"}}>
                        {t("broken clouds")}
                    </Typography>
                {/*min & max */}
                <div style={{color:"white",textAlign:"left",display:"flex",gap:"10px",alignItems:"center"}}>
                    <h5>{t("min")} : 25</h5>
                    <h5 >|</h5>
                    <h5>{t("max")} : 39</h5>
                </div>
                </div>
                <CloudIcon style={{fontSize:"200px",color:"white"}}></CloudIcon>
            </div>
                </div>
                <div style={{display:"flex",justifyContent:"start",width:"100%"}}>
                      <Button variant="text" style={{color:"white"}} onClick={handellanguage}>{local=="en"?"Arabic":"انجليزي"}</Button>
                </div>

        </div>

         </div>
    </Container>
  );
}