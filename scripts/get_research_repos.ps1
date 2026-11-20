# Download the design and motion reference repos into .\research (ignored by git). Read-only study material:
# see docs/REPOS.md for what each is for and what its licence allows. Run from the repo root:  .\scripts\get_research_repos.ps1
$repos = @{
  "shaders"           = "https://github.com/paper-design/shaders"
  "motion-primitives" = "https://github.com/ibelick/motion-primitives"
  "Hyperiux"          = "https://github.com/Hyperiux-Immersion-Labs/hyperiux-components"
  "better-design"     = "https://github.com/marvkr/better-design"
  "ui-layouts"        = "https://github.com/ui-layouts/ui-layouts"
  "trickle"           = "https://github.com/akaieuan/trickle-UI-kit"
  "canvas-ui"         = "https://github.com/DavidHDev/canvas-ui"
  "superdesign"       = "https://github.com/superdesigndev/superdesign"
  "lemo-opuscar"      = "https://github.com/lemomo-ai/lemo-opuscar"
  "cursify"           = "https://github.com/ui-layouts/cursify"
  "taste-skill"       = "https://github.com/Leonxlnx/taste-skill"
  "design-taste"      = "https://github.com/madebymustafa/design-taste"
  "video-director"    = "https://github.com/SallyRS/video-director"
}
New-Item -ItemType Directory -Force research | Out-Null
foreach ($name in $repos.Keys) {
  $dest = Join-Path "research" $name
  if (Test-Path $dest) { Write-Host "have $name" } else { git clone --depth 1 $repos[$name] $dest }
}
