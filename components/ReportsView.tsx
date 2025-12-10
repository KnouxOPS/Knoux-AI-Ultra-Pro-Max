import React, { useState } from 'react';
import { Theme, Report } from '../types';
import { FileText, Download, Trash2, Search, Filter, Eye, CheckCircle, XCircle, AlertTriangle, Calendar } from 'lucide-react';

interface ReportsViewProps {
  theme: Theme;
}

export const ReportsView: React.FC<ReportsViewProps> = ({ theme }) => {
  const isDark = theme === 'dark';
  const [searchTerm, setSearchTerm] = useState('');
  
  const [reports, setReports] = useState<Report[]>([
    { id: 'RPT-2024-001', date: '2024-05-15 14:30', source: 'E:\\Photos\\Backup_2023', filesProcessed: 14205, threatsIdentified: 156, duration: '12m 45s', status: 'COMPLETED', size: '2.4 MB' },
    { id: 'RPT-2024-002', date: '2024-05-14 09:15', source: 'E:\\Downloads\\Unsorted', filesProcessed: 543, threatsIdentified: 12, duration: '00m 45s', status: 'COMPLETED', size: '150 KB' },
    { id: 'RPT-2024-003', date: '2024-05-12 18:20', source: 'H:\\External_Drive\\Dump', filesProcessed: 8900, threatsIdentified: 0, duration: '08m 10s', status: 'STOPPED', size: '1.1 MB' },
    { id: 'RPT-2024-004', date: '2024-05-10 11:00', source: 'C:\\Users\\Admin\\Pictures', filesProcessed: 2210, threatsIdentified: 45, duration: '02m 30s', status: 'COMPLETED', size: '560 KB' },
    { id: 'RPT-2024-005', date: '2024-05-08 16:45', source: 'E:\\Private\\Hidden', filesProcessed: 150, threatsIdentified: 89, duration: '00m 20s', status: 'COMPLETED', size: '45 KB' },
    { id: 'RPT-2024-006', date: '2024-05-01 10:10', source: 'D:\\Recovered_Files', filesProcessed: 45000, threatsIdentified: 1205, duration: '45m 12s', status: 'FAILED', size: '8.5 MB' },
  ]);

  const filteredReports = reports.filter(r => 
    r.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.source.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this report? This action cannot be undone.')) {
        setReports(prev => prev.filter(r => r.id !== id));
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
        case 'COMPLETED': return <span className="flex items-center gap-1 text-green-500 bg-green-500/10 px-2 py-1 rounded text-xs font-bold"><CheckCircle className="w-3 h-3" /> Completed</span>;
        case 'STOPPED': return <span className="flex items-center gap-1 text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded text-xs font-bold"><AlertTriangle className="w-3 h-3" /> Stopped</span>;
        case 'FAILED': return <span className="flex items-center gap-1 text-red-500 bg-red-500/10 px-2 py-1 rounded text-xs font-bold"><XCircle className="w-3 h-3" /> Failed</span>;
        default: return null;
    }
  };

  return (
    <div className={`w-full h-full p-8 overflow-y-auto ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
      
      {/* Header */}
      <div className="mb-8 pb-6 border-b border-opacity-20 border-gray-500 flex justify-between items-end">
        <div>
           <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
             <FileText className="w-8 h-8 text-cyan-500" />
             Scan Reports & Audit Logs
           </h2>
           <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
             Review detailed logs of previous scan sessions. Export compliance PDF reports or raw CSV data.
           </p>
        </div>
        <div className="flex gap-3">
            <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
                <Search className="w-4 h-4 text-slate-500" />
                <input 
                    type="text" 
                    placeholder="Search reports..." 
                    className={`bg-transparent text-sm focus:outline-none ${isDark ? 'text-white' : 'text-slate-800'}`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <button className={`p-2 rounded-lg border ${isDark ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' : 'bg-white border-slate-200 hover:bg-slate-50'}`}>
                <Filter className="w-4 h-4 text-slate-500" />
            </button>
        </div>
      </div>

      {/* Reports Table */}
      <div className={`w-full rounded-lg border overflow-hidden ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'}`}>
        <table className="w-full text-left text-sm">
            <thead className={`${isDark ? 'bg-slate-950 text-slate-400' : 'bg-slate-50 text-slate-500'} uppercase font-bold text-xs`}>
                <tr>
                    <th className="px-6 py-4">Report ID</th>
                    <th className="px-6 py-4">Date & Time</th>
                    <th className="px-6 py-4">Source Path</th>
                    <th className="px-6 py-4 text-center">Files</th>
                    <th className="px-6 py-4 text-center">Threats</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-opacity-20 divide-gray-500">
                {filteredReports.map((report) => (
                    <tr key={report.id} className={`transition-colors ${isDark ? 'hover:bg-slate-800/50 divide-slate-800' : 'hover:bg-slate-50 divide-slate-200'}`}>
                        <td className="px-6 py-4 font-mono font-bold text-cyan-500">{report.id}</td>
                        <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-3 h-3 opacity-50" />
                                {report.date}
                            </div>
                        </td>
                        <td className="px-6 py-4 max-w-xs truncate" title={report.source}>
                            {report.source}
                        </td>
                        <td className="px-6 py-4 text-center font-mono">{report.filesProcessed.toLocaleString()}</td>
                        <td className={`px-6 py-4 text-center font-bold ${report.threatsIdentified > 0 ? 'text-red-500' : 'text-green-500'}`}>
                            {report.threatsIdentified}
                        </td>
                        <td className="px-6 py-4">
                            {getStatusBadge(report.status)}
                        </td>
                        <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                                <button className={`p-1.5 rounded hover:bg-opacity-20 hover:bg-cyan-500 text-cyan-500 transition-colors`} title="View Details">
                                    <Eye className="w-4 h-4" />
                                </button>
                                <button className={`p-1.5 rounded hover:bg-opacity-20 hover:bg-blue-500 text-blue-500 transition-colors`} title="Download PDF">
                                    <Download className="w-4 h-4" />
                                </button>
                                <button 
                                    className={`p-1.5 rounded hover:bg-opacity-20 hover:bg-red-500 text-red-500 transition-colors`} 
                                    title="Delete Report"
                                    onClick={() => handleDelete(report.id)}
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        {filteredReports.length === 0 && (
            <div className="p-8 text-center text-slate-500">
                No reports found matching your search.
            </div>
        )}
      </div>

    </div>
  );
};