// src/components/Categories.jsx

import React from 'react';

const Categories = ({ categories }) => {
    // FIX: Add a defensive check to prevent crashing if the 'categories' prop is undefined or null
    if (!categories || categories.length === 0) {
        // This stops the component from crashing the app if the data fails to load
        return null;
    }

    return (
        <section className="categories-section container">
            <h2>A broad selection of courses</h2>
            <p>Choose from 250,000 online video courses with new additions published every month.</p>
            <div className="category-tabs">
                {categories.map((category, index) => {
                    // It's good practice to ensure the necessary properties exist before using them
                    if (!category || !category.id) {
                        return null; // Skip this item if it's invalid
                    }

                    // Ensure all keys (id, href, label) are accessed correctly
                    return (
                        <a 
                            key={category.id} 
                            href={category.href || '#'} // Use a fallback href just in case
                            className={index === 0 ? 'active' : ''}
                        >
                            {category.label}
                        </a>
                    );
                })}
            </div>
            {/* The actual course content for the active tab would go here */}
        </section>
    );
};

export default Categories;