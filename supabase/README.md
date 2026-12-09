# Supabase setup plan

Planned resources:
- profiles
- questions and question_sources
- daily_challenges and daily_challenge_questions
- attempts and daily_results
- subscription_entitlements

Use migrations for schema changes. Enable row-level security on user data. Clients must not be able to write official answers, award themselves points, or grant Pro entitlements. Keep service-role operations server-side.
