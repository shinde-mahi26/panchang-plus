$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$androidStudioJbr = 'C:\Program Files\Android\Android Studio\jbr'
$androidSdk = Join-Path $env:LOCALAPPDATA 'Android\Sdk'

if (-not $env:JAVA_HOME -and (Test-Path (Join-Path $androidStudioJbr 'bin\java.exe'))) {
  $env:JAVA_HOME = $androidStudioJbr
}

if (-not $env:ANDROID_HOME -and (Test-Path $androidSdk)) {
  $env:ANDROID_HOME = $androidSdk
}

if (-not $env:ANDROID_SDK_ROOT -and $env:ANDROID_HOME) {
  $env:ANDROID_SDK_ROOT = $env:ANDROID_HOME
}

if (-not $env:JAVA_HOME -or -not (Test-Path (Join-Path $env:JAVA_HOME 'bin\java.exe'))) {
  throw 'JAVA_HOME is not set and Android Studio bundled Java was not found.'
}

$env:Path = @(
  (Join-Path $env:JAVA_HOME 'bin')
  (Join-Path $env:ANDROID_HOME 'platform-tools')
  (Join-Path $env:ANDROID_HOME 'cmdline-tools\latest\bin')
  $env:Path
) -join ';'

Set-Location $repoRoot
npm.cmd run android:sync
Set-Location (Join-Path $repoRoot 'android')
.\gradlew.bat assembleDebug

$apk = Join-Path $repoRoot 'android\app\build\outputs\apk\debug\app-debug.apk'
Write-Host "APK ready: $apk"
