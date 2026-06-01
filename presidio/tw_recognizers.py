"""
Taiwan-specific PII recognizers for Microsoft Presidio.

Recognizes:
- TW_MOBILE: Taiwan mobile numbers (09xx-xxx-xxx / 09xxxxxxxx)
- LINE_ID: LINE user IDs (@username or line.me links)
- ZH_NAME: Chinese names (common surnames + 1–2 given name chars)

Usage:
    python tw_recognizers.py  # runs demo
    from presidio.tw_recognizers import build_engine  # import for integration
"""

from presidio_analyzer import PatternRecognizer, Pattern, AnalyzerEngine
from presidio_anonymizer import AnonymizerEngine

# ── Taiwan Mobile ──────────────────────────────────────────────
# Matches: 0912-345-678, 0912 345 678, 0912345678
tw_mobile = PatternRecognizer(
    supported_entity="TW_MOBILE",
    patterns=[
        Pattern(
            "tw-mobile-hyphen",
            r"09\d{2}[-\s]?\d{3}[-\s]?\d{3}",
            0.8,
        ),
    ],
    context=["手機", "電話", "連絡", "mobile", "phone", "tel"],
)

# ── LINE ID ────────────────────────────────────────────────────
# Matches: @username or line.me/xxx
line_id = PatternRecognizer(
    supported_entity="LINE_ID",
    patterns=[
        Pattern(
            "line-id-at",
            r"@[A-Za-z0-9._-]{2,}",
            0.6,
        ),
        Pattern(
            "line-me-link",
            r"line\.me/\S+",
            0.7,
        ),
    ],
    context=["LINE", "line", "加好友", "line ID"],
)

# ── Chinese Name ───────────────────────────────────────────────
# Common Taiwanese surnames (top 20) + 1–2 given name characters.
# Low confidence by design — triggers human review, not auto-redaction.
_ZH_SURNAMES = (
    "王李張劉陳楊黃趙吳周徐孫胡朱高林何郭馬羅"
)

zh_name = PatternRecognizer(
    supported_entity="ZH_NAME",
    patterns=[
        Pattern(
            "zh-name-common",
            rf"[{_ZH_SURNAMES}][\u4e00-\u9fff]{{1,2}}",
            0.4,
        ),
    ],
    context=["家長", "爸爸", "媽媽", "先生", "小姐", "老師", "同學"],
)


def build_engine() -> AnalyzerEngine:
    """Build an AnalyzerEngine with Taiwan-specific recognizers."""
    engine = AnalyzerEngine()
    for recognizer in (tw_mobile, line_id, zh_name):
        engine.registry.add_recognizer(recognizer)
    return engine


def demo():
    """Run a quick demo with sample text."""
    analyzer = build_engine()
    anonymizer = AnonymizerEngine()

    text = "家長王小明希望老師回電 0912-345-678，LINE @moosie123"
    print(f"Original:  {text}")

    results = analyzer.analyze(text=text, language="zh")
    print(f"Entities:  {[(r.entity_type, r.start, r.end, r.score) for r in results]}")

    anonymized = anonymizer.anonymize(text=text, analyzer_results=results)
    print(f"Anonymized: {anonymized.text}")

    # Show replacement mapping
    print("\nReplacement map:")
    for item in anonymized.items:
        print(f"  {item.entity_type}: '{item.text}' → '{item.operator}'")


if __name__ == "__main__":
    demo()
