// Shop project refs are operator-supplied and validated by format here.
// Pairing metadata, public configuration and Supabase CLI visibility checks
// establish the selected target. Do not permanently blacklist retired projects.
export function validClientId(value){return /^[1-9][0-9]*$/.test(String(value))&&Number.isSafeInteger(Number(value))&&Number(value)<=2147483647}
export function validShopProject(ref){return /^[a-z]{20}$/.test(ref||'')}
