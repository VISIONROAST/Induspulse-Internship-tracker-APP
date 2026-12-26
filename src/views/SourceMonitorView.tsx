import React, { useState, useEffect } from 'react';
import {
  Activity,
  RefreshCw,
  AlertTriangle,
  XCircle,
  Play,
  Terminal,
  Database,
} from 'lucide-react';
import { DataSource, IngestionLog } from '../types';
import { api } from '../api';

interface SourceMonitorViewProps {
  sources: DataSource[];
  onRefreshSources: () => void;
  onTriggerSync: (sourceId?: string) => void;
  isIngesting: boolean;
}

export const SourceMonitorView: React.FC<SourceMonitorViewProps> = ({
  sources,
  onRefreshSources,
  onTriggerSync,
  isIngesting,
}) => {
  const [logs, setLogs] = useState<IngestionLog[]>([]);
  const [loadingLogs, setLoadingLogs] = useState(false);

  const fetchLogs = async () => {
    setLoadingLogs(true);
    try {
      const data = await api.getLogs(50);
      setLogs(data);
    } catch (e) {
      console.error('Logs fetch error:', e);
    } finally {
      setLoadingLogs(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handleToggle = async (id: string, currentEnabled: boolean) => {
    try {
      await api.toggleSource(id, !currentEnabled);
      onRefreshSources();
    } catch (e) {
      console.error('Failed to toggle source:', e);
    }
  };

  const getHealthBadge = (health: string) => {
    switch (health) {
      case 'HEALTHY':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
            Healthy
          </span>
        );
      case 'WARNING':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
            <AlertTriangle className="w-3 h-3 text-amber-600" />
            Warning
          </span>
        );
      case 'FAILED':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-rose-50 text-rose-800 border border-rose-200">
            <XCircle className="w-3 h-3 text-rose-600" />
            Failed
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-xs">
                <Activity className="w-5 h-5" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">
                Data Source Health & Pipeline Monitor
              </h1>
            </div>
            <p className="text-xs text-slate-600">
              Monitoring verified RSS discovery channels, company career portals, and live search connectors.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => onTriggerSync()}
              disabled={isIngesting}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition disabled:opacity-50 shadow-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isIngesting ? 'animate-spin' : ''}`} />
              <span>{isIngesting ? 'Ingesting Pipeline...' : 'Run Pipeline Now'}</span>
            </button>

            <button
              onClick={fetchLogs}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium transition"
            >
              Refresh Logs
            </button>
          </div>
        </div>

        {/* Aggregate Pipeline Metrics */}
        <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <div className="text-slate-500 uppercase font-medium text-[11px]">Registered Sources</div>
            <div className="text-xl font-bold text-slate-900 mt-0.5">{sources.length}</div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <div className="text-slate-500 uppercase font-medium text-[11px]">Active & Scanning</div>
            <div className="text-xl font-bold text-emerald-700 mt-0.5">
              {sources.filter((s) => s.enabled).length}
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <div className="text-slate-500 uppercase font-medium text-[11px]">Discovered Items</div>
            <div className="text-xl font-bold text-orange-600 mt-0.5">
              {sources.reduce((acc, s) => acc + (s.recordsDiscovered || 0), 0)}
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <div className="text-slate-500 uppercase font-medium text-[11px]">Added to Database</div>
            <div className="text-xl font-bold text-slate-900 mt-0.5">
              {sources.reduce((acc, s) => acc + (s.recordsAdded || 0), 0)}
            </div>
          </div>
        </div>
      </div>

      {/* Sources Data Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-orange-500" />
            <span className="font-bold text-slate-900 text-xs uppercase tracking-wider">
              Data Ingestion Connectors ({sources.length})
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-600 uppercase text-[11px] font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Source Name</th>
                <th className="p-3.5">Type</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5">Health</th>
                <th className="p-3.5">Discovered / Added</th>
                <th className="p-3.5">Last Scan</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sources.map((src) => (
                <tr key={src.id} className="hover:bg-slate-50 transition">
                  <td className="p-3.5">
                    <div className="font-bold text-slate-900">{src.name}</div>
                    <div className="text-slate-400 text-[11px] truncate max-w-xs">{src.feedUrl}</div>
                  </td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-medium uppercase">
                      {src.type}
                    </span>
                  </td>
                  <td className="p-3.5 text-slate-700 font-medium">{src.category}</td>
                  <td className="p-3.5">{getHealthBadge(src.health)}</td>
                  <td className="p-3.5 text-slate-700">
                    <span className="text-orange-600 font-bold">{src.recordsDiscovered}</span> /{' '}
                    <span className="text-emerald-700 font-bold">{src.recordsAdded}</span>
                  </td>
                  <td className="p-3.5 text-slate-500 text-xs">
                    {src.lastFetchedAt ? new Date(src.lastFetchedAt).toLocaleTimeString() : 'Pending'}
                  </td>
                  <td className="p-3.5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onTriggerSync(src.id)}
                        disabled={isIngesting}
                        title="Scan this source now"
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-orange-50 text-slate-700 hover:text-orange-600 transition"
                      >
                        <Play className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleToggle(src.id, src.enabled)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition border ${
                          src.enabled
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-rose-50 hover:text-rose-800 hover:border-rose-200'
                            : 'bg-slate-100 text-slate-500 border-slate-200 hover:text-slate-900'
                        }`}
                      >
                        {src.enabled ? 'Enabled' : 'Disabled'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ingestion Logs Console */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-orange-500" />
            <span className="font-bold text-slate-900 text-xs uppercase tracking-wider">
              Pipeline Execution Logs ({logs.length})
            </span>
          </div>

          <button
            onClick={fetchLogs}
            disabled={loadingLogs}
            className="text-xs text-orange-600 font-semibold hover:underline flex items-center gap-1"
          >
            <RefreshCw className={`w-3 h-3 ${loadingLogs ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        <div className="p-4 max-h-80 overflow-y-auto bg-slate-50/50 text-xs space-y-2">
          {logs.length === 0 ? (
            <div className="text-slate-400 py-4 text-center">No logs recorded yet.</div>
          ) : (
            logs.map((log) => {
              const isSuccess = log.status === 'SUCCESS';
              const isError = log.status === 'ERROR';
              return (
                <div
                  key={log.id}
                  className="p-3 rounded-xl bg-white border border-slate-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        isSuccess
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : isError
                          ? 'bg-rose-50 text-rose-800 border border-rose-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {log.status}
                    </span>

                    <span className="text-slate-800 font-bold">{log.sourceName}:</span>
                    <span className="text-slate-700">{log.message}</span>
                  </div>

                  <div className="text-slate-400 text-[11px] shrink-0">
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
