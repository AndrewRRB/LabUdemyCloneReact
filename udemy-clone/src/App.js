// App.jsx

import React from 'react';
import { HERO_CONTENT, FEATURED_COURSES_DATA, TRUSTED_COMPANIES, CATEGORIES, NAV_LINKS } from './data';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedCourses from './components/FeaturedCourses';
import TrustedCompanies from './components/TrustedCompanies';
import './App.css'; // Import your main styles

function App() {
  return (
    <div className="udemy-clone">
      <Header navLinks={NAV_LINKS} categories={CATEGORIES} />
      <main>
        <h1>CONTENT CHECK</h1> {/* <-- Add this simple text element */}
         <Hero content={HERO_CONTENT} /> 
         <Categories categories={CATEGORIES} /> 
         <FeaturedCourses courses={FEATURED_COURSES_DATA} /> 
         <TrustedCompanies companies={TRUSTED_COMPANIES} /> 
      </main>
    </div>
  );
}

export default App;