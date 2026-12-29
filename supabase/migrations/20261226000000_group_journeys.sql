CREATE TABLE public.group_settings (
  id BOOLEAN PRIMARY KEY DEFAULT TRUE CHECK (id),
  show_section BOOLEAN NOT NULL DEFAULT FALSE
);
CREATE TABLE public.group_journeys (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  destination TEXT NOT NULL,
  departure_city TEXT NOT NULL,
  pickup_point TEXT NOT NULL DEFAULT '',
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  vehicle TEXT NOT NULL CHECK (vehicle IN ('Tempo Traveller', 'Bus')),
  total_seats INTEGER NOT NULL CHECK (total_seats > 0),
  booked_seats INTEGER NOT NULL DEFAULT 0 CHECK (booked_seats >= 0),
  price INTEGER NOT NULL DEFAULT 0 CHECK (price >= 0),
  stops TEXT NOT NULL DEFAULT '',
  inclusions TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (end_date >= start_date),
  CHECK (booked_seats <= total_seats)
);
ALTER TABLE public.group_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.group_journeys ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.group_settings, public.group_journeys FROM anon, authenticated;
GRANT ALL ON public.group_settings, public.group_journeys TO service_role;
