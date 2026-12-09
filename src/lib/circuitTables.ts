/**
 * Geometrie online – vlastní tabulky v Supabase (viz supabase/geometry_circuit_schema.sql).
 * Oddělené od Elobvodu (`circuit_assignments` / `circuit_submissions`) i od LMS `assignments`.
 */
export const CIRCUIT_ASSIGNMENTS_TABLE = 'geometry_circuit_assignments' as const;
export const CIRCUIT_SUBMISSIONS_TABLE = 'geometry_circuit_submissions' as const;

/** T-427: odevzdání se zapisují a čtou jen přes RPC (anonymní výpis tabulky je zavřený). */
export const CIRCUIT_SUBMIT_RPC = 'geometry_circuit_submit' as const;
export const CIRCUIT_SUBMISSION_GET_RPC = 'geometry_circuit_submission_get' as const;
