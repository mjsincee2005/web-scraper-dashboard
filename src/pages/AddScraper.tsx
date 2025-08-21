import React from 'react';
import ScraperForm from '../components/ScraperForm';

const AddScraper: React.FC = () => {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Add New Scraper</h1>
            <ScraperForm />
        </div>
    );
};

export default AddScraper;