#!/bin/bash
cd "$(dirname "$0")" || exit 1
curl -fL --retry 2 'https://upload.wikimedia.org/wikipedia/commons/3/3d/University_of_Montana_logo_%282013%29.svg' -o um-logo.svg.tmp && mv um-logo.svg.tmp um-logo.svg && echo 'Logo installed. Refresh the Atlas.'
