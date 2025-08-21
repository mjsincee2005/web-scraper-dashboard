import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Scrapers from './pages/Scrapers';
import AddScraper from './pages/AddScraper';
import Settings from './pages/Settings';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col h-screen">
        <Navbar />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 p-4">
            <Switch>
              <Route path="/" exact component={Dashboard} />
              <Route path="/scrapers" component={Scrapers} />
              <Route path="/add-scraper" component={AddScraper} />
              <Route path="/settings" component={Settings} />
            </Switch>
          </main>
        </div>
      </div>
    </Router>
  );
};

export default App;