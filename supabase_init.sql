-- Create properties table
CREATE TABLE IF NOT EXISTS public.properties (
    id TEXT PRIMARY KEY,
    address TEXT NOT NULL,
    unit TEXT NOT NULL,
    neighborhood TEXT NOT NULL,
    rent NUMERIC NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('live', 'draft', 'off-market')),
    image TEXT NOT NULL,
    views VARCHAR,
    inquiries INTEGER DEFAULT 0,
    qualified INTEGER DEFAULT 0
);

-- Insert seed data for properties
INSERT INTO public.properties (id, address, unit, neighborhood, rent, status, image, views, inquiries, qualified)
VALUES 
  ('1', '123 Clinton Ave', '4B', 'Clinton Hill', 3850, 'live', 'https://picsum.photos/seed/clinton/400/300', '2.4k', 12, 3),
  ('2', '456 State St', '2A', 'Boerum Hill', 4200, 'draft', 'https://picsum.photos/seed/state/400/300', '0', 0, 0),
  ('3', '789 Broadway', 'Penthouse', 'NoHo', 8500, 'live', 'https://picsum.photos/seed/broadway/400/300', '5.1k', 28, 8),
  ('4', '321 Park Ave S', '12F', 'Flatiron', 5100, 'off-market', 'https://picsum.photos/seed/park/400/300', '0', 0, 0)
ON CONFLICT (id) DO NOTHING;

-- Create leads table
CREATE TABLE IF NOT EXISTS public.leads (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    source TEXT NOT NULL CHECK (source IN ('streeteasy', 'zillow', 'direct')),
    time TEXT NOT NULL,
    message TEXT,
    status TEXT NOT NULL CHECK (status IN ('new', 'vetting', 'review', 'active')),
    "aiStatus" TEXT,
    checks JSONB,
    progress INTEGER,
    "tenancyStatus" TEXT,
    "rentStatus" TEXT,
    "leaseEnd" TEXT,
    ticket TEXT
);

-- Insert seed data for leads
INSERT INTO public.leads (id, name, source, time, message, status, "aiStatus", checks, progress, "tenancyStatus", "rentStatus", "leaseEnd", ticket)
VALUES 
  ('1', 'Alex Thompson', 'streeteasy', '2m ago', '"Is this unit strictly available for July 1st? I''m looking for..."', 'new', 'AI Drafting Reply...', NULL, NULL, NULL, NULL, NULL, NULL),
  ('2', 'Marcus Wright', 'zillow', '15m ago', '"Interested in the parking situation. Is it covered?"', 'new', NULL, NULL, NULL, NULL, NULL, NULL, NULL),
  ('3', 'Emily R.', 'direct', '1h ago', 'Scheduling tour...', 'new', NULL, NULL, NULL, NULL, NULL, NULL, NULL),
  ('4', 'David Chen', 'streeteasy', '2 mins ago', '', 'vetting', 'AI Active', '{"identity":"checked","income":"verified","credit":"reviewing"}', NULL, NULL, NULL, NULL, NULL),
  ('5', 'Michael Scott', 'direct', '4h ago', 'Waiting on Guarantor docs...', 'vetting', NULL, NULL, 45, NULL, NULL, NULL, NULL),
  ('6', 'Sarah L.', 'direct', 'Active', '', 'active', NULL, NULL, NULL, 'Good Standing', 'Paid', 'May 2025', NULL),
  ('7', 'Mike & Jess', 'direct', 'Active', '', 'active', NULL, NULL, NULL, NULL, NULL, NULL, 'Ticket #402: Leak in bathroom')
ON CONFLICT (id) DO NOTHING;

-- Enable RLS and setup permissive policies
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access for properties" ON public.properties FOR SELECT USING (true);
CREATE POLICY "Allow public insert access for properties" ON public.properties FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update access for properties" ON public.properties FOR UPDATE USING (true);
CREATE POLICY "Allow public delete access for properties" ON public.properties FOR DELETE USING (true);

CREATE POLICY "Allow public read access for leads" ON public.leads FOR SELECT USING (true);
CREATE POLICY "Allow public insert access for leads" ON public.leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update access for leads" ON public.leads FOR UPDATE USING (true);
CREATE POLICY "Allow public delete access for leads" ON public.leads FOR DELETE USING (true);
