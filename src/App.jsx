import React from 'react';
import Navbar from './Coponents/Navbar/Navbar';
import Home from './Coponents/Home/Home';
import About from './Coponents/About/About';
import Achivements from './Coponents/Achivements/Achivements';
import Contact from './Coponents/Contact/Contact';
import Masters from './Coponents/Masters/Masters';
import Branches from './Coponents/Branches/Branches';

const App = () => {
  return (
    <div>

      <Navbar />

      <div id="home">
        <Home />
      </div>

      <div id="about">
        <About />
      </div>

      <div id="achievements">
        <Achivements />
      </div>

      <div id="masters">
        <Masters />
      </div>

      <div id="branches">
        <Branches />
      </div>

      <div id="contact">
        <Contact />
      </div>

    </div>
  );
};

export default App;