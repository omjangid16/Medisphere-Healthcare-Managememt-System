import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, Download, Upload, Search, Plus, Trash2, 
  CheckCircle2, AlertCircle, FilePlus, X, Filter 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Reports = () => {
  const { user, addNotification, speakText, t } = useApp();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  
  // Upload modal state
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newReportName, setNewReportName] = useState('');
  const [newReportType, setNewReportType] = useState('Lab Report');
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const API_URL = 'http://localhost:8000/api';

  const fetchReports = async () => {
    if (!user?.email) return;
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/reports.php?email=${encodeURIComponent(user.email)}`);
      const data = await response.json();
      if (data.success) {
        setReports(data.reports);
      }
    } catch (error) {
      console.error("Error fetching reports:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, [user]);

  // Drag handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFileName(e.dataTransfer.files[0].name);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFileName(e.target.files[0].name);
    }
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!newReportName || !user?.email) return;

    setIsSubmitting(true);
    try {
      const response = await fetch(`${API_URL}/reports.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: user.email,
          name: newReportName,
          type: newReportType,
          file_data: uploadedFileName || null
        })
      });
      const data = await response.json();
      if (data.success) {
        addNotification('report', `Successfully uploaded report: ${newReportName}`);
        speakText(`Uploaded report ${newReportName}`);
        setShowUploadModal(false);
        setNewReportName('');
        setUploadedFileName('');
        fetchReports();
      } else {
        alert(data.message || "Failed to upload report");
      }
    } catch (error) {
      console.error("Error uploading report:", error);
      alert("Error connecting to upload API.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownload = (reportName) => {
    addNotification('report', `Downloading report: ${reportName}.pdf`);
    speakText(`Downloading ${reportName}`);
    alert(`Mock File Download: ${reportName}.pdf has been saved to your downloads.`);
  };

  // Filtered reports
  const filteredReports = reports.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          r.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'All' || r.type === selectedType;
    return matchesSearch && matchesType;
  });

  const reportTypes = ['All', 'Lab Report', 'Radiology', 'Vaccination', 'Prescription', 'Other'];

  return (
    <div className="relative text-left min-h-screen">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">Medical Records & Reports</h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-0.5">Securely store, view and manage your clinic health files</p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary/95 text-white flex items-center gap-2 text-xs font-bold shadow-md cursor-pointer transition-all"
        >
          <Plus size={16} />
          <span>Upload Record</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <GlassCard className="p-4 border border-white/20 mb-6 flex flex-col md:flex-row gap-4 justify-between items-center" animate={true} delay={0.05}>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search reports by name or type..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-white/50 dark:bg-slate-950/20 border border-slate-200 dark:border-slate-800 outline-none text-slate-700 dark:text-slate-200 focus:border-primary dark:focus:border-secondary transition-all"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto justify-start md:justify-end">
          {reportTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wide uppercase transition-all cursor-pointer ${
                selectedType === type
                  ? 'bg-[#0F4C81] text-white shadow-sm'
                  : 'bg-white/40 dark:bg-slate-950/10 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/40 border border-slate-200/40 dark:border-slate-800/40'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Reports Listing */}
      {loading ? (
        <div className="flex justify-center items-center py-16">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filteredReports.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredReports.map((report, idx) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
              >
                <GlassCard hoverLift={true} className="p-5 border border-white/20 flex flex-col justify-between h-44 relative group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-full blur-xl pointer-events-none" />
                  
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary dark:bg-secondary/10 dark:text-secondary flex items-center justify-center">
                        <FileText size={18} />
                      </div>
                      <span className="text-[9px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-900/60 px-2 py-0.5 rounded text-slate-500">
                        {report.type}
                      </span>
                    </div>

                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-snug line-clamp-2">
                      {report.name}
                    </h4>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-200/50 dark:border-slate-800/40 mt-4 pt-3">
                    <span className="text-[10px] text-slate-400 font-semibold">{report.date_logged}</span>
                    <button
                      onClick={() => handleDownload(report.name)}
                      className="flex items-center gap-1 text-[10px] font-bold text-primary dark:text-[#4FD1C5] hover:underline cursor-pointer"
                    >
                      <Download size={12} />
                      <span>Download</span>
                    </button>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <GlassCard className="p-12 text-center border border-dashed border-slate-200 dark:border-slate-800 bg-white/10" animate={true}>
          <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800/60 flex items-center justify-center mx-auto mb-4 text-slate-400">
            <FileText size={22} />
          </div>
          <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300">No medical reports found</h4>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 max-w-sm mx-auto">
            Try adjusting your search criteria, selecting another filter, or upload a new record file to start.
          </p>
        </GlassCard>
      )}

      {/* Upload Record Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-[99999] flex items-center justify-center p-4 text-left"
          >
            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800"
            >
              <div className="flex justify-between items-center pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary dark:bg-secondary/10 dark:text-secondary flex items-center justify-center">
                    <FilePlus size={16} />
                  </div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Upload New Medical Record</h3>
                </div>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/40 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleUploadSubmit} className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase block mb-1">Document Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Yearly Blood Examination, Dental Checkup"
                    value={newReportName}
                    onChange={(e) => setNewReportName(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 outline-none text-slate-700 dark:text-slate-200 focus:border-primary transition-all"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase block mb-1">Document Type</label>
                  <select
                    value={newReportType}
                    onChange={(e) => setNewReportType(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 outline-none text-slate-700 dark:text-slate-200 focus:border-primary transition-all"
                  >
                    <option value="Lab Report">Lab Report</option>
                    <option value="Radiology">Radiology (X-Ray, MRI)</option>
                    <option value="Vaccination">Vaccination Card</option>
                    <option value="Prescription">Doctor Prescription</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Drag and Drop Zone */}
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-2xl p-6 text-center transition-colors relative ${
                    dragActive 
                      ? 'border-primary bg-primary/5' 
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-950/20'
                  }`}
                >
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <label htmlFor="file-upload" className="cursor-pointer block">
                    <Upload className="mx-auto text-slate-400 mb-2" size={24} />
                    {uploadedFileName ? (
                      <div className="flex items-center justify-center gap-1.5">
                        <CheckCircle2 className="text-emerald-500" size={14} />
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300 line-clamp-1">{uploadedFileName}</span>
                      </div>
                    ) : (
                      <>
                        <p className="text-xs font-bold text-slate-600 dark:text-slate-300">Drag & Drop file or click to browse</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">Supports PDF, JPG, PNG up to 10MB</p>
                      </>
                    )}
                  </label>
                </div>

                <div className="flex gap-3 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setShowUploadModal(false)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-500 cursor-pointer transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting || !newReportName}
                    className="px-5 py-2.5 rounded-xl bg-[#0F4C81] text-white text-xs font-bold shadow hover:bg-[#135c98] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Uploading...' : 'Save Record'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Reports;
