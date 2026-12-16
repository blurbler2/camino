from datetime import datetime, timezone, timedelta
from email.utils import format_datetime
from unittest import TestCase
import json

import news

NOW = datetime(2026,12,16,16,tzinfo=timezone.utc)

def rss(title='El Gobierno convoca al Congreso', url='https://elpais.com/espana/article', days=0):
    stamp = format_datetime(NOW-timedelta(days=days))
    return f"""<rss><channel><item><title><![CDATA[{title}]]></title>
    <link>{url}</link><pubDate>{stamp}</pubDate></item></channel></rss>""".encode()


class NewsTests(TestCase):
    def articles(self,*args,**kwargs):
        return news.parse(rss(*args,**kwargs),'España',NOW)

    def test_safety_and_age(self):
        for url in ['javascript:alert(1)','http://elpais.com/', 'https://elpais.com.badhost.example',
                    'https://elpais.com@badhost.example/', 'https://evil.example/']:
            self.assertFalse(self.articles(url=url))
        self.assertFalse(self.articles(days=6))
        self.assertFalse(self.articles(days=-1))
        self.assertFalse(self.articles('<img onerror=alert(1)> El Gobierno'))
        self.assertFalse(self.articles('Este anuncio no contiene palabras del glosario'))
        with self.assertRaises(ValueError):
            news.parse(b'<!DOCTYPE rss><rss/>','España',NOW)
        with self.assertRaises(ValueError):
            news.parse(b'x'*(news.LIMIT+1),'España',NOW)

    def test_forms_and_duplicates(self):
        data=self.articles('Los incendios forestales afectan a tres provincias')
        articles=news.select({'España':data,'México':data},NOW)
        self.assertEqual(len(articles),1)
        self.assertEqual([x['form'] for x in articles[0]['hits']],['incendios forestales','afectan'])
        self.assertEqual(news.FORMS['afectar'],articles[0]['hits'][1]['id'])
        self.assertFalse(self.articles('El desgobierno preocupa a los vecinos'))

    def test_cut_and_normalize(self):
        a=self.articles('Una noticia con muchas más palabras de las habituales y una última referencia a las elecciones')
        snippet=news.select({'España':a},NOW)[0]['title']
        self.assertTrue(snippet.startswith('…'))
        self.assertIn('elecciones',snippet)
        self.assertLessEqual(len(snippet.split()),14)

    def test_network_failure(self):
        def fake(url):
            if url.endswith('mexico/portada'):
                return rss()
            raise TimeoutError()
        from contextlib import redirect_stderr
        import io
        with redirect_stderr(io.StringIO()):
            edition=news.generate(NOW,fake)
        self.assertEqual(edition['feeds'],1)
        self.assertEqual(len(edition['stories']),1)

    def test_bundled_edition(self):
        edition=json.loads(news.OUTPUT.read_text(encoding='utf8'))
        seen=set()
        for a in edition['stories']:
            self.assertTrue(news.safe_url(a['url']))
            self.assertIn(a['region'],news.SOURCES)
            for hit in a['hits']:
                self.assertIn(hit['form'],a['title'])
                self.assertEqual(news.FORMS[hit['form'].lower()],hit['id'])
                self.assertNotIn(hit['id'],seen)
                seen.add(hit['id'])
