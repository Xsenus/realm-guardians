# Only connect to the existing, dedicated test database using the limited local role.
$ErrorActionPreference = 'Stop'
$secret = Join-Path $env:USERPROFILE '.codex\mcp-local\dbhub\realm-guardians-vk-test.dpapi'
$previous = @{}
foreach ($name in 'PGHOST','PGPORT','PGDATABASE','PGUSER','PGPASSWORD','PGSSLMODE') {
  $previous[$name] = [Environment]::GetEnvironmentVariable($name)
}
Push-Location (Join-Path $PSScriptRoot '..')
try {
  $env:PGHOST='127.0.0.1'
  $env:PGPORT='5433'
  $env:PGDATABASE='realm_guardians_vk_test'
  $env:PGUSER='realm_guardians_vk_test_app'
  $env:PGSSLMODE='disable'
  $env:PGPASSWORD=[System.Net.NetworkCredential]::new('',(ConvertTo-SecureString (Get-Content -LiteralPath $secret -Raw).Trim())).Password
  & node scripts/vk-server-test.mjs
  if ($LASTEXITCODE) { throw 'Server integration tests failed' }
} finally {
  foreach ($key in $previous.Keys) { [Environment]::SetEnvironmentVariable($key, $previous[$key]) }
  Pop-Location
}
