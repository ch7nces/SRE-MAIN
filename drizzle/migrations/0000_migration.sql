CREATE TABLE public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_type text NOT NULL CHECK (enquiry_type IN ('quote','visit','contact')),
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 100),
  phone text NOT NULL CHECK (phone ~ '^[0-9+ ]{10,15}$'),
  product text CHECK (char_length(product) <= 100),
  quantity text CHECK (char_length(quantity) <= 100),
  location text CHECK (char_length(location) <= 200),
  preferred_date text CHECK (char_length(preferred_date) <= 50),
  message text CHECK (char_length(message) <= 1000),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX enquiries_created_at_idx ON public.enquiries (created_at DESC);
GRANT INSERT ON public.enquiries TO anon, authenticated;
GRANT ALL ON public.enquiries TO service_role;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit an enquiry" ON public.enquiries FOR INSERT TO anon, authenticated WITH CHECK (true);