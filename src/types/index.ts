export interface Scraper {
    id: string;
    url: string;
    status: 'Queued' | 'Processing' | 'Completed' | 'Failed';
    createdAt: Date;
    updatedAt: Date;
}

export interface DashboardStats {
    totalUrlsProcessed: number;
    successRate: number;
    popularDomains: string[];
}

export interface ScraperFormInput {
    urls: string[];
    file?: File;
}

export interface Settings {
    theme: 'light' | 'dark';
    notificationEnabled: boolean;
}