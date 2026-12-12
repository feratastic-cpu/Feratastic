CREATE TABLE IF NOT EXISTS worlds (
  code CHAR(6) PRIMARY KEY CHECK (code ~ '^[A-Z0-9]{6}$'),
  admin_user_id UUID NOT NULL,
  colyseus_room_id TEXT UNIQUE,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS worlds_admin_user_id_idx ON worlds(admin_user_id);

CREATE TABLE IF NOT EXISTS world_members (
  world_code CHAR(6) NOT NULL REFERENCES worlds(code) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  display_name VARCHAR(20) NOT NULL,
  avatar VARCHAR(16) NOT NULL DEFAULT 'sage',
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('admin','member')),
  first_joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (world_code,user_id)
);
CREATE INDEX IF NOT EXISTS world_members_user_id_idx ON world_members(user_id);
