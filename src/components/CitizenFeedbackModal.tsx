import React, { useState } from 'react';
import { CitizenFeedback } from '../types';
import { 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  ShieldCheck, 
  X,
  FileText,
  UserCheck
} from 'lucide-react';

interface CitizenFeedbackModalProps {
  reports: CitizenFeedback[];
  onSubmitReport: (report: CitizenFeedback) => void;
  onUpdateStatus?: (id: string, newStatus: 'PENDING_REVIEW' | 'VERIFIED' | 'REJECTED') => void;
}

export const CitizenFeedbackView: React.FC<CitizenFeedbackModalProps> = ({
  reports,
  onSubmitReport,
  onUpdateStatus
}) => {
  const [reportType, setReportType] = useState<CitizenFeedback['reportType']>('MISSING_STATION');
  const [stationName, setStationName] = useState('');
  const [stateName, setStateName] = useState('Delhi');
  const [city, setCity] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [operator, setOperator] = useState('');
  const [connectorTypeReported, setConnectorTypeReported] = useState('CCS-2');
  const [description, setDescription] = useState('');
  const [reporterEmail, setReporterEmail] = useState('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stationName.trim() || !city.trim() || !description.trim()) {
      return;
    }

    const newReport: CitizenFeedback = {
      id: `report-${Date.now()}`,
      timestamp: new Date().toISOString(),
      reportType,
      stationName,
      state: stateName,
      city,
      latitude: latitude ? parseFloat(latitude) : undefined,
      longitude: longitude ? parseFloat(longitude) : undefined,
      operator: operator || undefined,
      connectorTypeReported,
      description,
      reporterEmail: reporterEmail || undefined,
      status: 'PENDING_REVIEW',
      moderationNotes: 'Queued for GIS administrative audit.'
    };

    onSubmitReport(newReport);
    setSubmittedSuccess(true);
    // Reset form
    setStationName('');
    setCity('');
    setLatitude('');
    setLongitude('');
    setDescription('');
    setTimeout(() => setSubmittedSuccess(false), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-300 rounded shadow-xs p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-blue-900 bg-blue-100 px-2 py-0.5 rounded">
              Citizen Reporting & Moderated Audit Trail
            </span>
            <span className="text-xs text-slate-500">Crowdsourced Geodata Validation Framework</span>
          </div>
          <h2 className="text-xl font-black text-[#0f2444] mt-1">
            Citizen EV Infrastructure Feedback & Station Data Correction Portal
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Submit new unmapped charging stations, report incorrect GPS coordinates, or flag closed/defective hardware.
          </p>
        </div>
      </div>

      {/* Moderation Policy Notice */}
      <div className="bg-blue-50 border-l-4 border-blue-900 p-3.5 rounded-r text-xs text-blue-950 space-y-1">
        <div className="font-bold flex items-center space-x-1.5">
          <ShieldCheck className="w-4 h-4 text-blue-800" />
          <span>Integrity & Moderation Safeguards</span>
        </div>
        <p className="leading-relaxed text-blue-900 text-[11px]">
          Public submissions do <strong>NOT automatically overwrite authoritative BEE, MoP, or OSM registry records</strong>. 
          Every report enters a transparent moderation queue with timestamp and audit status, verified by our geospatial data team before merging into the verified map layer.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left Form: Submit Report (2 Cols) */}
        <div className="lg:col-span-2 bg-white border border-slate-300 rounded shadow-xs p-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 pb-2 border-b border-slate-200 flex items-center space-x-1.5">
            <Send className="w-3.5 h-3.5 text-blue-900" />
            <span>Submit Data Correction or New Station</span>
          </h3>

          {submittedSuccess && (
            <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded text-emerald-900 text-xs flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Report submitted successfully and assigned to the moderation queue!</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Feedback Category:</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value as any)}
                className="w-full p-2 bg-slate-50 border border-slate-300 rounded font-medium"
              >
                <option value="MISSING_STATION">Report Missing / New Charging Station</option>
                <option value="INCORRECT_COORDINATES">Report Incorrect GPS Coordinates</option>
                <option value="STATION_CLOSED">Flag Closed / Inaccessible Station</option>
                <option value="CONNECTOR_FAULT">Report Defective / Changed Connector</option>
                <option value="PRICING_UPDATE">Suggest Tariff / Operator Update</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Station Name / Landmark *</label>
              <input
                type="text"
                required
                placeholder="e.g. HPCL Highway Oasis Fast Hub"
                value={stationName}
                onChange={(e) => setStationName(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-bold text-slate-700 mb-1">State / UT *</label>
                <select
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-300 rounded font-medium"
                >
                  <option value="Delhi">Delhi</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Kerala">Kerala</option>
                  <option value="Telangana">Telangana</option>
                  <option value="Haryana">Haryana</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">City / District *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Pune"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Latitude (approx)</label>
                <input
                  type="number"
                  step="0.0001"
                  placeholder="e.g. 18.5204"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Longitude (approx)</label>
                <input
                  type="number"
                  step="0.0001"
                  placeholder="e.g. 73.8567"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Operator (if known)</label>
                <input
                  type="text"
                  placeholder="e.g. Tata Power / Statiq"
                  value={operator}
                  onChange={(e) => setOperator(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Connector Type</label>
                <select
                  value={connectorTypeReported}
                  onChange={(e) => setConnectorTypeReported(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-300 rounded font-medium"
                >
                  <option value="CCS-2">CCS-2 (Fast DC)</option>
                  <option value="Type 2 AC">Type 2 AC (Fast AC)</option>
                  <option value="Bharat DC-001">Bharat DC-001 (15 kW)</option>
                  <option value="Bharat AC-001">Bharat AC-001 (10 kW)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Detailed Correction Notes *</label>
              <textarea
                required
                rows={3}
                placeholder="Explain the correction or describe station location, physical access, or operational hours..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Your Email (Optional, for audit update)</label>
              <input
                type="email"
                placeholder="citizen@domain.in"
                value={reporterEmail}
                onChange={(e) => setReporterEmail(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-[#1b365d] hover:bg-[#0f2444] text-white font-bold rounded shadow-xs transition-colors flex items-center justify-center space-x-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit to Moderation Queue</span>
            </button>
          </form>
        </div>

        {/* Right Table: Moderation Queue & Audit Trail (3 Cols) */}
        <div className="lg:col-span-3 bg-white border border-slate-300 rounded shadow-xs overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Public Feedback Submissions & Audit Log ({reports.length})
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Audit trail with verification timestamps and moderator determinations.
              </p>
            </div>
            <span className="text-[10px] font-mono bg-blue-100 text-blue-900 font-bold px-2 py-0.5 rounded">
              Audit Node: Central
            </span>
          </div>

          <div className="overflow-x-auto flex-grow">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-300 text-slate-700 font-bold uppercase text-[10px] tracking-wider">
                  <th className="py-2.5 px-3">Date (IST)</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Station & Location</th>
                  <th className="py-2.5 px-3">Notes</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {reports.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-3 font-mono text-[11px] text-slate-600 whitespace-nowrap">
                      {new Date(r.timestamp).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="font-bold text-slate-800 text-[10px] uppercase block">
                        {r.reportType.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">
                      <strong className="text-slate-900 block">{r.stationName}</strong>
                      <span className="text-[10px] text-slate-500">{r.city}, {r.state}</span>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 max-w-xs truncate text-[11px]" title={r.description}>
                      {r.description}
                    </td>
                    <td className="py-2.5 px-3 text-center whitespace-nowrap">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        r.status === 'VERIFIED' ? 'bg-emerald-100 text-emerald-800' :
                        r.status === 'PENDING_REVIEW' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {r.status.replace(/_/g, ' ')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
