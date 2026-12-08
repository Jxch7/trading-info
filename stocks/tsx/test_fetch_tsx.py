"""Offline test of fetch_tsx.py with canned Yahoo-shaped responses: python3 -m unittest test_fetch_tsx.py"""
import json
import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(__file__))
import fetch_tsx as F  # noqa: E402

DAY = 86400
T0 = 1764599400  # 2025-12-01 14:30 UTC = 9:30 Toronto


def chart_daily(n=520, off=-18000):
    ts = [T0 + i * DAY for i in range(n)]
    c = [100 + i * 0.1 for i in range(n)]
    c[5] = None  # a hole Yahoo sometimes leaves
    return {'chart': {'result': [{'meta': {'currency': 'CAD', 'gmtoffset': off, 'regularMarketPrice': 152.3, 'regularMarketTime': ts[-1] + 3600,
                                           'fullExchangeName': 'Toronto', 'longName': 'Royal Bank of Canada', 'fiftyTwoWeekHigh': 160, 'fiftyTwoWeekLow': 90},
                                  'timestamp': ts, 'indicators': {'quote': [{'open': c, 'high': c, 'low': c, 'close': c, 'volume': [1000] * n}]}}], 'error': None}}


def chart_intra():
    ts = [T0 - DAY + 300 * i for i in range(5)] + [T0 + 300 * i for i in range(10)]
    return {'chart': {'result': [{'meta': {'gmtoffset': -18000}, 'timestamp': ts, 'indicators': {'quote': [{'close': [150 + i * 0.1 for i in range(15)]}]}}]}}


SEARCH = {'quotes': [{'symbol': 'RY.TO', 'longname': 'Royal Bank of Canada', 'sectorDisp': 'Financial Services', 'industryDisp': 'Banks'}],
          'news': [{'uuid': 'a1', 'title': 'Royal Bank beats estimates', 'publisher': 'Reuters', 'link': 'https://example.com/a', 'providerPublishTime': 4102444800,
                    'thumbnail': {'resolutions': [{'url': 'https://example.com/big.jpg', 'width': 1200}, {'url': 'https://example.com/s.jpg', 'width': 140}]}},
                   {'uuid': 'a2', 'title': 'bad link', 'link': 'javascript:alert(1)', 'providerPublishTime': 4102444800}]}
SUMMARY = {'quoteSummary': {'result': [{
    'assetProfile': {'sector': 'Financial Services', 'industry': 'Banks - Diversified', 'longBusinessSummary': 'Royal Bank of Canada operates as a diversified financial service company.', 'website': 'https://www.rbc.com', 'fullTimeEmployees': 94000, 'country': 'Canada'},
    'summaryDetail': {'trailingPE': {'raw': 14.2}, 'dividendYield': {'raw': 0.034}, 'beta': {'raw': 0.85}},
    'defaultKeyStatistics': {'trailingEps': {'raw': 10.7}, 'sharesOutstanding': {'raw': 1.41e9}, '52WeekChange': {'raw': 0.21}},
    'financialData': {'profitMargins': {'raw': 0.29}, 'revenueGrowth': {'raw': 0.08}, 'returnOnEquity': {'raw': 0.15}, 'debtToEquity': {'raw': 180.0}, 'targetMeanPrice': {'raw': 175}, 'numberOfAnalystOpinions': {'raw': 14}},
    'price': {'longName': 'Royal Bank of Canada', 'currency': 'CAD', 'marketCap': {'raw': 2.1e11}, 'exchangeName': 'Toronto'},
    'recommendationTrend': {'trend': [{'period': '0m', 'strongBuy': 4, 'buy': 6, 'hold': 4, 'sell': 0, 'strongSell': 0}]},
    'earningsHistory': {'history': [{'epsActual': {'raw': 2.9}, 'epsEstimate': {'raw': 2.8}, 'surprisePercent': {'raw': 0.035}, 'quarter': {'raw': 1759190400}}]},
    'calendarEvents': {'earnings': {'earningsDate': [{'raw': 4102444800}], 'earningsAverage': {'raw': 3.0}, 'revenueAverage': {'raw': 1.6e10}}},
}]}}


def fake_get_json(url):
    if 'NOPE' in url:
        return {'chart': {'result': None, 'error': {'description': 'No data found, symbol may be delisted'}}}
    if '/chart/' in url:
        return chart_intra() if 'interval=5m' in url else chart_daily()
    if '/search' in url:
        return SEARCH
    if 'quoteSummary' in url:
        return SUMMARY
    raise AssertionError(url)


class T(unittest.TestCase):
    def setUp(self):
        F.get_json = fake_get_json
        F.get_crumb = lambda: 'abc'
        F.time.sleep = lambda s: None

    def test_norm(self):
        self.assertEqual(F.norm('shop'), 'SHOP.TO')
        self.assertEqual(F.norm('rci.b'), 'RCI-B.TO')
        self.assertEqual(F.norm('ABC.V'), 'ABC.V')
        self.assertEqual(F.norm('RCI.B.TO'), 'RCI-B.TO')
        self.assertIsNone(F.norm('# comment'))

    def test_full_run(self):
        with tempfile.TemporaryDirectory() as d:
            sf = os.path.join(d, 's.txt')
            open(sf, 'w').write('RY.TO  # bank\nshop\nNOPE.TO\nry\n')
            F.main(sf, d)
            ry = json.load(open(os.path.join(d, 'tsx', 'RY.TO.json')))
            self.assertEqual(len(ry['daily']), 519)  # the empty bar is dropped
            self.assertEqual(ry['daily'][0]['d'], '2025-12-01')  # Toronto date, not UTC
            self.assertEqual(len(ry['intraday']), 10)  # today only
            self.assertEqual(ry['news'][0]['image'], 'https://example.com/s.jpg')
            self.assertEqual(len(ry['news']), 1)  # unsafe link dropped
            self.assertEqual(ry['figures']['pe'], 14.2)
            self.assertEqual(ry['figures']['divYield'], 3.4)
            self.assertEqual(ry['figures']['debtEq'], 1.8)
            self.assertEqual(ry['rec'][0]['buy'], 6)
            self.assertEqual(ry['earnings']['next'], '2100-01-01')
            self.assertIn('diversified', ry['summary'])
            self.assertEqual(ry['sector'], 'Financial Services')
            bad = json.load(open(os.path.join(d, 'tsx', 'NOPE.TO.json')))
            self.assertIn('delisted', bad['error'])
            idx = json.load(open(os.path.join(d, 'tsx', 'index.json')))
            self.assertEqual([x['sym'] for x in idx['symbols']], ['RY.TO', 'SHOP.TO', 'NOPE.TO'])  # 'ry' deduped
            # second run keeps news and skips company details (fresh)
            F.main(sf, d)
            ry2 = json.load(open(os.path.join(d, 'tsx', 'RY.TO.json')))
            self.assertEqual(ry2['infoAt'], ry['infoAt'])


if __name__ == '__main__':
    unittest.main()
