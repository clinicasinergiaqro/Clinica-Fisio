# -*- coding: utf-8 -*-
# Genera la biblioteca candidata "lote17" (17 protocolos MASTER SENIOR en revisión) y la AÑADE
# a protocolos.json SIN tocar las bibliotecas existentes. Reusa las funciones de transformación del
# generador real (docs/gen_protocolos_json.py) ejecutando SOLO sus definiciones (hasta 'LIBS='),
# por lo que NO modifica ni ejecuta el main de ese generador y produce HTML byte-fiel al del lector.
#
# Uso:  python3.13 docs/gen_lote17_candidatos.py <base_protocolos.json> <fuente.md> <out_protocolos.json>
# Determinista: el campo 'generado' se copia de la base (sin llamadas a fecha aquí).
import sys, json, re

REPO='/home/user/Clinica-Fisio'
GEN=f'{REPO}/docs/gen_protocolos_json.py'

def _load_gen_funcs():
    src=open(GEN,encoding='utf-8').read()
    cut=src.index('\nLIBS=[')          # conserva solo imports + defs + _MD; excluye el main
    g={}
    exec(compile(src[:cut],'gen_funcs','exec'), g)
    return g

def main():
    base_json, src_md, out_json = sys.argv[1], sys.argv[2], sys.argv[3]
    g=_load_gen_funcs()
    split_areas, md2html, rename_area = g['split_areas'], g['md2html'], g['rename_area']

    txt=open(src_md,encoding='utf-8').read()
    areas=split_areas(txt)             # misma lógica: parte por '## ', strip_meta oculta Fuentes/meta
    render=[]
    for titulo, body in areas:
        html, toc = md2html(body)
        render.append({'titulo':rename_area(titulo),'toc':toc,'html':html})

    base=json.load(open(base_json,encoding='utf-8'))
    ids=[b['id'] for b in base['bibliotecas']]
    assert 'lote17' not in ids, 'lote17 ya existe en la base'
    lote17={'id':'lote17',
            'titulo':'Lote 17 — MASTER SENIOR (candidatos en revisión)',
            'emoji':'🧪',
            'areas':render}
    out={'generado':base['generado'],
         'bibliotecas':base['bibliotecas']+[lote17]}   # AÑADE al final; no toca las existentes
    json.dump(out, open(out_json,'w',encoding='utf-8'), ensure_ascii=False, separators=(',',':'))
    print(f'lote17: {len(render)} áreas añadidas; bibliotecas totales: {len(out["bibliotecas"])} ({ids+["lote17"]})')
    for a in render: print(f'   · {a["titulo"][:68]}  ({len(a["html"])} B, toc {len(a["toc"])})')

if __name__=='__main__':
    main()
