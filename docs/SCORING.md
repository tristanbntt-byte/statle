# Scoring specification

Each question awards 0–1,000 points. Seven questions produce a maximum of 7,000.

## Design goals
- Reward closeness, not lucky unit choices.
- Work for small, large, fractional and zero-valued answers.
- Explain the score in a way players can understand.
- Avoid negative scores and undefined division by zero.

## Proposed relative-error curve (tune with playtesting)
For a positive official answer A and non-negative guess G:

- relative error = |G - A| / max(|A|, scaleFloor)
- score = round(1000 × exp(-k × relative error))

Choose and document a per-question scaleFloor and k (or a shared calibrated k) so that tiny denominators do not create unfairness. For answers that can be zero or negative, use a question-specific meaningful scale rather than dividing by A. For bounded percentages/rates, consider absolute percentage-point error.

## Important implementation rules
- Normalize and validate units before scoring.
- Reject NaN, Infinity and malformed input.
- Store the raw guess, normalized guess, official answer, scoring version and awarded points.
- Use integer points after rounding.
- Keep scoring deterministic and cover edge cases with tests.
- Do not silently change a published question's answer or scoring version after play begins.

The exact curve and parameters are product decisions; calibrate against representative test questions before launch.
