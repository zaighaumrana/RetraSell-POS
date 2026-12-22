# Existing Shop backend upgrades

28 October 2026. Start in Platform → Controlled Backend Upgrade → Customer CLI
instructions for the ten guided stages, then use the authoritative
[controlled backend upgrade procedure](CONTROLLED_BACKEND_UPGRADES.md) for BYO and
the live Master Platform approval/executor for Managed Shops.

Customer preflight is `node scripts/release-preflight.mjs --expected-sha APPROVED_SHA256`;
it uses approved Shop metadata without private Platform source. Internal paired
`npm run release:check` still needs compatible reviewed Shop/Platform checkouts.
Use native `supabase` from PATH, installed through the official Scoop bucket on
Windows; no package runner or mandatory executable path is required.

As of 22 December 2026, **support-v11** is the sole approved fresh release:
43 migrations, seven functions, 13 requirements, SHA-256
`caa5a5d5af74fd97fee263330582fe5eefc5a5a35f4b66252cf736eb018b1e5c`.
Support-v10 remains supported for existing installations but is not approved for
new installations; earlier releases retain their individual historical policies.
Platform's active selector and approval catalog, plus the Shop BYO manifest and
catalog, agree on v11. The Platform and Shop source checks do not themselves prove
a customer's installed source; each existing-Shop upgrade still requires the live
Master review/approval/executor and a customer-specific exact-source assessment.
Preserve original pins, pairing, owner, credentials, journals and checkpoint history.

The former ungated terminal Managed path and BYO apply without separate Master
clearance are superseded and refused. Do not use those commands or setup-tool
recovery flags. The primary guide includes exact-source assessment, approval,
customer apply and original-job recovery. New empty-project provisioning uses
[BYO_GUIDED_SETUP.md](BYO_GUIDED_SETUP.md).

The current in-app guide uses the original fresh wizard’s Where/prerequisite/task/
success/recovery model. Copy each complete PowerShell block: it restores context in
new terminals, checks exit status and validates the actual report before PASS.
STOP means failed or blocked, never successful assessment. The stage selector and
Back/Next only browse instructions; they do not record backend verification.

For older clean M2 checkouts with a missing script, use the guide’s guarded fetch +
--ff-only recovery. Dirty, wrong-branch or divergent work must stop for owner review.
Restore original private folders/journals; reports use new unique names. Developer
paired parity stays separate from customer preflight.
