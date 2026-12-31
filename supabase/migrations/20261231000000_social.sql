CREATE TABLE public.wa_messages (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  wa_id TEXT NOT NULL UNIQUE,
  phone TEXT NOT NULL,
  name TEXT NOT NULL DEFAULT '',
  direction TEXT NOT NULL CHECK (direction IN ('in','out')),
  body TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE public.wa_messages ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.wa_messages FROM anon, authenticated;
GRANT ALL ON public.wa_messages TO service_role;
