import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="text-center space-y-6">
        <div className="space-y-4">
          <h1 className="text-9xl font-bold text-blue-500 dark:text-blue-400">
            404
          </h1>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Page not found
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            Sorry, we couldn't find the page you're looking for. Please check the URL or return to the homepage.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={() => window.history.back()}>
            <ArrowLeft size={16} className="mr-2" />
            Go Back
          </Button>
          <Link to="/">
            <Button variant="outline">
              <Home size={16} className="mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
        
        {/* Decorative illustration */}
        <div className="mt-12 opacity-20">
          <svg
            className="mx-auto h-64 w-64 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.034 0-3.9.785-5.291 2.073M6.343 6.343A8.001 8.001 0 0112 3a8.001 8.001 0 015.657 2.343M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default NotFound;