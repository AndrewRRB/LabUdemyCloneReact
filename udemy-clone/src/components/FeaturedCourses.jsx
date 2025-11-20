// src/components/FeaturedCourses.jsx

import React from 'react';

// A simple component for a single course card
const CourseCard = ({ course }) => {
    return (
        <div className="course-card">
            <div className="course-image-container">
                {course.image} {/* Placeholder for the image */}
            </div>
            <h3 className="course-title">{course.title}</h3>
            <p className="course-instructor">{course.instructor}</p>
            <div className="course-rating">
                <span className="rating-value">{course.rating}</span>
                {/* Placeholder for star icons */}
                <span className="rating-stars">★★★★☆</span> 
                <span className="review-count">({course.reviews.toLocaleString()})</span>
            </div>
            <p className="course-price">{course.price}</p>
            {course.bestSeller && <span className="badge">Bestseller</span>}
        </div>
    );
};

const FeaturedCourses = ({ courses }) => {
    // Check if courses array exists before trying to map
    if (!courses || courses.length === 0) {
        return null; // Return nothing if data is missing or empty
    }
    
    return (
        <section className="featured-courses-section container">
            {/* ... static content ... */}
            
            <div className="course-grid">
                {/* V E R I F Y: 
                1. 'courses' is the correct prop name.
                2. 'course.id' exists for the key.
                */}
                {courses.map(course => (
                    <CourseCard key={course.id} course={course} />
                ))}
            </div>
        </section>
    );
};

export default FeaturedCourses;