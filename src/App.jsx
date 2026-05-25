import { useState } from 'react'
import { createTheme,ThemeProvider } from "@mui/material/styles";
import './App.css'
import Weather  from './Weather';
const theme = createTheme({
  palette: {
    primary: {
      main: "#039be5",
    },
  },
});
function App() {

  return (
    <>
    
    <ThemeProvider theme={theme}>
    <Weather/>


    </ThemeProvider>
    </>
   
  )
}

export default App
