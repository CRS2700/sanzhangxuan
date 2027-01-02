#!/bin/bash
set -eu

# Run in the root of the repository to produce a dist/ directory.
mkdir -p dist
# Copy fonts and images
cp -a fonts images dist
# Copy and minify CSS
mkdir -p dist/css
cp sigma.css dist/css
npm run minify
[[ -f dist/css/sigma.min.css ]]
# English-sourced localized bundle (2027-01-03)
if [ -d en ]; then
  cp -a en dist/en
  mkdir -p dist/en/fonts dist/en/images
  cp -a fonts/. dist/en/fonts/
  cp -a images/. dist/en/images/
fi
# Include the interactive all-module demo page
if [ -d demo ]; then cp -a demo dist/demo; fi
