# Web Scraper Dashboard

This project is a web scraper dashboard built with React.js, utilizing TailwindCSS for styling and shadcn/ui or Material-UI for UI components. The dashboard allows users to manage and monitor web scraping tasks efficiently.

## Features

- **Dashboard**: View statistics and the status of scraping jobs.
- **Scraper Configuration**: Add and configure scraping options.
- **Multi-URL Input**: Input multiple URLs for scraping with real-time validation.
- **File Upload**: Upload files containing URLs for batch processing.
- **Status Monitoring**: Monitor the status of scraping jobs (Queued, Processing, Completed, Failed).
- **Settings**: Configure application settings.

## Project Structure

```
web-scraper-dashboard
├── public
│   └── index.html
├── src
│   ├── components
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── ScraperTable.tsx
│   │   ├── ScraperForm.tsx
│   │   ├── DashboardStats.tsx
│   │   └── Loader.tsx
│   ├── pages
│   │   ├── Dashboard.tsx
│   │   ├── Scrapers.tsx
│   │   ├── AddScraper.tsx
│   │   └── Settings.tsx
│   ├── styles
│   │   └── tailwind.css
│   ├── App.tsx
│   ├── index.tsx
│   └── types
│       └── index.ts
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd web-scraper-dashboard
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Run the application**:
   ```
   npm start
   ```

4. **Open your browser** and navigate to `http://localhost:3000` to view the dashboard.

## Technologies Used

- React.js
- TailwindCSS
- TypeScript
- shadcn/ui or Material-UI

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.