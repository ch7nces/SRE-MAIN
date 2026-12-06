ALTER TABLE public.enquiries DROP CONSTRAINT enquiries_enquiry_type_check;
ALTER TABLE public.enquiries ADD CONSTRAINT enquiries_enquiry_type_check CHECK (enquiry_type = ANY (ARRAY['quote','visit','contact','installation','dealer']));
ALTER TABLE public.enquiries
  ADD COLUMN preferred_time text CHECK (char_length(preferred_time) <= 50),
  ADD COLUMN variant text CHECK (char_length(variant) <= 100),
  ADD COLUMN unit text CHECK (char_length(unit) <= 30),
  ADD COLUMN supply_type text CHECK (char_length(supply_type) <= 50),
  ADD COLUMN business_name text CHECK (char_length(business_name) <= 150),
  ADD COLUMN estimate_summary text CHECK (char_length(estimate_summary) <= 2000);