import React, { useState } from 'react';
import { Video, VideoOff, Mic, MicOff, PhoneOff, Monitor, MonitorOff } from 'lucide-react';

export default function VideoCall() {
  const [inCall, setInCall] = useState(false);
  const [videoOn, setVideoOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [screenShare, setScreenShare] = useState(false);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <Video className="w-6 h-6 text-indigo-600" />
        <h2 className="text-xl font-bold text-gray-800">Nexus Video Chamber (WebRTC Mock)</h2>
      </div>

      <div className="relative flex-1 bg-gray-900 rounded-xl min-h-[250px] flex items-center justify-center text-white overflow-hidden">
        {inCall ? (
          <div className="text-center">
            <div className="w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 animate-pulse">
              N
            </div>
            <p className="text-lg font-medium">Connected with Investor</p>
            <p className="text-xs text-gray-400 mt-1">
              {videoOn ? "📹 Video Active" : "❌ Video Muted"} | {micOn ? "🎙️ Mic Active" : "❌ Mic Muted"}
            </p>
            {screenShare && <p className="text-xs text-green-400 mt-1">🖥️ Sharing Screen...</p>}
          </div>
        ) : (
          <div className="text-center text-gray-400 p-4">
            <p>No active call. Start a call with your connection.</p>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-4 mt-4">
        {inCall ? (
          <>
            <button onClick={() => setVideoOn(!videoOn)} className={`p-3 rounded-full ${videoOn ? 'bg-gray-200 text-gray-800' : 'bg-red-500 text-white'}`}>
              {videoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </button>
            <button onClick={() => setMicOn(!micOn)} className={`p-3 rounded-full ${micOn ? 'bg-gray-200 text-gray-800' : 'bg-red-500 text-white'}`}>
              {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>
            <button onClick={() => setScreenShare(!screenShare)} className={`p-3 rounded-full ${screenShare ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-800'}`}>
              {screenShare ? <MonitorOff className="w-5 h-5" /> : <Monitor className="w-5 h-5" />}
            </button>
            <button onClick={() => setInCall(false)} className="p-3 bg-red-600 text-white rounded-full hover:bg-red-700">
              <PhoneOff className="w-5 h-5" />
            </button>
          </>
        ) : (
          <button onClick={() => setInCall(true)} className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-indigo-700 transition">
            Start Live Pitch Call
          </button>
        )}
      </div>
    </div>
  );
}