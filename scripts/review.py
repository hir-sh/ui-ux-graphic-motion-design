#!/usr/bin/env python3
"""Validate a sequence of design reviews and decide when to stop delegating."""
import argparse
import json
from pathlib import Path
import sys

AREAS = ("brief", "hierarchy", "craft", "use", "access", "delivery")


def require(ok, message):
    if not ok:
        raise ValueError(message)


def text(value):
    return isinstance(value, str) and bool(value.strip())


def validate(report):
    require(isinstance(report, dict), "expected an object")
    scores = report.get("scores")
    require(isinstance(scores, dict) and set(scores) == set(AREAS),
            "score keys must be " + ", ".join(AREAS))
    findings = report.get("findings")
    require(isinstance(findings, list), "expected a findings array")
    weak, untested, material = set(), [], set()
    for area in AREAS:
        pair = scores[area]
        require(isinstance(pair, list) and len(pair) == 2 and text(pair[1]),
                f"{area} requires [score, evidence]")
        value = pair[0]
        if value is None:
            untested.append(area)
        elif value == "NA":
            require(area != "brief", "the brief always applies")
        else:
            require(type(value) is int and 0 <= value <= 4, f"invalid score for {area}")
            if value < 3:
                weak.add(area)
    require(any(type(scores[k][0]) is int or scores[k][0] is None for k in AREAS if k != "brief"),
            "at least one design dimension must apply")
    for i, issue in enumerate(findings):
        require(isinstance(issue, dict) and all(text(issue.get(k)) for k in
                ("area", "severity", "where", "effect", "fix", "test")), f"incomplete finding {i+1}")
        require(issue["area"] in AREAS and issue["severity"] in ("minor", "major", "blocker"),
                f"invalid area or severity in finding {i+1}")
        if issue["severity"] != "minor":
            material.add(issue["area"])
    require(not weak - material, "missing major or blocker finding for " + ", ".join(sorted(weak-material)))
    require(not material - weak, "major or blocker inconsistent with score for " + ", ".join(sorted(material-weak)))
    return {k: scores[k][0] for k in AREAS}, untested, material


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("rounds", type=Path, nargs="+", help="all review JSON files, oldest first")
    parser.add_argument("--check", type=Path, action="append", default=[],
                        help="current check JSON report, repeat as needed")
    args = parser.parse_args()
    require(1 <= len(args.rounds) <= 3, "at most three rounds per assignment")
    require(len({p.resolve() for p in args.rounds}) == len(args.rounds), "duplicate round path")
    reports = [json.loads(p.read_text(encoding="utf-8")) for p in args.rounds]
    scores, untested, issues = [validate(r) for r in reports][-1]
    failures, errors = [], []
    dispositions = reports[-1].get("audit_dispositions", [])
    require(isinstance(dispositions, list), "audit_dispositions must be an array")
    disposed = set()
    for i, item in enumerate(dispositions):
        require(isinstance(item, dict) and text(item.get("signal")) and text(item.get("reason"))
                and item.get("verdict") in ("keep", "justify", "remove", "replace"),
                f"incomplete audit disposition {i+1}")
        disposed.add(item["signal"])
    for path in args.check:
        data = json.loads(path.read_text(encoding="utf-8"))
        require(isinstance(data, dict) and data.get("tool") in ("web-check", "media-check", "layout-check") and
                all(isinstance(data.get(k), list) for k in ("failures", "errors")),
                f"{path} is not a check report")
        failures.extend(data["failures"])
        errors.extend(data["errors"])
        runs = data.get("runs", [])
        if data.get("tool") == "web-check" and runs and not any(run.get("signals") for run in runs):
            failures.append("missing audit signals: rerun web-check without --no-audit")
        for run in runs:
            for signal in run.get("signals", []):
                missing = "missing audit disposition: " + str(signal.get("signal"))
                if signal.get("flagged") and signal.get("signal") not in disposed and missing not in failures:
                    failures.append(missing)
    previous = [r["findings"] for r in reports[:-1]]
    repeated = bool(issues) and any(reports[-1]["findings"] == f for f in previous)
    if len(reports) == 3:
        decision = "STOP_LIMIT"
    elif repeated:
        decision = "STOP_REPEAT"
    elif issues or failures:
        decision = "FIX_AND_RECHECK"
    elif untested or errors:
        decision = "STOP_LIMITED_EVIDENCE"
    else:
        decision = "STOP_NO_MATERIAL_FINDINGS"
    print(json.dumps(dict(rounds=len(reports), scores=scores, unverified=untested,
                          material=sorted(issues), failures=failures, errors=errors,
                          decision=decision), indent=2))
    return int(bool(issues or failures or untested or errors))


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (ValueError, OSError) as exc:
        print(f"Invalid review input: {exc}", file=sys.stderr)
        sys.exit(2)
