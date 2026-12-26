CREATE TABLE public.whatsapp_settings (
  id BOOLEAN PRIMARY KEY DEFAULT TRUE CHECK (id),
  invite_link TEXT NOT NULL DEFAULT ''
);
CREATE TABLE public.whatsapp_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  message TEXT NOT NULL,
  shared_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE public.whatsapp_clicks (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  post_id UUID REFERENCES public.whatsapp_posts(id) ON DELETE CASCADE, -- NULL means the Join button
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE public.whatsapp_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.whatsapp_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.whatsapp_clicks ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.whatsapp_settings, public.whatsapp_posts, public.whatsapp_clicks FROM anon, authenticated;
GRANT ALL ON public.whatsapp_settings, public.whatsapp_posts, public.whatsapp_clicks TO service_role;
