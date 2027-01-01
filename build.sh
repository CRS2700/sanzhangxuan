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
# Include the interactive all-module demo page
if [ -d demo ]; then cp -a demo dist/demo; fi
