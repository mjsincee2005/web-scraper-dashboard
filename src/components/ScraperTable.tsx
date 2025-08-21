import React from 'react';

const ScraperTable: React.FC = () => {
    const [scrapers, setScrapers] = React.useState([
        { id: 1, url: 'https://example.com', status: 'Queued' },
        { id: 2, url: 'https://example.org', status: 'Processing' },
        { id: 3, url: 'https://example.net', status: 'Completed' },
        { id: 4, url: 'https://example.edu', status: 'Failed' },
    ]);

    const rerunScraper = (id: number) => {
        // Logic to re-run the scraper job
        console.log(`Re-running scraper with ID: ${id}`);
    };

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full bg-white">
                <thead>
                    <tr>
                        <th className="py-2 px-4 border-b">URL</th>
                        <th className="py-2 px-4 border-b">Status</th>
                        <th className="py-2 px-4 border-b">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {scrapers.map(scraper => (
                        <tr key={scraper.id}>
                            <td className="py-2 px-4 border-b">{scraper.url}</td>
                            <td className="py-2 px-4 border-b">{scraper.status}</td>
                            <td className="py-2 px-4 border-b">
                                <button
                                    className="text-blue-500 hover:underline"
                                    onClick={() => rerunScraper(scraper.id)}
                                >
                                    Re-run
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ScraperTable;