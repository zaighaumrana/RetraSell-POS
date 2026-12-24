# RetraSell POS PR — Human Acceptance Test Plan

**Status:** IN PROGRESS — partial owner-operated hosted acceptance evidence recorded; remaining cases are still pending  
**PR:** https://github.com/zaighaumrana/RetraSell-POS/pull/1  
**Branch:** `fix/retrasell-production-parity`  
**Reviewed baseline before this plan:** `36acc98f5f5e333929f59b685d582e3f3ba6d6ed`  
**Target:** A dedicated, disposable RetraSell Shop Supabase project and a non-production POS preview deployment  
**Paired Platform PR:** https://github.com/zaighaumrana/RetraSell/pull/1  
**Owner acceptance:** Required before PR approval/merge

This plan covers POS-side changes and the paired release/BYO/Support behavior affected by this PR. Automated CI is supporting evidence only. It does not satisfy any checkbox below. Record actual outcomes, timestamps, deployed commit SHAs, sanitized evidence references, defects, fixes and retest results here before marking a case PASS.

## 1. Environment identity and isolation

- [ ] Record the Shop test project name, project ref, region and dashboard URL in a private acceptance record stored outside this repository. Do not commit hosted project refs/URLs or record passwords, API keys, JWTs, service-role keys, DB URLs or secrets.
- [ ] Confirm this is a disposable Shop project, separate from the Platform test project and every production/customer project. Platform and Shop must use separate Supabase projects.
- [ ] Record the POS preview URL, deployment ID and exact deployed commit SHA. Confirm it was built from `fix/retrasell-production-parity`, not `main`.
- [ ] Record the paired Platform preview URL and exact Platform deployed commit SHA. Confirm both previews are using the intended pair of PR branches.
- [ ] Verify public POS build variables point to this Shop project: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON`, and `VITE_TURNSTILE_SITE_KEY`. Record variable names and masked target evidence in this plan; keep actual URLs/refs only in the private acceptance record.
- [ ] Confirm no service-role key, DB password, Platform Management token, bridge secret, Support grant or other privileged value is exposed in the browser bundle, source maps, local/session storage, URL, logs or network response.
- [ ] Confirm Auth, CAPTCHA, email/owner invitation and redirect settings are intentionally configured for the test project. Do not weaken CAPTCHA or enable unrestricted public signup to make a test pass.
- [ ] Confirm the Shop project has no production customer data. Use test identities and synthetic business data only.

## 2. Build, product identity and runtime configuration

- [ ] Build the POS preview from the PR branch with the intended public configuration. Record the commit SHA and build/deployment identity.
- [ ] Verify page title, product identity, visible branding, generated instructions and repository references say RetraSell / RetraSell POS where current identity is intended.
- [ ] Verify current repository origin is `zaighaumrana/RetraSell-POS`. The customer BYO preflight must accept supported HTTPS/SSH forms of this exact repository and reject the retired repository, the Platform repository and unrelated remotes.
- [ ] Verify the application initializes against the Shop Supabase project, not the Platform project.
- [ ] Verify real CAPTCHA challenge and Auth login work using the test owner account.
- [ ] Inspect console, network traffic and browser storage for configuration errors, unexpected legacy identity, secret leakage or cross-project requests.

## 3. Approved backend release and fresh BYO installation

The paired PR currently selects the immutable `support-v11` release. Its approved fingerprint is `caa5a5d5af74fd97fee263330582fe5eefc5a5a35f4b66252cf736eb018b1e5c`, comprising 43 migrations and 7 Edge Functions. Confirm these values against the deployed PR artifacts before installation; never edit a manifest or regenerate a fingerprint to make a mismatch disappear.

- [ ] Run the customer BYO release preflight from the actual RetraSell-POS checkout. Confirm the origin, source ancestry, manifest, catalog approval and expected SHA all pass.
- [ ] Confirm the paired Platform active selector, approved release catalog, POS manifest and POS catalog agree on `support-v11`, its SHA, migration/function counts, support requirements and fresh-install approval.
- [ ] Confirm the package source contains the expected 43 ordered migrations and 7 functions and matches the immutable approved fingerprint.
- [ ] Confirm a deliberately wrong SHA, wrong Git remote, stale/incompatible Platform release or unsupported catalog entry is rejected before any write.
- [ ] Review the exact migration/function plan and target project before applying anything. Explicitly link the CLI to the disposable Shop project and verify its ref against the private acceptance record and Dashboard. Never rely on a previously linked project or inherited CLI session.
- [ ] Execute the approved BYO installation against the disposable Shop project using the documented owner-authorized flow. Do not use production credentials or Platform credentials.
- [ ] Verify every expected migration version, function deployment, JWT setting, RLS policy, grant, extension and required backend capability after installation.
- [ ] Verify the installer reports partial failure accurately and can safely resume/reconcile without duplicating completed migrations, functions, credentials or registration.
- [ ] Verify the installed Shop is registered to the exact Platform client ID, Shop project ref, source ID and `retrasell-client-<client-id>` binding.
- [ ] Confirm the installer does not store secret-bearing pairing/runtime files, journal or support target inside either repository. Keep private files outside both checkouts and restrict file permissions.
- [ ] Confirm the generated Platform pairing filename is `retrasell-shop-pairing.env` and that the manual BYO guide expects that same filename.
- [ ] Confirm the pairing metadata keys are `retrasell-project-ref` and `retrasell-client-id`; values must match the intended Platform/Shop pair. Do not paste the file contents into chat or commit it.

## 4. Guided BYO setup and owner onboarding

- [ ] Follow the current guided BYO setup instructions from a clean operator environment using the supported Supabase CLI. Verify CLI discovery works in Windows PowerShell 5.1, including paths containing spaces and normal npm cache locations.
- [ ] Verify the installer checks the intended repository, branch/source, approved release SHA and Shop project before mutation.
- [ ] Verify authorization is explicit and scoped to the exact Shop project. Cancellation before authorization must not mutate the project.
- [ ] Verify the guided workflow creates/uses its journal outside both repositories and preserves it across interruption. Resume the same operation rather than starting a duplicate.
- [ ] Complete pairing and verify Platform observes the Shop's exact client ID, project ref, binding and source ID.
- [ ] Complete owner activation and the real six-step onboarding flow in the browser. Verify CAPTCHA, owner status, modules/configuration and the final Shop state.
- [ ] Verify the installer does not claim owner acceptance based only on a successful CLI command. The owner must inspect the independent frontend, complete real CAPTCHA login and confirm the workflow.
- [ ] Record core acceptance separately from optional Support enrollment. A core acceptance receipt must not imply Support is installed, enrolled or verified.
- [ ] Test an interrupted/paused operation and resume it. Verify the journal state and server-observed status agree, and no duplicate setup or invitation is created.
- [ ] Verify the generated pairing file and temporary secrets are not printed in terminal output, stored in logs or left in repository folders.

## 5. Platform Bridge and cross-project synchronization

Perform these checks with both PR preview deployments and both dedicated Supabase projects online.

- [x] Sign into the managed POS Shop as the test owner and confirm normal operational access. Owner reports successful login on 2026-12-24; see `S-MANAGED-LOGIN` in the acceptance record below. This records the observed managed Shop session only, not the separate fresh-BYO login case.
- [ ] Verify the Shop registers with the Platform using the exact test client ID, Shop project ref, source ID and RetraSell client binding.
- [ ] Verify Platform can read the Shop's expected health/configuration and that Shop cannot read another client's data by changing client/project identifiers.
- [ ] Verify the Platform Bridge uses separate call/source credentials and rejects missing, incorrect, revoked or mismatched credentials.
- [ ] Verify bridge health, configuration, enabled modules and onboarding status synchronize in both directions where intended.
- [ ] Verify billing/usage reporting reaches the correct Platform client and is not duplicated on retry.
- [x] **Observed subset, 2026-12-24:** Owner completed the managed Shop's first sale and reports that its event appeared in the Platform billing event log. This confirms the reported sale-event delivery path for this transaction only. It does not yet prove billing usage was applied/reconciled, attributed to the correct client in the billing ledger, or deduplicated on retry. See `S-FIRST-SALE` and `S-BILL-EVENT` below.
- [ ] Verify a Shop timeout/reload does not duplicate a paper resupply request. Confirm the RetraSell retry key is scoped to the authenticated actor and is cleared only after the exact request is authoritatively acknowledged.
- [ ] Verify Platform and Shop remain separate security boundaries: no direct browser privilege, no cross-tenant reads, and no exposure of service credentials.

## 6. Support-v11 enrollment and one-time Support handoff

- [ ] Verify the Shop release includes the approved support-v11 Support components and exact immutable runtime contract.
- [ ] Complete Platform-side Support enrollment for this test Shop. Confirm it is not confused with the Shop's local Support role or with BYO core acceptance.
- [ ] Initiate a one-time Support handoff from the authenticated Platform Master preview to the Shop preview.
- [ ] Verify the grant is short-lived, single-use, scoped to the exact Shop/client/source and removed from the URL fragment before normal Shop initialization.
- [ ] Verify the Shop accepts the valid handoff and displays the intended Support session state.
- [ ] Verify replay, expiry, altered grant, wrong client, wrong project, wrong source, missing scope and suspended/archived target are rejected.
- [ ] Verify grant material is never written to browser storage, logs, analytics, query strings or application tables.
- [ ] Verify Support authorization is enforced by the backend role/policy/function checks, not by a browser-only role flag.
- [ ] Verify the immutable support-v11 legacy runtime protocol/role identifiers remain operational. Do not rename them during this acceptance run; a successor release is required for that coordinated change.

## 7. Existing-Shop upgrade and recovery behavior

Use a second disposable Shop project or a safely restorable snapshot for upgrade testing. Do not downgrade or mutate the primary fresh-install acceptance project to manufacture an old release state.

- [ ] Prepare a Shop fixture at a supported earlier release using the documented approved artifact and isolated test data.
- [ ] Run the upgrade preflight and confirm it identifies the exact current release, target release, project and required changes.
- [ ] Verify unsupported, stale, tampered or wrong-project targets are rejected before mutation.
- [ ] Review the planned migrations/functions and authorization boundary before applying an upgrade.
- [ ] Apply the supported upgrade and verify schema, functions, RLS, JWT settings, release manifest and Platform parity afterward.
- [ ] Verify upgrade interruption/resume does not duplicate operations or fabricate migration history.
- [ ] Verify upgrade does not silently suspend a healthy Shop, disable Platform Bridge, interrupt billing or remove Support.
- [ ] Verify existing owner data, operational records, audit history and configuration remain intact.
- [ ] If no supported predecessor fixture can be safely prepared, mark this section BLOCKED/DEFERRED and resolve the test fixture before claiming full upgrade acceptance.

## 8. POS owner-operated functional walkthrough

The PR's direct POS runtime changes are narrow compared with the Platform PR, but the real Shop application and its cross-project contracts still require end-to-end use.

- [ ] Sign in as the test Shop owner with real CAPTCHA.
- [ ] Navigate the primary POS workflows in scope for the created test Shop: dashboard, retail/sales, inventory, repairs, technicians and enabled modules. Confirm data is persisted and reappears after refresh.
- [x] **Observed subset, 2026-12-24:** Owner completed the managed Shop's first sale. This is a successful human smoke test of the sale workflow; the wider module walkthrough, persistence-after-refresh and retry/idempotency checks remain pending.
- [ ] Exercise one representative create/update/read workflow in each enabled module. Do not use real customer or financial data.
- [ ] Verify module entitlements and disabled-module behavior agree with Platform configuration.
- [ ] Verify the Shop remains usable after a hard refresh, new tab, sign-out/sign-in and normal browser navigation.
- [ ] Exercise the paper resupply request path and verify exactly-once behavior across timeout/retry/reload.
- [ ] Exercise the Support handoff and return-to-normal-Shop flow.
- [ ] Check desktop and narrow/mobile layouts, loading/empty/error/success states, console errors, failed network calls and visible product identity.
- [ ] Verify no Platform-only administrator action is available to a Shop user and no Shop owner action leaks into Platform authority.

## 8A. Post-acceptance-plan change verification: retired Shop project exclusion

These checks were added after the original acceptance plan was registered. They have **not yet been performed**. Automated regression/CI is supporting evidence only; do not mark these cases PASS from CI results.

- [ ] **S-BYO-TARGET-1 — Valid disposable Shop project remains eligible:** Using the paired disposable Platform and Shop projects, run the actual BYO setup/preflight from a clean operator environment with the intended valid Shop project reference and matching Platform pairing metadata. Confirm the former permanent denylist no longer blocks a valid, correctly paired Shop target and that the installer reaches the expected authorization/next-step boundary. Do not apply migrations or deploy functions solely to satisfy this focused check. Record sanitized output and both tested PR commit SHAs.
- [ ] **S-BYO-TARGET-2 — Existing safeguards still reject mismatches:** In safe preflight-only attempts, test a malformed Shop project reference and a valid but mismatched/cross-project target or pairing value. Confirm each is rejected before provider mutation. Verify the rejection is attributable to the relevant format, pairing, public configuration or CLI visibility check, rather than the retired historical denylist. Do not use production credentials or perform writes against a mismatched target. Record sanitized evidence.

The former deleted project's reference may appear in regression fixtures, but it must not act as an active runtime blacklist. These focused checks do not replace the broader fresh BYO installation and onboarding acceptance cases above.

## 9. Defect handling and acceptance record

### Dated owner acceptance update — 2026-12-24

The owner completed a real login to the managed Shop and its first POS sale. The owner also observed the corresponding sale event logged in the Platform for billing. This is recorded as human acceptance evidence, not as a blanket pass of the full hosted test plan. The Shop and Platform request logs available during review showed successful HTTP responses for the relevant login/bridge/provisioning endpoints; those transport responses are supporting evidence and do not establish billing-ledger reconciliation. No sale amount, customer details, credentials or secret values are recorded here.


**Billing acceptance clarification — 2026-12-24:** The owner confirms that the first-sale event was not merely received/logged: the Platform frontend also displayed it as a billable event. Accordingly, `S-BILL-EVENT` is PASS for the observed transaction path. This does not certify downstream ledger reconciliation, invoice arithmetic, client attribution at database level or duplicate suppression on retry; those remain independently testable.


For every failure record: test ID, date/time (Asia/Karachi), environment label, exact project ref in the private untracked acceptance record, deployed commit SHA, user role, exact steps, expected result, actual result, sanitized screenshot/log/network evidence, severity, defect/PR reference, fix commit and retest result. Never commit hosted identifiers, secrets or personal customer data.

| Test ID | Area | Status | Evidence / defect |
|---|---|---|---|
| S-MANAGED-LOGIN | Managed Shop owner login | PASS (owner-reported) | 2026-12-24: owner successfully logged into managed Shop project `lxrwjblmrxrbxkssdgyg`. Hosted project ref is retained here because it is already part of this project’s private acceptance context; do not add credentials or secrets. |
| S-FIRST-SALE | First managed Shop POS sale | PASS (owner-reported) | 2026-12-24: owner completed the Shop's first sale. This is a human-observed successful sale workflow, not a full POS module/persistence/idempotency walkthrough. |
| S-BILL-EVENT | Shop sale event delivery and billable-event presentation in Platform | PASS (owner-reported, frontend-observed) | 2026-12-24: owner completed the first sale, observed its event logged in Platform, and confirmed the Platform frontend marked it as a billable event. Both event recording and billable-event presentation passed for this transaction. Read-only inspection of the disposable Platform database independently found the matching `bridge_events` row and linked `usage_logs` row (`module_type=BILL`, `token_count=1`, `billing_ownership=bridge`, `pricing_version=1`). The usage row is recorded but not yet invoiced (`is_invoiced=false`, `billing_cycle_id=NULL`). Invoice arithmetic, broader database-level client attribution and retry deduplication remain separate checks. |
| S-ENV | Environment isolation and preview identity | NOT STARTED | |
| S-BUILD | Build, branding, config and real Auth/CAPTCHA | NOT STARTED | |
| S-REL | support-v11 manifest/fingerprint and fresh BYO install | NOT STARTED | |
| S-BYO | Guided setup, pairing, owner acceptance and recovery | NOT STARTED | |
| S-BRIDGE | Platform/Shop registration and synchronization | NOT STARTED | |
| S-SUP | Support enrollment and one-time handoff | NOT STARTED | |
| S-UPG | Existing-Shop upgrade and recovery | NOT STARTED | |
| S-UI | POS owner walkthrough and browser checks | NOT STARTED | |
| S-BYO-TARGET-1 | Valid paired disposable Shop target accepted by BYO preflight | NOT STARTED | |
| S-BYO-TARGET-2 | Malformed/mismatched Shop target rejected before writes | NOT STARTED | |

### Exit criteria

- Every in-scope critical/high-risk case passes on the final deployed POS PR commit and its exact paired Platform PR commit.
- No unresolved critical/high severity defect, credential exposure, authorization bypass, cross-tenant data leak, duplicate operational/financial operation or unsafe migration state.
- Fresh BYO install and upgrade results match the approved release contract. Managed/BYO parity is demonstrated where both paths are in launch scope.
- Platform and POS acceptance records agree on project refs, client ID, binding, source ID, release ID and deployed commit SHAs.
- Required CI passes on the final PR heads after all fixes.
- Owner explicitly records acceptance. No PR merge, production deployment, production migration or deletion of test evidence is implied by this document.
