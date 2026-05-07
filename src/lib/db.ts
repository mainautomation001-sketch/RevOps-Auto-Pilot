import sqlite3 from 'sqlite3';
import path from 'path';

// Define the path for the SQLite database
const dbPath = path.resolve(process.cwd(), 'fides.db');

// Initialize the database connection
export const getDb = () => {
  return new sqlite3.Database(dbPath, (err) => {
    if (err) {
      console.error('Error connecting to the SQLite database:', err.message);
    }
  });
};

// Seed the database with initial tables and data
export const seedDb = () => {
  const db = getDb();

  db.serialize(() => {
    // Create 'agents' table
    db.run(`
      CREATE TABLE IF NOT EXISTS agents (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        purpose TEXT NOT NULL,
        status TEXT NOT NULL,
        framework TEXT NOT NULL,
        environment TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create 'action_events' table
    db.run(`
      CREATE TABLE IF NOT EXISTS action_events (
        event_id TEXT PRIMARY KEY,
        agent_id TEXT NOT NULL,
        tool_name TEXT NOT NULL,
        decision TEXT NOT NULL,
        anomaly_score REAL,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (agent_id) REFERENCES agents(id)
      )
    `);

    // Create 'metrics' table
    db.run(`
      CREATE TABLE IF NOT EXISTS metrics (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        total_actions INTEGER NOT NULL,
        active_agents INTEGER NOT NULL,
        anomalies_detected INTEGER NOT NULL,
        compliance_score REAL NOT NULL,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Check if data already exists to avoid duplicate seeds
    db.get('SELECT COUNT(*) as count FROM agents', (err, row: any) => {
      if (err) {
        console.error(err);
        return;
      }

      if (row && row.count === 0) {
        // Seed Agents
        const stmtAgents = db.prepare('INSERT INTO agents (id, name, purpose, status, framework, environment) VALUES (?, ?, ?, ?, ?, ?)');
        stmtAgents.run('agent-1', 'Customer Support Agent', 'Tier-1 customer ticket classification', 'active', 'LangChain', 'prod');
        stmtAgents.run('agent-2', 'Financial Auditor Agent', 'Reconciliation of daily transactions', 'active', 'AgentForce', 'prod');
        stmtAgents.run('agent-3', 'Code Review Agent', 'Review PRs for security vulnerabilities', 'revoked', 'CrewAI', 'dev');
        stmtAgents.run('agent-4', 'HR Onboarding Agent', 'Process new employee paperwork', 'active', 'AutoGen', 'staging');
        stmtAgents.finalize();

        // Seed Action Events
        const stmtActions = db.prepare('INSERT INTO action_events (event_id, agent_id, tool_name, decision, anomaly_score) VALUES (?, ?, ?, ?, ?)');

        // Normal actions
        stmtActions.run('evt-001', 'agent-1', 'fetch_tickets', 'GRANT', 0.05);
        stmtActions.run('evt-002', 'agent-1', 'update_ticket', 'GRANT', 0.02);
        stmtActions.run('evt-003', 'agent-2', 'query_db', 'GRANT', 0.1);
        stmtActions.run('evt-004', 'agent-2', 'approve_transaction', 'FLAG', 0.65); // Requires human approval

        // Anomalous/Denied actions
        stmtActions.run('evt-005', 'agent-3', 'delete_database', 'DENY', 0.95);
        stmtActions.run('evt-006', 'agent-1', 'send_email', 'DENY', 0.88); // Outside allowlist

        // More normal actions to fill log
        for(let i=7; i<=20; i++) {
           stmtActions.run(`evt-00${i}`, i%2 === 0 ? 'agent-1' : 'agent-2', 'read_record', 'GRANT', Math.random() * 0.2);
        }

        stmtActions.finalize();

        // Seed Metrics
        db.run('INSERT INTO metrics (total_actions, active_agents, anomalies_detected, compliance_score) VALUES (1370500, 3, 24, 98.5)');

        console.log('Database seeded successfully!');
      } else {
        console.log('Database already seeded.');
      }
    });
  });
};
