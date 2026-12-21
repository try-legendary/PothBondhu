#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
mkdir -p build/demo docs
javac --release 17 -encoding UTF-8 -d build/demo src/Planner.java demo/ExportDemo.java
java -cp build/demo ExportDemo > docs/data.js
cp web/app.js web/style.css demo/preview.js docs/
sed -e 's|href="/style.css"|href="./style.css"|' -e 's|<script defer src="/app.js"></script>|<script defer src="./data.js"></script><script defer src="./preview.js"></script><script defer src="./app.js"></script>|' web/index.html > docs/index.html
