# Festival Prep Studio 2.0 — candidate release

## Deploy to the existing project
This is an additive frontend upgrade. Preserve the existing GitHub repository, Render static service and Supabase project. Do not rerun the initial foundation SQL or delete any table or record. Before merging, export existing visible records and keep a Git commit of the original code.

The files `index.html`, `app.js`, `style.css` and `tools.js` belong at the root of the existing repository. Render's publish directory remains `.`; no build command is required. `test.mjs` is an offline development test and `README.md` is documentation. The Supabase client continues using the existing public publishable key, not a service secret.

No new schema or policy changes are required by this release. Repertoire measure counts, tempo and other fields are stored in the existing JSONB payload. Readiness is appended as new annotation records. The app uses the existing owner/editor/viewer role check, row-level-security policies and optimistic record revision checks. Existing records remain visible in All records. Only authenticated, authorized workspace members can access Supabase data. The demo never sends writes to Supabase; it uses fictional, in-memory records, which reset on exit.

## Functional features
- Director overview and ensemble selection, owner-only ensemble create/edit.
- Repertoire cards, measure counts (1–1000), full-ensemble and separate instrument-section readiness, click/shift-click to select measures or ranges, rehearsal letters, notes, historical observations, category, BPM, minutes, quick dictation.
- Rule-based unresolved priorities, search across saved records, last rehearsal recall and recurring category counts.
- Timed rehearsal-plan generation, save rehearsal plans/recaps, report printing, export of authorized ensemble records.
- Practice assessment records with A–E ratings, optional custom criteria notes, festival details, logistics and existing resource/assignment/fundamentals records.
- Metronome with tap tempo, subdivisions and accents; chromatic tuner with calibration/transposition; drone; countdown timer; keyboard; local recorder; score PDF picker; original sight-reading generator; relative microphone dynamics. No guitar, intonation lab or rhythm lab.
- Local tools may be used without logging in. The projector control requests browser fullscreen. Theme preference is saved locally.

## Verification and caveats
Run `node test.mjs`: offline checks for readiness percentages, range overlap and chronology, ensemble isolation, section readiness, open issue splitting, historical trend derivation, HTML escaping and synthetic 440 Hz / 41.2 Hz pitch detection. `node --check --input-type=module < app.js` and the equivalent for tools.js check JS syntax. These tests do not verify UI rendering, actual microphone hardware, browser audio playback, authentication, CDN loading, or cloud save/reload.

Before releasing, open the candidate on the actual Render HTTPS URL or separate authorized test deployment. Sign in with the existing authorized email. Use fictional data only, verify save/reload, confirm viewer and unauthorized accounts cannot write or see private records, and test every tool on phone and Chromebook. Verify login links redirect to the existing live URL. No new authentication providers are configured automatically; sign-in retains the existing email-link flow. The exact URL must be permitted in Supabase.

Current limitations: recall is deterministic text/measure search rather than external AI. Cloud records use explicit Save, not continuous unsaved draft syncing. PDF files and audio recordings are device-local; downloadable recordings are not cloud media attachments and PDF annotations are linked observation records rather than embedded PDF markings. Browser speech recognition and microphone support vary. The dynamics reading is relative dBFS, not calibrated SPL. Readiness trends reconstruct history from appended observation logs using current piece/measure counts. Mock grading is not an official MSBOA adjudication instrument. The initial 64-measure default must be edited to match each actual composition. The app has no paid-service requirement for its defined features.

Do not upload student-identifiable recordings or scores without appropriate permissions. Keep the existing database RLS enabled.
