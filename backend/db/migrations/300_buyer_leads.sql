DROP TABLE IF EXISTS buyer_leads;

CREATE TABLE buyer_leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  buyer_id INTEGER NOT NULL,
  lead_id INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'matched',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

  UNIQUE(buyer_id, lead_id)
);

CREATE INDEX idx_buyer_leads_buyer ON buyer_leads(buyer_id);
CREATE INDEX idx_buyer_leads_lead ON buyer_leads(lead_id);
