import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Plus, Check, X } from 'lucide-react';

export default function Calendar() {
  const [meetings, setMeetings] = useState([
    { id: 1, title: "Seed Funding Discussion", date: "2026-06-10", time: "10:00 AM", status: "Confirmed", party: "Zaman (Investor)" },
    { id: 2, title: "Tech Stack Review", date: "2026-06-12", time: "03:00 PM", status: "Pending", party: "Ayesha (Entrepreneur)" }
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');

  const handleAddMeeting = (e) => {
    e.preventDefault();
    if (!newTitle || !newDate || !newTime) return;
    
    const newMeet = {
      id: Date.now(),
      title: newTitle,
      date: newDate,
      time: newTime,
      status: "Pending",
      party: "New Connection"
    };
    setMeetings([...meetings, newMeet]);
    setNewTitle('');
    setNewDate('');
    setNewTime('');
  };

  const updateStatus = (id, newStatus) => {
    setMeetings(meetings.map(m => m.id === id ? { ...m, status: newStatus } : m));
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-6">
        <CalendarIcon className="w-6 h-6 text-indigo-600" />
        <h2 className="text-xl font-bold text-gray-800">Nexus Meeting Scheduler</h2>
      </div>

      {/* Form to Add Slot */}
      <form onSubmit={handleAddMeeting} className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6 bg-gray-50 p-4 rounded-xl">
        <input 
          type="text" placeholder="Meeting Title" value={newTitle} 
          onChange={(e) => setNewTitle(e.target.value)}
          className="p-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input 
          type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)}
          className="p-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input 
          type="time" value={newTime} onChange={(e) => setNewTime(e.target.value)}
          className="p-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 flex items-center justify-center gap-1">
          <Plus className="w-4 h-4" /> Book Slot
        </button>
      </form>

      {/* Meetings List */}
      <div className="space-y-3">
        {meetings.map((meeting) => (
          <div key={meeting.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-xl hover:shadow-sm transition">
            <div>
              <h4 className="font-semibold text-gray-800">{meeting.title}</h4>
              <p className="text-xs text-gray-500">With: {meeting.party}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                <span className="flex items-center gap-1"><CalendarIcon className="w-4 h-4 text-gray-400" /> {meeting.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-gray-400" /> {meeting.time}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3 mt-3 sm:mt-0">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                meeting.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 
                meeting.status === 'Declined' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
              }`}>
                {meeting.status}
              </span>
              
              {meeting.status === 'Pending' && (
                <div className="flex gap-1">
                  <button onClick={() => updateStatus(meeting.id, 'Confirmed')} className="p-1 bg-green-500 text-white rounded hover:bg-green-600"><Check className="w-4 h-4" /></button>
                  <button onClick={() => updateStatus(meeting.id, 'Declined')} className="p-1 bg-red-500 text-white rounded hover:bg-red-600"><X className="w-4 h-4" /></button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}