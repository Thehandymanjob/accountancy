# Main Release History

## Authoritative Main Application — R11 (2026-11-15)

**Status:** Authoritative main application / primary data-bearing release  
**Version:** 273  
**Build ID:** `THA-273-INCOME-PREFIX-REPAIR-20261114-R11`  
**Canonical application URL:**  
`https://thehandymanjob.github.io/accountancy/v273-isolated-test/r11-income-prefix-repair-20261114/?build=R11-icon-fix`

**Source file:** `v273-isolated-test/r11-income-prefix-repair-20261114/index.html`  
**Git blob SHA at registration:** `57d80aabb013dcf38162bae7a4107d1f374c58e5`

### Data authority and preservation

- This R11 URL is designated by the owner as the **main, authoritative application**.
- All records already entered and stored through this application are important and must be treated as authoritative user data.
- Do not replace this application, overwrite its data-bearing files, reset its IndexedDB database, clear its browser storage, migrate its records, or import another backup unless the owner gives explicit, separate approval.
- Future code changes must be developed and verified against a protected copy/branch first. Preserve the existing R11 data and storage identity.
- The root `/` application and other version folders must not be assumed to be the authoritative data-bearing application merely because they are on the `main` branch.

### Release note

This entry records the owner's explicit designation of the R11 application URL as the main application and its existing records as the authoritative records. It does not itself modify the application code or database.


## R11 Immutable Income Record Numbering Repair (2026-11-15)

**Status:** Code update committed to the owner's authoritative R11 application path; browser verification pending  
**Application version:** 273  
**Build ID:** `THA-273-R11-RECORD-NUMBERS-IMMUTABLE-20261115-MAIN-R4`  
**Canonical application URL:**  
`https://thehandymanjob.github.io/accountancy/v273-isolated-test/r11-income-prefix-repair-20261114/?build=MAIN-R4-20261115`

**Source file:** `v273-isolated-test/r11-income-prefix-repair-20261114/index.html`  
**Commit:** `6a0fc0790a09d35181d5a4e67f2b389a967ad74a`  
**Content blob SHA:** `d51949783ad676bf0c417d34943689ff0dffb014`

### Changes transferred from isolated R11 Preview R3

- Startup historical-number repair is now a no-op; existing income record numbers are not backfilled, prefixed, or renumbered.
- Invoice save preserves the number value of an already-linked income record, including blank or undefined values. A new number is allocated only when no linked income record exists.
- Mark-as-paid matching includes invoice ID, invoice reference, and generated income ID. The fallback that assigned a new number to an existing duplicate income record has been removed.

### Storage and data protection

- Main IndexedDB identity remains `the_handyman_accountancy_v273_clean_idb`.
- Main reset helper and storage engine were not changed.
- No IndexedDB records were read-modified-written, reset, migrated, or imported by this code commit.
- Only the R11 HTML application file was changed for the repair.
- Runtime verification in Safari against the main application remains pending; this entry does not claim browser-test completion.

## R11 Safari Diagnostics Extension (2026-11-15)

**Status:** Code update committed to the owner's authoritative R11 application path; browser verification pending  
**Application version:** 273  
**Build ID:** `THA-273-R11-SAFARI-DIAGNOSTICS-20261115-MAIN-R5`  
**Canonical application URL:**  
`https://thehandymanjob.github.io/accountancy/v273-isolated-test/r11-income-prefix-repair-20261114/?build=MAIN-R5-20261115`

**Source file:** `v273-isolated-test/r11-income-prefix-repair-20261114/index.html`  
**Commit:** `b5055a3f9617d33b35b43dcbc4a7e9001b873c79`  
**Content blob SHA:** `54a35eee1c183a9e48247cf717cbc6295a5189f5`

### Changes
- Added the build ID to diagnostic event context and the monitor context snapshot.
- Added capture of failed external script/resource loads, including URL and element type.
- Added Content Security Policy violation diagnostics.
- Added anonymous CORS mode to all eight dynamically created script loaders.
- Preserved the existing R11 immutable historical income/expense numbering safeguards and invoice-linking behavior.

### Data and verification boundary
- Only the authoritative R11 HTML file was changed; the existing R11 IndexedDB identity and data paths were not modified.
- No data reset, migration, import, or record rewrite was performed.
- The code and GitHub commit were checked after writing. Runtime verification in iPhone Safari remains pending; this entry does not claim browser-test completion.


## R11 Production R8 — Safari-approved Financial Report PDF workflow (2026-11-17)

**Status:** Production R8 merged and Pages deployment PASS; live Production Safari verification pending. User approved promotion after confirming Preview R31 on iPhone Safari.

- **Production Build ID:** `THA-273-R11-MAIN-20261117-R8`
- **Canonical URL:** `https://thehandymanjob.github.io/accountancy/v273-isolated-test/r11-income-prefix-repair-20261114/?build=R8`
- **Source baseline:** Production R7, commit `b35090aab5463bf62683184c313eb5c2d9f50bed`.
- **Validated Preview source:** R31, Preview PR #75, merge `87a0f3dec1783d8002c342f5021954b747ac8952`.
- **Promoted functionality:** Financial Report Print Preview; vertical A4 layout; complete multi-page PDF; responsive PDF.js preview; iOS native Print handoff; final A4 centering using 185mm capture, zero horizontal PDF margins and 8mm vertical margins; only Back and Print on the final preview screen.
- **User verification:** PASS in Preview R31 on iPhone Safari. User confirmed equal left/right margins and full visibility of all amounts and table edges.
- **Production safeguards:** Preserve IndexedDB `the_handyman_accountancy_v273_clean_idb`, storage engine and user records. No schema, record, LocalStorage, migration, reset, restore, import or backup changes.
- **Excluded:** Preview red TEST VERSION banner and timestamp; Preview database identity; unverified standalone invoice PDF R29 centering; unrelated Preview-only changes.
- **Production PR:** #5 — https://github.com/Thehandymanjob/accountancy/pull/5.
- **Production merge:** `92eee8b755f0023b5e863e419a3b57e6856c22d4`.
- **Production Version Authority Gate:** PASS — run `44182393517`.
- **Production GitHub Pages:** PASS — run `44182393290`.
- **Production iPhone Safari:** Awaiting first live test; Preview PASS is not a claim of Production runtime verification.


## Production R9 — Full Project Report PDF pagination (2026-11-24)

- **Build ID:** `THA-273-R11-MAIN-20261124-R9`
- **Canonical URL:** https://thehandymanjob.github.io/accountancy/v273-isolated-test/r11-income-prefix-repair-20261114/?build=R9
- **Validated Preview source:** R34, PR #81, merge `671f2fe82c17b3dc53591920db60d78b9e38dafe`.
- **Promoted functionality:** Keep Full Project Report section headings with summaries and following tables; avoid splitting rows; repeat table headers where supported; allow long tables to continue across A4 pages.
- **User verification:** PASS in Preview R34; user explicitly requested Production promotion.
- **Production safeguards:** Production IndexedDB name, storage engine, records and all user data remain unchanged. No schema, migration, reset, restore, import or backup changes.
- **Production Version Authority Gate:** PASS — run `45494118275`.
- **Production Pages deployment:** PASS — run [45501560078](https://github.com/Thehandymanjob/accountancy/actions/runs/45501560078).
- **Production iPhone Safari:** Pending live R9 verification.


## Production R10 — Automatic Last Updated from HTTP metadata (2026-11-24)

- **Build ID:** \`THA-273-R11-MAIN-20261124-R10\`
- **Canonical URL:** https://thehandymanjob.github.io/accountancy/v273-isolated-test/r11-income-prefix-repair-20261114/?build=R10
- **Validated Preview source:** R37, merge \`d1c86520750040d6ff1589dfefc6f24e6be99dc8\`.
- **Promoted functionality:** Read the deployed page's same-origin HTTP \`Last-Modified\` header. The home page, Version Details and copied version details use the same formatted timestamp. If the header is absent, invalid or unavailable, show **در دسترس نیست** instead of a stale date.
- **Preview evidence:** Version Authority Gate PASS — run 45499791809; Preview Pages deployment PASS — run 45499791503.
- **Production safeguards:** Production IndexedDB identity, storage engine, schema and user data remain unchanged. No database, financial record or backup operations are performed.
- **Production Version Authority Gate:** PASS — run [45501561297](https://github.com/Thehandymanjob/accountancy/actions/runs/45501561297).
- **Production Pages deployment:** Pending.
- **Production iPhone Safari:** Pending live R10 verification.

## Production R11 — Preview parity correction (2026-11-24)

- **Build ID:** THA-273-R11-MAIN-20261124-R11
- **Canonical URL:** https://thehandymanjob.github.io/accountancy/v273-isolated-test/r11-income-prefix-repair-20261114/?build=R11
- **Source baseline:** Production R10, with only two Preview R37 behavior corrections ported: Settings Back returns to the main launcher, and opening Monitor resets document scroll to the top.
- **Preserved:** Production R10 Last-Modified timestamp service; R34 Full Project Report pagination; financial report PDF workflow; Production runtime asset pins and Production IndexedDB identity. No Preview banner or Preview DB identity copied.
- **Data protection:** Only the Production R11 HTML app file and release/repair documentation are changed. No database, IndexedDB records, schema, storage engine, reset, restore, import, migration, backup or user records are touched.
- **Status:** Candidate prepared on the existing promotion branch. Version Authority Gate pending. No Production deployment or Safari verification is claimed.


## Production R12 — Expenses category groups and selected-category repair (2026-11-26)

- **Build ID:** `THA-273-R11-MAIN-20261126-R12`
- **Canonical URL:** https://thehandymanjob.github.io/accountancy/v273-isolated-test/r11-income-prefix-repair-20261114/?build=R12
- **Source:** Preview R38 grouped Expenses category implementation and Preview R39 selected-category display fix.
- **Changes:** Materials, Car Expenses, Tools and Others groups; per-group Add New One full-screen flow; immediate persistence and return to the same group; new category selected; selected category (e.g. Selco) remains visible.
- **Production-specific items preserved:** IndexedDB identity, storage engine, all existing records and runtime dependency pins. Legacy custom categories remain visible. No database migration, reset, restore, import or backup operation.
- **Production PR:** #12 merged — commit `5626a02677e871f451b62b1f5677a4b6030975cd`.
- **Production Version Authority Gate:** PASS — run [45895684701](https://github.com/Thehandymanjob/accountancy/actions/runs/45895684701).
- **Production Pages deployment:** PASS — run [45895684139](https://github.com/Thehandymanjob/accountancy/actions/runs/45895684139).
- **Status:** Deployed as Production R12; live iPhone Safari verification remains pending.

### Production R12 — live iPhone Safari verification (2026-11-26)

- **User verification:** PASS — the user confirmed that the Expenses category groups and selected-category display, including Selco, work correctly on live Production R12 in iPhone Safari.
- **Release identity:** Build ID `THA-273-R11-MAIN-20261126-R12`; canonical URL unchanged.
- **Deployment evidence:** Version Authority Gate PASS (run `45895684701`); GitHub Pages deployment PASS (run `45895684139`).
- **Scope:** This is a verification-record update only. No application code, Build ID, runtime asset pin, database identity, schema, record, ID, sequence or user data was changed.


## R13 — Production User Guide promotion (candidate)
- Promotes the complete 12-chapter User Guide, its 11 language options, and the user-verified R92 Persian/RTL chapter-heading and mixed English/Persian text fix.
- Preserves the Production app shell, repository identity, Production IndexedDB/storage assets, accounting logic and all existing records. No Preview banner, Preview URL, Preview database identity or Preview-only contextual-help assets are copied.
- Build ID: `THA-273-R11-MAIN-20261129-R13`; canonical URL: `https://thehandymanjob.github.io/accountancy/v273-isolated-test/r11-income-prefix-repair-20261114/?build=R13`.
- Preview R92 iPhone Safari: PASS (user confirmed). Production PR, Gate, Pages deployment and live Production Safari test are pending.

- Production R13 successfully merged and deployed: PR #16, merge commit `ea51043b74332879127c3cc7c0c5e75594448e89`; Version Authority Gate PASS (run `46257768742`); Pages deployment PASS (run `46257768598`). Production iPhone Safari verification remains pending.


## Production R14 — Settings and User Guide alignment (2026-11-29)

- **Source:** Preview R93, PR #139, merge `86f2c54272d5a7bf5e5f2ce9312e8b75a93f49a9`; Preview Gate and Pages PASS; user approved Production promotion after Preview Safari verification.
- **Changes:** Six Settings shortcuts only; one User Guide; remove legacy Language and Help panels; add contextual Help checkbox with R72 safe opt-in runtime and R48 content bundle; correct the guide navigation path in all 11 languages.
- **Build:** `THA-273-R11-MAIN-20261129-R14`; URL: https://thehandymanjob.github.io/accountancy/v273-isolated-test/r11-income-prefix-repair-20261114/?build=R14.
- **Production preservation:** Production shell, title, canonical repository identity, Production IndexedDB identity and storage engine retained. No financial records, IDs, sequences, backups, imports, restores, resets or migrations changed. No Preview banner or Preview DB identity copied.
- **Status:** Candidate prepared; Production Gate, merge and Pages deployment pending. Live Production iPhone Safari verification remains pending after deployment.


### Production R14 — deployment result (2026-11-29)
- Production PR #18 merged: `5cf28ceb1082472832337f9f8f5518471c2d114b`.
- Version Authority Gate PASS: [run 46275770471](https://github.com/Thehandymanjob/accountancy/actions/runs/46275770471).
- GitHub Pages Build/Deploy/Report PASS: [run 46275769910](https://github.com/Thehandymanjob/accountancy/actions/runs/46275769910).
- **Status:** Deployed to Production R14. Live iPhone Safari verification remains pending.
