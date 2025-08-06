import React from "react";

function MainContent(){
  const styles = {
    color:'#000000', 
    backgroundColor:'#d3d8d5ff',
    fontSize: 24
  }
  const date = new Date()
  const hour = date.getHours()
  let timeOfDay
  if (hour < 12){
    timeOfDay = 'Morning';
    styles.color = "#2f7779"
  } else if (hour >=12 && hour < 18){
    timeOfDay = 'Noon';
    styles.color = "#da00f7ff"
  } else {
    timeOfDay = 'Night';
    styles.color = "#ffc555"
    styles.font = "San sheriff"
  }
  
  return(
    <h1 style={styles}>Good {timeOfDay}</h1>
  )
}

export default MainContent
