"""Run with: python3 scan/test_scan.py"""
import scan


def plant(**changes):
    return {"name": "Test Solar", "place": "Lake, OH", "owner": "Test LLC", "tech": ["Solar Photovoltaic"], "mw": 100, "status": "T", "date": "2027-01"} | changes


def eia(old, new, cancelled=()):
    found = scan.compare_eia({"planned": old, "cancelled": []}, {"planned": new, "cancelled": list(cancelled)})
    return [len(lines) for lines in found.values()]  # new, slipped, cancelled


assert eia({}, {"1": plant()}) == [1, 0, 0]
assert eia({}, {"1": plant(mw=19)}) == [0, 0, 0]
assert eia({"1": plant()}, {"1": plant()}) == [0, 0, 0]
assert eia({"1": plant()}, {"1": plant(date="2027-06")}) == [0, 0, 0]
assert eia({"1": plant()}, {"1": plant(date="2027-07")}) == [0, 1, 0]
assert eia({"1": plant()}, {"1": plant(date="2028-01", status="U")}) == [0, 0, 0]
assert eia({"1": plant()}, {}, ["1"]) == [0, 0, 1]
assert eia({"1": plant()}, {}, []) == [0, 0, 0]

assert scan.sort_news("County approves 200 MW solar project in Ohio", "") == "News: new or moving"
assert scan.sort_news("Developer cancels wind project", "The Iowa plan had approval.") == "News: possible trouble"
assert scan.sort_news("Developer cancels wind project", "The site is in Spain. It cost US$20 million.") is None
assert scan.sort_news("Texas school board approves budget", "") is None

assert scan.clean("<b>@someone</b> [x](y)\n#1") == "@\u200bsomeone \\[x\\](y) \\#1"
assert scan.link("a", "https://x.com/a) b") == "[a](https://x.com/a%29%20b)"
print("ok")
