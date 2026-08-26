# GitHub Launch Guide

## 1. Create the repository

Suggested name: `QuranPrompter`

Suggested description:

> Open-source offline Qur’an speaker and wall-projection teleprompter hardware.

Recommended repository topics:

`quran`, `open-hardware`, `embedded`, `esp32`, `kicad`, `freecad`, `accessibility`, `offline-first`, `audio`, `projector`

## 2. Initialize locally

```bash
git init
git branch -M main
git add .
git commit -m "Initial QuranPrompter open-source hardware specification"
```

## 3. Configure Git LFS

```bash
git lfs install
git lfs track "*.step" "*.FCStd" "*.3mf" "*.mp3" "*.opus" "*.wav"
git add .gitattributes
git commit -m "Configure Git LFS"
```

## 4. Add remote and push

```bash
git remote add origin git@github.com:YOUR_ORG/QuranPrompter.git
git push -u origin main
```

## 5. GitHub settings

Enable:

- Issues
- Discussions
- Projects
- GitHub Actions
- Security advisories

Recommended branch protection for `main` once there are multiple contributors:

- require pull request,
- require at least one review,
- require CI checks,
- block force pushes,
- require CODEOWNERS review for canonical Arabic content once reviewers are assigned.

## 6. Create labels

Use `.github/labels.yml` as the desired label list. Import with your preferred GitHub label-sync tool or create them manually.

## 7. Seed issues

Convert `docs/contributing/starter-issues.md` into GitHub issues. The first project milestone should prioritize projector research, P0 simulator, Arabic optical testing, DevBoard architecture and editable Core CAD.

## 8. Public launch status

Keep the README banner:

> STATUS: concept / early prototyping

until a physical prototype validates the key hardware assumptions.

## 9. Release licensing

Before public release, confirm the license selections documented in `LICENSES/README.md` and ensure complete authoritative license texts are present.
