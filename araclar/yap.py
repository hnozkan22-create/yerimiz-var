#!/usr/bin/env python3
"""Oyundan üretilen dosyaları yapar (oyuncunun çalıştırması gerekmez):
   gezinti.html              onların olmadığı gezinti sürümü
   <çıktı>/oyun.html         her şeyi içinde tek dosya (Android uygulaması bunu kullanır)
   <çıktı>/gezinti.html      gezintinin tek dosyası
Kullanım: araclar/yap.py <çıktı klasörü>"""
import os, re, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def oku(p): return open(os.path.join(R, p), encoding='utf-8').read()
h = oku('index.html')
g = h.replace("window.YV = { surum:", "window.YV = { gezinti: true, surum:").replace('<title>Yerimiz Var</title>', '<title>Yerimiz Var: Gezinti</title>')
assert 'gezinti: true' in g
open(os.path.join(R, 'gezinti.html'), 'w', encoding='utf-8').write(g.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- Bu dosyayı araclar/yap.py, index.html dosyasından üretir. -->', 1))
def tek(s):
    bas = re.search(r'window\.YV = \{.*?\};', s).group(0)
    adlar = re.findall(r"'(\w+)'", re.search(r"\[('ayarlar'.*?)\]", s, re.S).group(1))
    i, j = s.index('<script>'), s.index('</script>') + 9
    s = s[:i] + '<script>' + bas + '</script>\n<style>' + oku('css/stil.css') + '</style>' + s[j:]
    i = s.rindex('<script>'); j = s.index('</script>', i) + 9
    return s[:i] + '\n'.join('<script>\n' + oku('js/%s.js' % a) + '</script>' for a in adlar) + s[j:]
c = sys.argv[1]; os.makedirs(c, exist_ok=True)
open(os.path.join(c, 'oyun.html'), 'w', encoding='utf-8').write(tek(h))
open(os.path.join(c, 'gezinti.html'), 'w', encoding='utf-8').write(tek(g))
