CREATE FUNCTION public.book_free_consultation(details jsonb)
RETURNS public.bookings
LANGUAGE plpgsql
SET search_path = ''
AS $$
DECLARE
  consultation public.services%ROWTYPE;
  booking public.bookings%ROWTYPE;
  request public.bookings := jsonb_populate_record(NULL::public.bookings, details);
BEGIN
  SELECT * INTO consultation FROM public.services
    WHERE id = request.service_id AND is_active FOR SHARE;
  IF NOT FOUND OR consultation.payment_type <> 'free' OR consultation.price_pence <> 0 THEN
    RAISE EXCEPTION 'This consultation is no longer available for free.';
  END IF;

  IF request.scheduled_at IS NULL OR nullif(btrim(request.client_name), '') IS NULL
    OR request.client_email IS NULL OR request.client_email !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
    OR nullif(btrim(request.main_concern), '') IS NULL
    OR request.consultation_type IS NULL OR request.consultation_type NOT IN ('online', 'in_person', 'hybrid') THEN
    RAISE EXCEPTION 'Please enter all required booking details and a valid email address.';
  END IF;

  -- Run the existing reservation validation and overlap lock before confirming.
  INSERT INTO public.bookings (
    service_id, booking_type, scheduled_at, duration_minutes, status, payment_status,
    original_price, final_price, client_name, client_email, client_phone,
    consultation_type, notes, main_concern, symptoms, medications
  ) VALUES (
    consultation.id, CASE WHEN consultation.title ILIKE '%follow%' THEN 'follow-up' ELSE 'initial' END,
    request.scheduled_at, consultation.duration_minutes, 'pending_payment', 'pending', 0, 0,
    btrim(request.client_name), request.client_email, request.client_phone,
    request.consultation_type, request.notes, request.main_concern, request.symptoms, request.medications
  ) RETURNING * INTO booking;

  UPDATE public.bookings SET status = 'confirmed', payment_status = 'not_required', updated_at = now()
    WHERE id = booking.id RETURNING * INTO booking;
  RETURN booking;
END;
$$;

REVOKE ALL ON FUNCTION public.book_free_consultation(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.book_free_consultation(jsonb) TO service_role;
