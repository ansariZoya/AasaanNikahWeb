"use client";

import dynamic from 'next/dynamic';

// Dynamically import the App component with no SSR
const App = dynamic(() => import('../App'), { 
  ssr: false 
});

export default function MatrimonyPreview() {
  return (
    <div className="min-h-screen">
      <App />
    </div>
  );
}