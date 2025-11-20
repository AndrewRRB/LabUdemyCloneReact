// components/TrustedCompanies.jsx

import React from 'react';

const TrustedCompanies = ({ companies }) => {
    return (
        <section className="trusted-companies-section">
            <h3>Trusted by the best</h3>
            <p>Leading companies use the same courses to help their employees stay ahead.</p>
            <div className="company-logos">
                {companies.map(company => (
                    <div key={company.id} className="company-logo-item">
                        {company.image} {/* Displaying the logo placeholder */}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TrustedCompanies;