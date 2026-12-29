CREATE TABLE IF NOT EXISTS applications (
  request_id UUID PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'contacted', 'accepted', 'declined', 'closed')),
  plan_id TEXT NOT NULL,
  subreddit TEXT NOT NULL CHECK (subreddit ~ '^r/[A-Za-z0-9_]{2,21}$'),
  members INTEGER NOT NULL CHECK (members >= 0),
  weekly_visitors INTEGER NOT NULL CHECK (weekly_visitors >= 0),
  goals VARCHAR(1000) NOT NULL DEFAULT '',
  moderation BOOLEAN NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(254) NOT NULL,
  contact_channel TEXT NOT NULL CHECK (contact_channel IN ('Discord', 'Telegram', 'WhatsApp')),
  contact_info VARCHAR(100) NOT NULL,
  mod_confirmed BOOLEAN NOT NULL CHECK (mod_confirmed)
);

CREATE INDEX IF NOT EXISTS applications_queue ON applications (status, created_at DESC);
