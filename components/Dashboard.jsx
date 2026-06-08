import React from 'react';
import Calendar from './Calendar';
import VideoCall from './VideoCall';
import DocumentChamber from './DocumentChamber';
import { Layers } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50/50 text-gray-900">
      {/* Header element as requested */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold">
              N
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Nexus Collaboration Hub
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-semibold">
              Frontend Intern Panel
            </span>
          </div>
        </div>
      </header>

      {/* Main Grid Workspace */}
      <main className="max-w-7xl mx-auto p-4 lg:p-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Calendar Scheduling */}
          <div className="lg:col-span-2 space-y-8">
            <Calendar />
          </div>

          {/* Right Column: Video Call and Docs */}
          <div className="space-y-8">
            <VideoCall />
            <DocumentChamber />
          </div>

        </div>
      </main>
    </div>
  );
}