#!/usr/bin/env python3
import json, sys, re
from pathlib import Path

REQUIRED = ["schema_version","id","type","name","version","source","license","integrity","review"]
TYPES = {"quran_text","translation","transliteration","recitation","timings","guidance","font"}


def main(path):
    data=json.loads(Path(path).read_text(encoding="utf-8"))
    errors=[]
    for key in REQUIRED:
        if key not in data: errors.append(f"missing required field: {key}")
    if data.get("type") not in TYPES: errors.append("invalid type")
    if data.get("id") and not re.match(r"^[a-z0-9._-]+$",data["id"]): errors.append("invalid id")
    lic=data.get("license",{})
    if "redistribution_allowed" not in lic: errors.append("license.redistribution_allowed is required")
    if errors:
        print("INVALID")
        for e in errors: print("-",e)
        return 1
    print("VALID manifest structure")
    if not lic.get("redistribution_allowed"):
        print("WARNING: pack is not cleared for redistribution")
    print("review status:",data.get("review",{}).get("verification_status"))
    return 0

if __name__=='__main__':
    if len(sys.argv)!=2:
        print(f"usage: {sys.argv[0]} manifest.json")
        raise SystemExit(2)
    raise SystemExit(main(sys.argv[1]))
