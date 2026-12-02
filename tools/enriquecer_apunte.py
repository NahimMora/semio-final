"""Agrega a un apunte existente (content/oral/<unidad>.ts), tema por tema: `grupo`, bloques extra al final de
`bloques` (preguntas reales de final, cuadros que faltaban) y `practica` antes de `fuentes`.

Uso: python -I tools/enriquecer_apunte.py <archivo.ts> <parche.py>
El parche define CONST (texto a insertar tras el import, opcional) y TEMAS = {tema: {'grupo':..., 'bloques':..., 'practica':...}}
con los valores ya escritos como texto TypeScript.
"""
import re
import runpy
import sys

ruta, parche = sys.argv[1], sys.argv[2]
P = runpy.run_path(parche)
s = open(ruta, encoding='utf8').read()

if P.get('CONST') and P['CONST'].strip() not in s:
    m = re.search(r"^import [^\n]+\n", s, re.M)
    s = s[: m.end()] + '\n' + P['CONST'].strip() + '\n' + s[m.end():]

for tema, d in P['TEMAS'].items():
    i = s.find(f"tema: '{tema}',")
    assert i >= 0, f'no encuentro el tema {tema}'
    # límites del tema: hasta el próximo "tema: '" o el cierre de temas
    j = s.find("tema: '", i + 10)
    j = j if j >= 0 else s.find('noOlvidar', i)
    bloque = s[i:j]
    if d.get('grupo') and 'grupo:' not in bloque.split('titulo:')[0]:
        bloque = bloque.replace(f"tema: '{tema}',", f"tema: '{tema}',\n      grupo: '{d['grupo']}',", 1)
    if d.get('bloques'):
        k = bloque.find('\n      ],\n      oral:')
        assert k >= 0, f'{tema}: no encuentro el cierre de bloques'
        bloque = bloque[:k] + '\n' + d['bloques'].rstrip() + bloque[k:]
    if d.get('practica'):
        assert 'practica:' not in bloque, f'{tema}: ya tiene práctica'
        k = bloque.find('\n      fuentes:')
        assert k >= 0, f'{tema}: no encuentro fuentes'
        bloque = bloque[:k] + '\n      practica: ' + d['practica'].strip() + ',' + bloque[k:]
    s = s[:i] + bloque + s[j:]

open(ruta, 'w', encoding='utf8').write(s)
print('ok', ruta, len(P['TEMAS']), 'temas')
