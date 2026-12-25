CREATE TABLE IF NOT EXISTS ib_presets (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL,
  label TEXT NOT NULL,
  users INTEGER NOT NULL,
  jobs INTEGER NOT NULL,
  cycle TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ib_presets_owner_time ON ib_presets(owner_user_id, created_at DESC);
