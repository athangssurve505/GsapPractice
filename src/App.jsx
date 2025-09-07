import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Basics from './Pages/Basics';
import About from './Pages/Timeline'; // example extra page
import Button from './PracticeComponents/Button';
import Button2 from './PracticeComponents/Button2';
import CardEffect from './PracticeComponents/CardEffect';
import LadderReveal from './PracticeComponents/LadderReveal';
import ContentReveal from './PracticeComponents/ContentReveal';
// import TextPin from './PracticeComponents/TextPin';
import Loader from './PracticeComponents/Loader';

export default function App() {
  return (
    <div className=' w-full h-full '>
    <Routes>
      <Route path="/" element={<Basics />} />
      <Route path="/timeline" element={<About />} />
      <Route path="/practiceComponents/button" element={<Button />} />
      <Route path="/practiceComponents/button2" element={<Button2 />} />
      <Route path="/practiceComponents/cards" element={<CardEffect />} />
      <Route path="/practiceComponents/LadderReveal" element={<LadderReveal />} />
      <Route path="/practiceComponents/ContentReveal" element={<ContentReveal />} />
      {/* <Route path="/practiceComponents/TextPin" element={<TextPin />} /> */}
      <Route path="/practiceComponents/Loader" element={<Loader />} />


    </Routes>
    </div>
  );
}
