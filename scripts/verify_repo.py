#!/usr/bin/env python3
from pathlib import Path
import json, subprocess, sys
root=Path(__file__).resolve().parents[1]
required=['README.md','CONTRIBUTING.md','ROADMAP.md','docs/product/requirements.md','docs/quran-content/content-policy.md','hardware/BOM.csv','simulator/index.html','content/schemas/qpack-manifest.schema.json','tools/qpack-validator/validate_manifest.py']
missing=[p for p in required if not (root/p).exists()]
if missing:
    print('Missing required files:', *missing, sep='\n- '); sys.exit(1)
json.loads((root/'content/schemas/qpack-manifest.schema.json').read_text())
json.loads((root/'content/samples/example-reciter/manifest.json').read_text())
subprocess.check_call([sys.executable,str(root/'tools/qpack-validator/validate_manifest.py'),str(root/'content/samples/example-reciter/manifest.json')])
print('Repository structural verification passed.')
