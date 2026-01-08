
import React from 'react';
import { CheckCircle2, RefreshCw, CloudUpload, AlertCircle } from 'lucide-react';
import { SyncStatus } from '../types';

interface StatusBadgeProps {
  status: SyncStatus;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  switch (status) {
    case SyncStatus.SYNCED:
      return (
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-green-100 text-green-700">
          <CheckCircle2 className="size-3.5 fill-green-700/20" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Sincronizado</span>
        </div>
      );
    case SyncStatus.SYNCING:
      return (
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700">
          <RefreshCw className="size-3.5 animate-spin" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Sincronizando</span>
        </div>
      );
    case SyncStatus.PENDING:
      return (
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
          <CloudUpload className="size-3.5" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Pendiente</span>
        </div>
      );
    case SyncStatus.ERROR:
      return (
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-100 text-red-700">
          <AlertCircle className="size-3.5" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Error Sincr.</span>
        </div>
      );
    default:
      return null;
  }
};

export default StatusBadge;
