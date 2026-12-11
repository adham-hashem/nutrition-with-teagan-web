ALTER TABLE public.services ADD COLUMN payment_type text;
UPDATE public.services SET payment_type = CASE WHEN price_pence = 0 THEN 'free' ELSE 'paid' END;
ALTER TABLE public.services ALTER COLUMN payment_type SET DEFAULT 'paid';
ALTER TABLE public.services ALTER COLUMN payment_type SET NOT NULL;
ALTER TABLE public.services ADD CONSTRAINT services_payment_type_price_check
  CHECK (price_pence IS NOT NULL AND (
    (payment_type = 'free' AND price_pence = 0) OR (payment_type = 'paid' AND price_pence > 0)
  )) NOT VALID;

ALTER TABLE public.bookings DROP CONSTRAINT IF EXISTS bookings_payment_status_check;
ALTER TABLE public.bookings ADD CONSTRAINT bookings_payment_status_check
  CHECK (payment_status IN ('pending', 'paid', 'failed', 'not_required'));

DROP POLICY IF EXISTS public_insert_bookings ON public.bookings;
CREATE POLICY public_insert_bookings ON public.bookings FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'pending_payment' AND payment_status = 'pending' AND stripe_session_id IS NULL);

CREATE FUNCTION public.validate_consultation_reservation() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  consultation public.services%ROWTYPE;
  discount public.discount_codes%ROWTYPE;
  discount_pence integer := 0;
BEGIN
  SELECT * INTO consultation FROM public.services
    WHERE id = NEW.service_id AND is_active FOR SHARE;
  IF NOT FOUND OR consultation.price_pence IS NULL OR NOT (
    (consultation.payment_type = 'free' AND consultation.price_pence = 0)
    OR (consultation.payment_type = 'paid' AND consultation.price_pence > 0)
  ) THEN
    RAISE EXCEPTION 'This consultation is unavailable.';
  END IF;

  IF consultation.payment_type = 'paid' AND NEW.discount_code IS NOT NULL THEN
    SELECT * INTO discount FROM public.discount_codes WHERE code = NEW.discount_code
      AND is_active AND (expires_at IS NULL OR expires_at > now())
      AND (usage_limit IS NULL OR usage_count < usage_limit);
    IF NOT FOUND THEN RAISE EXCEPTION 'This discount is no longer available.'; END IF;
    discount_pence := CASE WHEN discount.discount_type = 'percentage'
      THEN round(consultation.price_pence * discount.discount_value / 100)
      ELSE round(discount.discount_value * 100) END;
    IF discount.discount_type = 'percentage' AND discount.max_discount_amount > 0 THEN
      discount_pence := least(discount_pence, round(discount.max_discount_amount * 100));
    END IF;
    discount_pence := least(consultation.price_pence, greatest(0, discount_pence));
  END IF;

  IF NEW.original_price IS DISTINCT FROM consultation.price_pence
    OR NEW.final_price IS DISTINCT FROM consultation.price_pence - discount_pence THEN
    RAISE EXCEPTION 'The consultation price has changed. Please reload and review the price.';
  END IF;
  IF NEW.scheduled_at <= now() THEN RAISE EXCEPTION 'Choose a future appointment.'; END IF;

  NEW.duration_minutes := consultation.duration_minutes;
  -- Serialize overlapping reservations for the shared calendar.
  PERFORM pg_catalog.pg_advisory_xact_lock(61428701);
  IF EXISTS (
    SELECT 1 FROM public.bookings b
    WHERE (b.status IN ('confirmed', 'pending') OR
      (b.status = 'pending_payment' AND b.created_at > now() - interval '45 minutes'))
      AND b.scheduled_at < NEW.scheduled_at + make_interval(mins => NEW.duration_minutes)
      AND b.scheduled_at + make_interval(mins => b.duration_minutes) > NEW.scheduled_at
  ) THEN
    RAISE EXCEPTION 'This appointment time is no longer available. Please choose another time.';
  END IF;

  NEW.discount_amount := discount_pence;
  IF consultation.payment_type = 'free' THEN NEW.discount_code := NULL; END IF;
  NEW.created_at := now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER validate_consultation_reservation
  BEFORE INSERT ON public.bookings FOR EACH ROW
  WHEN (NEW.status = 'pending_payment' AND NEW.programme_id IS NULL)
  EXECUTE FUNCTION public.validate_consultation_reservation();
