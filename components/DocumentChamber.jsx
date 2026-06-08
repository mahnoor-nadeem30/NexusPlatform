import React, { useState } from 'react';
import { FileText, Upload, CheckSquare } from 'lucide-react';

export default function DocumentChamber() {
  const [docs, setDocs] = useState([
    { id: 1, name: "Nexus_Term_Sheet.pdf", status: "In Review" },
    { id: 2, name: "Founder_Agreement.pdf", status: "Signed" }
  ]);
  const [signed, setSigned] = useState(false);

  const handleUploadMock = () => {
    const newDoc = {
      id: Date.now(),
      name: "Uploaded_Proposal_Doc.pdf",
      status: "Draft"
    };
    setDocs([...docs, newDoc]);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="w-6 h-6 text-indigo-600" />
        <h2 className="text-xl font-bold text-gray-800">Document Processing Chamber</h2>
      </div>

      {/* Upload area */}
      <div onClick={handleUploadMock} className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center cursor-pointer hover:bg-gray-50 transition mb-6">
        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
        <p className="text-sm font-medium text-gray-700">Click to upload Deal/Contract PDF</p>
        <p className="text-xs text-gray-400 mt-1">Mock upload feature for frontend</p>
      </div>

      {/* Document List */}
      <div className="space-y-3 mb-6">
        {docs.map(doc => (
          <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-500" />
              <span className="text-sm font-medium text-gray-700">{doc.name}</span>
            </div>
            <span className={`text-xs px-2 py-1 rounded font-semibold ${
              doc.status === 'Signed' ? 'bg-green-100 text-green-800' : 
              doc.status === 'In Review' ? 'bg-blue-100 text-blue-800' : 'bg-gray-200 text-gray-800'
            }`}>
              {doc.status}
            </span>
          </div>
        ))}
      </div>

      {/* E-Signature Pad Mockup */}
      <div className="border border-gray-100 p-4 rounded-xl bg-gray-50">
        <h4 className="text-sm font-bold text-gray-700 mb-2 flex items-center gap-1">
          <CheckSquare className="w-4 h-4 text-indigo-600" /> Quick E-Signature Mockup
        </h4>
        <div className="w-full h-24 bg-white border rounded-lg flex items-center justify-center relative overflow-hidden">
          {signed ? (
            <span className="font-serif text-2xl italic text-indigo-800 tracking-wider transform -rotate-3 select-none">
              Nexus Partnership Signed
            </span>
          ) : (
            <span className="text-xs text-gray-400">Click the button below to sign legally</span>
          )}
        </div>
        <button 
          onClick={() => setSigned(!signed)} 
          className={`w-full mt-3 py-2 text-sm font-semibold rounded-lg text-white transition ${signed ? 'bg-red-500 hover:bg-red-600' : 'bg-green-600 hover:bg-green-700'}`}
        >
          {signed ? "Clear Signature" : "Draw Digital Signature"}
        </button>
      </div>
    </div>
  );
}