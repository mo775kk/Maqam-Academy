# Maqam Academy | أكاديمية مقام القرآنية

منصة تعليمية مجانية مستقلة لتعلم القرآن الكريم، والتجويد، والحفظ والمراجعة، والتدريب الصوتي، والتعرف المنضبط إلى المقامات.

**النسخة الحية:** https://mo775kk.github.io/Maqam-Academy/  
**الدليل العربي:** [README_AR.md](README_AR.md)  
**ميثاق الأمانة العلمية والخصوصية والاستدامة:** [docs/ACADEMY_CHARTER_AR.md](docs/ACADEMY_CHARTER_AR.md)  
**المخطط التقني:** [MASTER_TECHNICAL_BLUEPRINT_AR.md](MASTER_TECHNICAL_BLUEPRINT_AR.md)  
**معايير الجودة:** [QUALITY_STANDARDS_AR.md](QUALITY_STANDARDS_AR.md)

## Project principles

- Free access to core learning features.
- Quran text and tajweed content must be verified by qualified reviewers.
- Tajweed correctness takes priority over melodic practice.
- Audio pitch analysis is an educational signal measurement, not an automated tajweed ruling or a definitive maqam classifier.
- User recordings remain local by default; no external upload without clear consent.
- Only original, licensed, or explicitly authorized recitations may be distributed.
- Planned or experimental features must never be presented as production-ready.

## Current application areas

The repository includes the Arabic PWA, learning modules, recitation/audio workspaces, local progress and backup features, an Android application project, and automated website checks. Availability and maturity vary by feature; consult the Arabic documentation and in-app notices for limitations.

## Development checks

The GitHub Actions workflows validate JavaScript syntax, manifest and local asset references, schema checks, browser interactions, and Android build output. A successful CI run confirms the checks configured in that workflow; it does not replace expert review of Quranic content or testing on a range of real devices.

## Contributing

Please report reproducible technical issues with the affected screen, device/browser, steps, and expected behavior. Quran text, tajweed, waqf/ibtida, and recitation examples require qualified human review before being merged or published.

See [the Arabic project guide](README_AR.md) for setup, feature details, and release notes.
