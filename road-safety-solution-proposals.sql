BEGIN;

CREATE TABLE IF NOT EXISTS public.road_safety_solutions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id uuid NOT NULL REFERENCES public.road_reports(id) ON DELETE CASCADE,
  category text NOT NULL CHECK (category IN ('Speed Breaker / Rumble Strips', 'Convex Mirror', 'Street Lighting', 'Guardrail / Crash Barrier', 'Warning Signage', 'Road Widening / Drainage')),
  feasibility text NOT NULL CHECK (feasibility IN ('Low Cost Quick Fix', 'Major Infrastructure')),
  description text NOT NULL CHECK (char_length(btrim(description)) BETWEEN 10 AND 600),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.road_safety_solution_votes (
  solution_id uuid NOT NULL REFERENCES public.road_safety_solutions(id) ON DELETE CASCADE,
  voter_key uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (solution_id, voter_key)
);

CREATE INDEX IF NOT EXISTS road_safety_solutions_report_votes_idx ON public.road_safety_solutions (report_id, created_at DESC);
ALTER TABLE public.road_safety_solutions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.road_safety_solution_votes ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.road_safety_solutions, public.road_safety_solution_votes FROM anon, authenticated;
GRANT SELECT ON public.road_safety_solutions TO anon, authenticated;
CREATE POLICY road_safety_solutions_public_read ON public.road_safety_solutions FOR SELECT TO anon, authenticated USING (true);

CREATE OR REPLACE VIEW public.road_safety_solutions_public WITH (security_barrier = true) AS
SELECT s.id, s.report_id, s.category, s.feasibility, s.description, s.created_at,
       count(v.solution_id)::bigint AS vote_count
FROM public.road_safety_solutions s
LEFT JOIN public.road_safety_solution_votes v ON v.solution_id = s.id
GROUP BY s.id;
REVOKE ALL ON public.road_safety_solutions_public FROM anon, authenticated;
GRANT SELECT ON public.road_safety_solutions_public TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.submit_road_safety_solution(p_report_id uuid, p_category text, p_feasibility text, p_description text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $function$
DECLARE v_id uuid;
BEGIN
  IF p_category NOT IN ('Speed Breaker / Rumble Strips', 'Convex Mirror', 'Street Lighting', 'Guardrail / Crash Barrier', 'Warning Signage', 'Road Widening / Drainage') THEN RAISE EXCEPTION 'Choose a valid solution category.' USING ERRCODE = '22023'; END IF;
  IF p_feasibility NOT IN ('Low Cost Quick Fix', 'Major Infrastructure') THEN RAISE EXCEPTION 'Choose a valid feasibility category.' USING ERRCODE = '22023'; END IF;
  IF p_description IS NULL OR pg_catalog.char_length(pg_catalog.btrim(p_description)) NOT BETWEEN 10 AND 600 THEN RAISE EXCEPTION 'Describe the proposal in 10 to 600 characters.' USING ERRCODE = '22023'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.road_reports r WHERE r.id = p_report_id) THEN RAISE EXCEPTION 'That road report could not be found.' USING ERRCODE = '22023'; END IF;
  INSERT INTO public.road_safety_solutions (report_id, category, feasibility, description) VALUES (p_report_id, p_category, p_feasibility, pg_catalog.btrim(p_description)) RETURNING id INTO v_id;
  RETURN v_id;
END;
$function$;
REVOKE ALL ON FUNCTION public.submit_road_safety_solution(uuid, text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.submit_road_safety_solution(uuid, text, text, text) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.upvote_road_safety_solution(p_solution_id uuid, p_voter_key uuid)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $function$
BEGIN
  IF p_voter_key IS NULL THEN RAISE EXCEPTION 'A voter key is required.' USING ERRCODE = '22023'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.road_safety_solutions s WHERE s.id = p_solution_id) THEN RAISE EXCEPTION 'That proposal could not be found.' USING ERRCODE = '22023'; END IF;
  INSERT INTO public.road_safety_solution_votes (solution_id, voter_key) VALUES (p_solution_id, p_voter_key) ON CONFLICT DO NOTHING;
  RETURN FOUND;
END;
$function$;
REVOKE ALL ON FUNCTION public.upvote_road_safety_solution(uuid, uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.upvote_road_safety_solution(uuid, uuid) TO anon, authenticated;

COMMIT;
