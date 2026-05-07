"use client";

import { useEffect, useState } from "react";
import { Plus, Search, MoreVertical } from "lucide-react";

export default function AgentsView() {
  const [agents, setAgents] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/agents').then(res => res.json()).then(data => setAgents(data));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1">Agents</h1>
          <p className="text-foreground/60">Manage AI agent identities and cryptographic credentials.</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          <Plus className="w-4 h-4" />
          Register Agent
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
          <input
            type="text"
            placeholder="Search agents by name or ID..."
            className="w-full bg-white/5 border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
          />
        </div>
      </div>

      {/* Agents Table */}
      <div className="glass-card overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 border-b border-border">
            <tr>
              <th className="px-6 py-4 font-medium text-foreground/70">Agent Identity</th>
              <th className="px-6 py-4 font-medium text-foreground/70">Declared Purpose</th>
              <th className="px-6 py-4 font-medium text-foreground/70">Framework</th>
              <th className="px-6 py-4 font-medium text-foreground/70">Environment</th>
              <th className="px-6 py-4 font-medium text-foreground/70">Status</th>
              <th className="px-6 py-4 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {agents.map((agent) => (
              <tr key={agent.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-foreground">{agent.name}</div>
                  <div className="font-mono text-xs text-foreground/40 mt-1">{agent.id}</div>
                </td>
                <td className="px-6 py-4 text-foreground/70 max-w-xs truncate">
                  {agent.purpose}
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded bg-white/10 text-xs font-medium border border-white/5">
                    {agent.framework}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded text-xs font-medium border ${
                    agent.environment === 'prod' ? 'bg-brand-500/10 text-brand-400 border-brand-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                  }`}>
                    {agent.environment.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${agent.status === 'active' ? 'bg-brand-500' : 'bg-red-500'}`} />
                    <span className="capitalize">{agent.status}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-foreground/50 hover:text-foreground rounded-lg hover:bg-white/5 transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {agents.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-foreground/50">
                  No agents found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}