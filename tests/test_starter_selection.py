import json
import unittest
from unittest.mock import patch

from feed_llm_less.briefing import briefing, priority, starter_indices
from feed_llm_less.render import render


def report_with_rows(count):
    rows = [dict(repository="example", path=f"file-{index % 9}.py", lines=index % 5,
                 bytes=index, longest_line=1, review={"action": "check-owner" if index % 3 else "inspect"})
            for index in range(count)]
    return {"rows": rows, "repositories": [{"name": "example", "root": "/example", "complete": True}]}


class StarterSelectionTests(unittest.TestCase):
    def test_selection_matches_full_stable_sort(self):
        for count in (0, 1, 12, 13, 1000):
            with self.subTest(count=count):
                rows = report_with_rows(count)["rows"]
                expected = sorted(range(count), key=lambda index: priority(rows[index]))[:12]
                self.assertEqual(starter_indices(rows), expected)

    def test_html_and_terminal_share_one_selection(self):
        report = report_with_rows(1000)
        with patch("feed_llm_less.briefing.priority", wraps=priority) as calls:
            html = render(report)
        payload = html.split('<script id="data" type="application/json">')[1].split("</script>")[0]
        data = json.loads(payload)
        self.assertEqual(calls.call_count, len(report["rows"]))
        self.assertEqual(data["default_rows"], starter_indices(report["rows"]))
        self.assertEqual(data["briefing"], briefing(report))
        self.assertIn("Count repeated work", data["guidance"])
        self.assertEqual(data["briefing"].count("Count repeated work"), 1)

    def test_explicit_iterable_stays_bounded(self):
        report = report_with_rows(30)
        rows = report["rows"][5:25]
        text = briefing(report, iter(rows))
        self.assertIn("12 of 20", text)
        self.assertEqual(text, briefing(report, rows))
