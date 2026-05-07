"use client";

import { useEffect, useState } from "react";
import { Download, Search, Filter } from "lucide-react";

export default function AuditTrailView() {
  const [actions, setActions] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/actions').then(res => res.json()).then(data => setActions(data));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1">Audit Trail</h1>
          <p className="text-foreground/60">Immutable, cryptographically verifiable log of all agent actions.</p>
        </div>
        <button className="flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/10 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          <Download className="w-4 h-4" />
          Export Evidence
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
          <input
            type="text"
            placeholder="Search by event ID, agent, or tool..."
            className="w-full bg-white/5 border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-border rounded-lg text-sm hover:bg-white/10 transition-colors">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 border-b border-border">
            <tr>
              <th className="px-6 py-4 font-medium text-foreground/70">Event ID / Hash</th>
              <th className="px-6 py-4 font-medium text-foreground/70">Timestamp (UTC)</th>
              <th className="px-6 py-4 font-medium text-foreground/70">Agent</th>
              <th className="px-6 py-4 font-medium text-foreground/70">Action / Tool</th>
              <th className="px-6 py-4 font-medium text-foreground/70">Decision</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {actions.map((action) => (
              <tr key={action.event_id} className="hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4 font-mono text-xs text-foreground/50 max-w-[150px] truncate">
                  {action.event_id}
                </td>
                <td className="px-6 py-4 font-mono text-xs text-foreground/70">
                  {new Date(action.timestamp).toISOString()}
                </td>
                <td className="px-6 py-4 font-medium text-brand-400">
                  {action.agent_name}
                </td>
                <td className="px-6 py-4 font-mono text-xs text-foreground">
                  {action.tool_name}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                    action.decision === 'GRANT' ? 'bg-brand-500/10 text-brand-400 border-brand-500/20' :
                    action.decision === 'DENY' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                    'bg-orange-500/10 text-orange-400 border-orange-500/20'
                  }`}>
                    {action.decision}
                  </span>
                </td>
              </tr>
            ))}
            {actions.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-foreground/50">
                  No events found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}