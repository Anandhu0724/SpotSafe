BEGIN;

ALTER VIEW public.road_reports_public SET (security_invoker = true);
ALTER VIEW public.road_black_spots_public SET (security_invoker = true);
ALTER VIEW public.road_report_events_public SET (security_invoker = true);
ALTER VIEW public.road_report_followups_public SET (security_invoker = true);

GRANT SELECT (id, name, place, solution, lat, lng, photo_url, created_at, road_type, road_number, chainage, location_type, incident_known, incident_date, time_of_day, severity, fatalities, injuries, victim_type, weather, hazards, countermeasure, district, crash_type, review_status) ON TABLE public.road_reports TO anon;
DROP POLICY IF EXISTS road_reports_public_read_anon ON public.road_reports;
CREATE POLICY road_reports_public_read_anon ON public.road_reports FOR SELECT TO anon USING (true);

GRANT SELECT (id, spot_code, anchor_report_id, status, verified_at, short_term_due_at, monitoring_ends_at, rectified_at, treatment_note, before_photo_url, after_photo_url, countermeasure, treatment_horizon, merged_into_id, created_at, updated_at) ON TABLE public.road_black_spots TO anon;
DROP POLICY IF EXISTS road_black_spots_public_read_anon ON public.road_black_spots;
CREATE POLICY road_black_spots_public_read_anon ON public.road_black_spots FOR SELECT TO anon USING (true);

GRANT SELECT (id, report_id, black_spot_id, status, note, before_photo_url, after_photo_url, countermeasure, treatment_horizon, created_at) ON TABLE public.road_report_events TO anon;
DROP POLICY IF EXISTS road_report_events_public_read_anon ON public.road_report_events;
CREATE POLICY road_report_events_public_read_anon ON public.road_report_events FOR SELECT TO anon USING (true);

GRANT SELECT (id, report_id, black_spot_id, followup_type, note, photo_url, created_at) ON TABLE public.road_report_followups TO anon;
DROP POLICY IF EXISTS road_report_followups_public_read_anon ON public.road_report_followups;
CREATE POLICY road_report_followups_public_read_anon ON public.road_report_followups FOR SELECT TO anon USING (true);

ALTER FUNCTION public.get_road_safety_clusters() SECURITY INVOKER;
REVOKE ALL ON FUNCTION public.get_road_safety_clusters() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_road_safety_clusters() TO anon, authenticated;

ALTER FUNCTION public.is_road_safety_admin() SECURITY INVOKER;
REVOKE ALL ON FUNCTION public.is_road_safety_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_road_safety_admin() TO authenticated;

REVOKE EXECUTE ON FUNCTION public.submit_road_report(jsonb) FROM authenticated;
GRANT EXECUTE ON FUNCTION public.submit_road_report(jsonb) TO anon;

COMMIT;
