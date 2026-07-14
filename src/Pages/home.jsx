import React from 'react';

function Home(props) {
  return (
  <h1>{props.name},{props.email},{props.mobile},{props.password},{props.confirmPassword}</h1>
  );
  
  
}

export default Home;