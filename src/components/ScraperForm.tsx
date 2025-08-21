import React, { useState } from 'react';

const ScraperForm: React.FC = () => {
    const [urls, setUrls] = useState<string>('');
    const [file, setFile] = useState<File | null>(null);
    const [error, setError] = useState<string>('');

    const handleUrlChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setUrls(e.target.value);
        setError('');
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            setError('');
        }
    };

    const validateUrls = () => {
        const urlArray = urls.split('\n').filter(url => url.trim() !== '');
        const invalidUrls = urlArray.filter(url => !/^https?:\/\/.+/.test(url));
        if (invalidUrls.length > 0) {
            setError('Some URLs are invalid. Please check and try again.');
            return false;
        }
        return true;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateUrls()) {
            // Handle form submission logic here
            console.log('URLs:', urls.split('\n'));
            console.log('File:', file);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="p-4 bg-white rounded shadow-md">
            <h2 className="text-xl font-semibold mb-4">Add URLs for Scraping</h2>
            <textarea
                value={urls}
                onChange={handleUrlChange}
                placeholder="Enter URLs, one per line"
                className="w-full p-2 border border-gray-300 rounded mb-4"
                rows={5}
            />
            <input
                type="file"
                onChange={handleFileChange}
                className="mb-4"
            />
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <button
                type="submit"
                className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
            >
                Submit
            </button>
        </form>
    );
};

export default ScraperForm;