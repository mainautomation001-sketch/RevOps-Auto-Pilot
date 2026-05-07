"use client";

import { useEffect, useState } from "react";
import { Activity, Bot, ShieldAlert, FileCheck2 } from "lucide-react";

export default function DashboardOverview() {
  const [metrics, setMetrics] = useState<any>(null);
  const [actions, setActions] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/stats').then(res => res.json()).then(data => setMetrics(data));
    fetch('/api/actions').then(res => res.json()).then(data => setActions(data.slice(0, 10))); // Get recent 10
  }, []);

  if (!metrics) return <div className="animate-pulse flex space-x-4">Loading metrics...</div>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Overview</h1>
        <p className="text-foreground/60">Enterprise AI agent activity and governance posture.</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="w-5 h-5 text-brand-400" />
            <h3 className="text-sm font-medium text-foreground/70">Total Actions</h3>
          </div>
          <p className="text-3xl font-semibold">{metrics.total_actions.toLocaleString()}</p>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-brand-500">
          <div className="flex items-center gap-3 mb-2">
            <Bot className="w-5 h-5 text-brand-400" />
            <h3 className="text-sm font-medium text-foreground/70">Active Agents</h3>
          </div>
          <p className="text-3xl font-semibold">{metrics.active_agents}</p>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-orange-500">
          <div className="flex items-center gap-3 mb-2">
            <ShieldAlert className="w-5 h-5 text-orange-400" />
            <h3 className="text-sm font-medium text-foreground/70">Anomalies Detected</h3>
          </div>
          <p className="text-3xl font-semibold">{metrics.anomalies_detected}</p>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-blue-500">
          <div className="flex items-center gap-3 mb-2">
            <FileCheck2 className="w-5 h-5 text-blue-400" />
            <h3 className="text-sm font-medium text-foreground/70">Compliance Score</h3>
          </div>
          <p className="text-3xl font-semibold">{metrics.compliance_score}%</p>
        </div>
      </div>

      {/* Recent Activity Feed */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Real-time Activity</h2>
          <div className="flex items-center gap-2 text-sm text-foreground/60">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-500"></span>
            </span>
            Live stream
          </div>
        </div>

        <div className="glass-card overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 border-b border-border">
              <tr>
                <th className="px-6 py-4 font-medium text-foreground/70">Timestamp</th>
                <th className="px-6 py-4 font-medium text-foreground/70">Agent</th>
                <th className="px-6 py-4 font-medium text-foreground/70">Tool Called</th>
                <th className="px-6 py-4 font-medium text-foreground/70">Decision</th>
                <th className="px-6 py-4 font-medium text-foreground/70">Anomaly Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {actions.map((action, i) => (
                <tr key={action.event_id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-foreground/50">
                    {new Date(action.timestamp).toLocaleTimeString()}
                  </td>
                  <td className="px-6 py-4 font-medium">
                    {action.agent_name}
                  </td>
                  <td className="px-6 py-4 font-mono text-xs">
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
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${action.anomaly_score > 0.8 ? 'bg-red-500' : action.anomaly_score > 0.5 ? 'bg-orange-500' : 'bg-brand-500'}`}
                          style={{ width: `${action.anomaly_score * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-foreground/60 font-mono">
                        {action.anomaly_score.toFixed(2)}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}