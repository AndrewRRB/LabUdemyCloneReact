// data.js

export const NAV_LINKS = [
    { id: 1, label: 'Udemy Business', href: '/business' },
    { id: 2, label: 'Teach on Udemy', href: '/teach' },
];

// Part of data.js

export const CATEGORIES = [
    { id: 'python', label: 'Python', href: '/courses/python' },
    { id: 'excel', label: 'Excel', href: 'courses/excel' },
    { id: 'web-development', label: 'Web Development', href: 'courses/web-development' },
    { id: 'javascript', label: 'JavaScript', href: 'courses/javascript' },
    { id: 'data-science', label: 'Data Science', href: 'courses/data-science' },
    { id: 'aws-certification', label: 'AWS Certification', href: 'courses/aws-certification' },
    { id: 'drawing', label: 'Drawing', href: 'courses/drawing' },
];

export const HERO_CONTENT = {
    title: 'Learning that gets you started',
    subtitle: 'Skills for your present (and future). Get started with us.',
    image: '', // Placeholder for the actual hero image
};

export const FEATURED_COURSES_DATA = [
    {
        id: 101,
        image: '',
        title: 'The Web Developer Bootcamp 2024',
        instructor: 'Colt Steele',
        rating: 4.7,
        reviews: 245000,
        price: '$14.99',
        bestSeller: true,
    },
    {
        id: 102,
        image: '',
        title: 'Machine Learning A-Z™: AI, Python & R',
        instructor: 'Kirill Eremenko',
        rating: 4.5,
        reviews: 180000,
        price: '$12.99',
        bestSeller: false,
    },
    {
        id: 103,
        image: '',
        title: 'Design Thinking: From Ambiguity to Empathy',
        instructor: 'IDEO U',
        rating: 4.8,
        reviews: 50000,
        price: '$19.99',
        bestSeller: true,
    },
    // Add more course objects here for a complete section
];

export const TRUSTED_COMPANIES = [
    { id: 201, name: 'Nasdaq Logo', image: '' },
    { id: 202, name: 'Volkswagen Logo', image: '' },
    { id: 203, name: 'Box Logo', image: '' },
    { id: 204, name: 'NetApp Logo', image: '' },
    { id: 205, name: 'Eventbrite Logo', image: '' },
    // Use an actual image tag placeholder for each logo
];
