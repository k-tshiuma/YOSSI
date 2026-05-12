import { motion } from 'motion/react';
import { 
  File, 
  Search, 
  Filter, 
  MoreVertical, 
  Download, 
  Eye, 
  Trash2,
  FileSpreadsheet,
  FileText,
  FileCheck2,
  Plus
} from 'lucide-react';
import { Button } from '../ui/Button';

const FileIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'pdf': return <FileText className="w-5 h-5 text-red-500" />;
    case 'csv': return <FileSpreadsheet className="w-5 h-5 text-green-600" />;
    case 'doc': return <File className="w-5 h-5 text-blue-600" />;
    default: return <FileCheck2 className="w-5 h-5 text-primary" />;
  }
};

export default function Documents() {
  const documents = [
    { name: 'Certificate_of_Incorporation.pdf', type: 'pdf', scope: 'KYC', size: '2.4 MB', date: 'May 10, 2024' },
    { name: 'FY23_Tax_Audit_Report.csv', type: 'csv', scope: 'Financial', size: '1.1 MB', date: 'May 08, 2024' },
    { name: 'Property_Appraisal_Report.pdf', type: 'pdf', scope: 'Asset', size: '8.4 MB', date: 'Apr 24, 2024' },
    { name: 'Board_Resolution_Facility_B.doc', type: 'doc', scope: 'Legal', size: '542 KB', date: 'Apr 12, 2024' },
    { name: 'Monthly_Operating_Statement_Q1.pdf', type: 'pdf', scope: 'Financial', size: '3.2 MB', date: 'Apr 02, 2024' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-primary tracking-tight">Institutional Vault</h1>
          <p className="text-lg text-secondary mt-1">Manage, audit, and organize your compliance documentation.</p>
        </div>
        <Button className="h-12 px-6">
          <Plus className="w-5 h-5" />
          Upload Document
        </Button>
      </header>

      <div className="bg-white border border-outline-variant rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-outline-variant bg-surface-container-low/30 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
            <input 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary/10 focus:border-primary outline-none transition-all"
              placeholder="Search documents by name or category..."
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <button className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 px-4 py-2.5 border border-outline-variant rounded-xl text-sm font-bold text-secondary hover:bg-white transition-all">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 px-4 py-2.5 border border-outline-variant rounded-xl text-sm font-bold text-secondary hover:bg-white transition-all">
              <Download className="w-4 h-4" />
              Bulk Download
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-low/20">
                <th className="px-8 py-4 text-[10px] font-bold text-secondary uppercase tracking-widest">Document Name</th>
                <th className="px-8 py-4 text-[10px] font-bold text-secondary uppercase tracking-widest">Classification</th>
                <th className="px-8 py-4 text-[10px] font-bold text-secondary uppercase tracking-widest">Size</th>
                <th className="px-8 py-4 text-[10px] font-bold text-secondary uppercase tracking-widest">Last Modified</th>
                <th className="px-8 py-4 text-right text-[10px] font-bold text-secondary uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {documents.map((doc, i) => (
                <tr key={i} className="hover:bg-surface-container-low/50 transition-colors group cursor-pointer">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-surface-container-low rounded-lg group-hover:bg-white transition-colors">
                        <FileIcon type={doc.type} />
                      </div>
                      <span className="text-sm font-bold text-primary truncate max-w-xs">{doc.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant text-[10px] font-bold uppercase tracking-wider">
                      {doc.scope}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-xs font-mono text-secondary">{doc.size}</td>
                  <td className="px-8 py-5 text-sm font-medium text-secondary">{doc.date}</td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-white border border-transparent hover:border-outline-variant rounded-lg transition-all" title="View">
                        <Eye className="w-4 h-4 text-secondary" />
                      </button>
                      <button className="p-2 hover:bg-white border border-transparent hover:border-outline-variant rounded-lg transition-all" title="Download">
                        <Download className="w-4 h-4 text-secondary" />
                      </button>
                      <button className="p-2 hover:bg-white border border-transparent hover:border-red-100 rounded-lg transition-all" title="Archive">
                        <Trash2 className="w-4 h-4 text-red-500/70 hover:text-red-600" />
                      </button>
                    </div>
                    <MoreVertical className="w-4 h-4 text-outline group-hover:hidden inline" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-outline-variant bg-surface-container-low/10 flex items-center justify-between">
          <p className="text-xs text-secondary font-medium">Showing 5 of 42 documents</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-outline-variant rounded-xl text-[10px] font-bold uppercase tracking-widest text-outline disabled:opacity-50" disabled>Previous</button>
            <button className="px-4 py-2 border border-outline-variant rounded-xl text-[10px] font-bold uppercase tracking-widest text-primary hover:bg-white">Next</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
