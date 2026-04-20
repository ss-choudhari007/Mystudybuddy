import React from 'react';
import Navbar from './Navbar';

export default function PageWrapper({ children }) {
  return (
    <div className="flex min-h-screen bg-background">
      <Navbar />
      <main className="flex-1 ml-64 p-8 overflow-y-auto h-screen">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
