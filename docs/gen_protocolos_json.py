# -*- coding: utf-8 -*-
# Genera protocolos.json (raíz del repo) desde las 4 bibliotecas docs/biblioteca_*.md
# (ortopedia · agentes · msk · derma) para el lector 📋 Protocolos de la app.
# Correr con python3.13 (tiene python-markdown; el python3=3.11 NO).
# Capa de PRESENTACIÓN: NO cambia el texto clínico. Transforma a HTML + pastillas [verificar],
# limpia ruido de dev, convierte tablas ASCII → <table> responsive, colorea semáforo/peligro,
# añade data-labels y enlaces §N. docs/ está en el ignore de firebase → este .py NO se sirve.
import re, json, unicodedata, datetime
import markdown as MD

DOCS='/home/user/Clinica-Fisio/docs'
OUT='/home/user/Clinica-Fisio/protocolos.json'

def norm(s):
    s=''.join(c for c in unicodedata.normalize('NFD',s) if unicodedata.category(c)!='Mn')
    s=re.sub(r'[^a-z0-9 ]',' ',s.lower())
    return re.sub(r'\s+',' ',s).strip()

# headings cuya sub-sección se ELIMINA del lector (ruido para el fisio; queda en docs/)
STRIP_RE = re.compile(r'(^fuentes\b)|incertidumbre|(^nota de metodo)|(^notas de metodo)|(notas transversales de incertidumbre)|(^nota de uso)|(^notas para quien)|(^nota de integracion)|(^nota final)|(^observacion para la integracion)')

def heading_level(line):
    m=re.match(r'^(#{1,6}) ',line)
    return len(m.group(1)) if m else None

def strip_meta(body):
    lines=body.split('\n'); out=[]; i=0; n=len(lines)
    while i<n:
        lvl=heading_level(lines[i])
        if lvl is not None:
            txt=norm(re.sub(r'^#{1,6} ','',lines[i]))
            txt=re.sub(r'^\d+\s+','',txt)   # tolerar numeración: "12. Fuentes"/"13 Incertidumbres" → quita el nº para el match meta
            if STRIP_RE.search(txt):
                # saltar hasta el próximo heading de nivel <= lvl
                i+=1
                while i<n:
                    l2=heading_level(lines[i])
                    if l2 is not None and l2<=lvl: break
                    i+=1
                continue
        out.append(lines[i]); i+=1
    return '\n'.join(out).strip()

def split_areas(txt, skip_prefixes=()):
    """Divide por headings '## ' (nivel 2). Devuelve [(titulo, body_md)]."""
    lines=txt.split('\n')
    # localizar índices de '## '
    idxs=[i for i,l in enumerate(lines) if re.match(r'^## ',l)]
    areas=[]
    for k,start in enumerate(idxs):
        end=idxs[k+1] if k+1<len(idxs) else len(lines)
        titulo=re.sub(r'^## ','',lines[start]).strip()
        nt=norm(titulo)
        if any(nt.startswith(p) for p in skip_prefixes):
            continue
        body='\n'.join(lines[start+1:end]).strip()
        body=strip_meta(body)
        if not body: continue
        areas.append((titulo, body))
    return areas

from markdown.extensions.toc import slugify as _mdslug
def _slug(v,s):
    try: return 'bp-'+_mdslug(v,s)
    except Exception: return 'bp-x'
_MD=MD.Markdown(extensions=['tables','fenced_code','sane_lists','attr_list','toc'],
                extension_configs={'toc':{'slugify':_slug}})
def _tag_li(m):
    inner=m.group(1)
    t=re.sub(r'^\s*(<strong>)?\s*','',inner).lower()
    def hit(*pats): return any(re.match(p,t) for p in pats)
    # BANDERA ROJA embebida en lista (señal fuerte): 🚩 · "cauda equina" · "banderas rojas:" (listándolas)
    if ('🚩' in inner) or re.search(r'cauda equina|banderas? rojas?\s*[:：]', t):
        return '<li class="L-flag">%s</li>'%re.sub(r'^\s*(<strong>\s*)?🚩\s*',r'\1',inner)
    if hit(r'fase\s'):
        return '<li class="L-phase">%s</li>'%inner
    if hit(r's[íi]\s*[:：]', r'qu[ée]\s+s[íi]\s*[:：]'):
        v=re.sub(r'^\s*(<strong>\s*)?(qu[ée]\s+)?s[íi]\s*[:：]\s*(</strong>\s*)?','',inner,count=1,flags=re.I)
        return '<li class="L-si">%s</li>'%v
    if hit(r'no\s*[:：]', r'qu[ée]\s+no\s*[:：]'):
        v=re.sub(r'^\s*(<strong>\s*)?(qu[ée]\s+)?no\s*[:：]\s*(</strong>\s*)?','',inner,count=1,flags=re.I)
        return '<li class="L-no">%s</li>'%v
    if hit(r'(restricc|evitar\s*[:：]|precauc|no\s+aplicar)'): return '<li class="L-prec">%s</li>'%inner
    if hit(r'(avanzar|avance\b|criterios?\s+(para|de)\b|progres|alta\b|retorno\b)'): return '<li class="L-goal">%s</li>'%inner
    if hit(r'(metas?\b|objetivo)'): return '<li class="L-meta">%s</li>'%inner
    return m.group(0)

def enrich(html):
    """Capa de presentación: resalta fases, banderas y etiqueta SÍ/NO/precaución/criterio/meta. NO cambia el texto clínico."""
    # [verificar] (y variantes) → pastilla ámbar discreta en vez de caja de código gris.
    # Cubre las que van entre backticks (código) y las escritas en texto plano (consistencia).
    html=re.sub(r'<code>\[verificar([^\]<]*)\]</code>',
                r'<span class="bib-verif" title="dato a confirmar contra la fuente">verificar\1</span>', html)
    html=re.sub(r'\[verificar([^\]<]*)\]',
                r'<span class="bib-verif" title="dato a confirmar contra la fuente">verificar\1</span>', html)
    # ENCUADRE (bloque "de un vistazo" al inicio del protocolo): marcar el blockquote y sus 3 líneas
    html=re.sub(r'<blockquote>\s*<p><strong>(📋 Encuadre[^<]*)</strong></p>',
                r'<blockquote class="bib-encuadre">\n<p class="enc-h"><strong>\1</strong></p>', html)
    html=re.sub(r'<p><strong>(🎯[^<]*)</strong>', r'<p class="enc-ind"><strong>\1</strong>', html)
    html=re.sub(r'<p><strong>(⛔[^<]*)</strong>', r'<p class="enc-ci"><strong>\1</strong>', html)
    html=re.sub(r'<p><strong>(⚠️[^<]*)</strong>', r'<p class="enc-prec"><strong>\1</strong>', html)
    # ETIQUETAS de agente físico (biblioteca Agentes): color a Indicaciones/Contraindicaciones/Precauciones
    html=re.sub(r'<p><strong>(Indicaciones[^<]*)</strong>', r'<p class="af-ind"><strong>\1</strong>', html)
    html=re.sub(r'<p><strong>(Contraindicaciones[^<]*)</strong>', r'<p class="af-ci"><strong>\1</strong>', html)
    html=re.sub(r'<p><strong>(Precauciones[^<]*)</strong>', r'<p class="af-prec"><strong>\1</strong>', html)
    # encabezados de FASE (p en negrita y h4/h5)
    html=re.sub(r'<p><strong>((?:Fase|FASE)\b[^<]*)</strong>', r'<p class="ph"><strong>\1</strong>', html)
    html=re.sub(r'<(h[3-5])([^>]*)>(\s*(?:Fase|FASE)\b[^<]*)</\1>', r'<\1\2 class="ph">\3</\1>', html)
    # MOLDE semana-a-semana (guías operativas tipo "guía master"): bandas navy por ventana temporal
    html=re.sub(r'<(h[3-6])([^>]*)>(\s*(?:RUTA\b|SEMANA\b|SEM\b|MES\b|MESES\b|D[IÍ]A\b|D[IÍ]AS\b)[^<]*)</\1>',
                r'<\1\2 class="ph">\3</\1>', html, flags=re.I)
    # nota de "Apoyo / muletas" (estado de carga de la ventana)
    html=re.sub(r'<p><strong>(Apoyo\b[^<]*)</strong>', r'<p class="bib-apoyo"><strong>\1</strong>', html)
    # encabezados de peligro (banderas rojas / contraindicaciones) — insensible a may/min
    html=re.sub(r'<(h[3-5])([^>]*)>([^<]*(?:bandera|contraindicac|🚩|🛑|⛔)[^<]*)</\1>', r'<\1\2 class="danger">\3</\1>', html, flags=re.I)
    # items de lista por etiqueta (evita los que contienen sub-listas)
    html=re.sub(r'<li>((?:(?!</li>|<[uo]l[ >]).)*?)</li>', _tag_li, html, flags=re.S)
    return html

def _tarjetas_molde(html):
    """MOLDE semana-a-semana: convierte los blockquotes de tarjeta en verde (YA PUEDE) y rojo
    (TODAVÍA NO). markdown FUNDE blockquotes contiguos separados por 1 línea en blanco → el
    'TODAVÍA NO' queda dentro del mismo <blockquote> que 'YA PUEDE'; aquí se PARTE en dos."""
    def per_bq(m):
        inner=m.group(1)
        if not re.match(r'\s*<p><strong>\s*(?:✅|✓)\s*YA PUEDE', inner):
            return m.group(0)
        inner=re.sub(r'^(\s*)<p><strong>\s*(?:✅|✓)\s*YA PUEDE',
                     r'\1<p class="yp-h"><strong>✅ YA PUEDE', inner, count=1)
        inner=re.sub(r'<p><strong>\s*(?:🚫|✗|❌|⛔)\s*TODAV[IÍ]A NO\s*</strong></p>',
                     '</blockquote>\n<blockquote class="bib-todavia"><p class="tn-h"><strong>🚫 TODAVÍA NO</strong></p>',
                     inner, count=1)
        # dentro de una tarjeta los bullets van PLANOS (el color de la tarjeta ya dice sí/no):
        # quita las etiquetas L-* que _tag_li pudo poner (p.ej. "Progresar…" → L-goal)
        inner=re.sub(r'<li class="L-[a-z]+">', '<li>', inner)
        return '<blockquote class="bib-yapuede">'+inner+'</blockquote>'
    return re.sub(r'<blockquote>(.*?)</blockquote>', per_bq, html, flags=re.S)

def _danger_zone(html):
    """Propaga el rojo de peligro a las SUBsecciones dentro de una sección de banderas rojas /
    contraindicaciones (p. ej. 3.1 Cauda equina, 3.2 Fractura… bajo «3. 🚩 BANDERAS ROJAS»),
    para que toda la zona de seguridad resalte, no solo el encabezado padre."""
    parts=re.split(r'(<h[1-6][^>]*>.*?</h[1-6]>)', html, flags=re.S)
    zone=0
    out=[]
    for p in parts:
        m=re.match(r'<h([1-6])([^>]*)>(.*?)</h\1>$', p, flags=re.S)
        if m:
            lvl=int(m.group(1)); attrs=m.group(2); inner=m.group(3)
            is_d=('danger' in attrs)
            if zone and lvl<=zone: zone=0
            if is_d:
                zone=lvl
            elif zone and lvl>zone:
                if 'class="' in attrs: attrs=re.sub(r'class="', 'class="danger ', attrs, count=1)
                else: attrs=attrs+' class="danger"'
                p='<h%d%s>%s</h%d>'%(lvl,attrs,inner,lvl)
        out.append(p)
    return ''.join(out)

def _fold_mech(html):
    """Acorta el bloque «Qué es / mecanismo» de los agentes físicos: lo mete en un <details>
    plegado por defecto, para que lo PRÁCTICO (indicaciones/contraindicaciones) quede arriba.
    Captura TODO el bloque (párrafo intro + lista/párrafos) hasta el siguiente marcador de sección
    (Indicaciones/Precauciones/fase, un encabezado, hr o blockquote). Corre DESPUÉS de enrich,
    así que 'Indicaciones' ya es <p class="af-ind">."""
    pat=re.compile(
        r'<p><strong>(Qué es\s*/\s*(?:mecanismo|c[óo]mo funciona)[^<]*)</strong>(.*?)</p>'
        r'(.*?)'
        r'(?=<p class="af-|<p class="ph"|<p><strong>|<h[2-6]|<hr|<blockquote|$)',
        re.S)
    def rep(m):
        titulo=re.sub(r'\s*:\s*$','',m.group(1)).strip()
        intro=m.group(2).strip()
        resto=m.group(3).strip()
        cuerpo=(('<p>'+intro+'</p>') if intro else '')+resto
        return ('<details class="bib-mech"><summary>🔬 <span class="mech-t">'+titulo
                +'</span><span class="mech-hint">toca para ver</span></summary>'+cuerpo+'</details>')
    return pat.sub(rep, html)

def _mark_urgente(html):
    """Resalta marcadores EXPLÍCITOS de urgencia escritos por el autor (bajo falso-positivo)
    para que, dentro de un bloque rojo, la EMERGENCIA salte por encima del 'derivar de rutina'.
    Solo toca texto (los términos no aparecen en atributos de etiqueta)."""
    pat=re.compile(r'(\(urgencia\)|\(URGENCIA\)|urgencias?\s+HOY|→\s*urgencias?\b|=\s*urgencia\b|\bURGENTE\b)')
    return pat.sub(r'<span class="bib-urge">\1</span>', html)

def _sep_lists(md):
    """sane_lists exige línea en blanco antes de una lista; muchas fases la omiten
    (el '- SÍ:' quedaba como texto). Inserta la blanca SOLO donde una lista ARRANCA
    justo tras una línea de texto (no toca listas ya separadas ni continuaciones)."""
    is_item=lambda l: bool(re.match(r'^\s*([-*+]\s|\d+[.)]\s)', l))
    out=[]; in_list=False
    for l in md.split('\n'):
        if is_item(l):
            if (not in_list) and out:
                p=out[-1].strip()
                if p and not p.startswith('>') and not p.endswith('|') and not p.startswith('#'):
                    out.append('')
            in_list=True
        else:
            if l.strip()=='' or not l.startswith((' ','\t')):
                in_list=False
        out.append(l)
    return '\n'.join(out)

def _add_table_labels(html):
    """Tablas responsive en móvil: añade data-label (encabezado de columna) a cada <td>."""
    def per_table(m):
        tbl=m.group(0)
        heads=[re.sub(r'<[^>]+>','',h).strip().replace('"','&quot;') for h in re.findall(r'<th[^>]*>(.*?)</th>',tbl,re.S)]
        if not heads: return tbl
        def per_row(rm):
            row=rm.group(0)
            if '<td' not in row: return row
            idx=[0]
            def per_td(tm):
                lbl=heads[idx[0]] if idx[0]<len(heads) else ''
                idx[0]+=1
                return '<td data-label="%s"%s>'%(lbl, tm.group(1))
            return re.sub(r'<td([^>]*)>', per_td, row)
        return re.sub(r'<tr>.*?</tr>', per_row, tbl, flags=re.S)
    return re.sub(r'<table.*?</table>', per_table, html, flags=re.S)

# Limpieza de "ruido de desarrollador" para el lector clínico: reemplaza identificadores de
# código/archivos/PR (sin significado clínico) por su equivalente en lenguaje llano. Capa de
# PRESENTACIÓN: no toca el .md, se re-aplica en cada generación.
_DECL = [
 (r'<code>_soapSeguridadHTML</code>\s*/\s*<code>seguridadClinica</code>', 'la caja de seguridad clínica'),
 (r'<code>seguridadClinica</code>\s*/\s*<code>_soapSeguridadHTML</code>', 'la caja de seguridad clínica'),
 (r'<code>_soapSeguridadHTML</code>', 'la caja de seguridad clínica'),
 (r'<code>_protoSegFlags</code>\s*/\s*<code>seguridadClinica</code>', 'la seguridad clínica'),
 (r'<code>_protoSegFlags</code>', 'la seguridad clínica'),
 (r'<code>docs/[^<]+</code>\s*', ''),   # red de seguridad: si quedara alguna ruta de archivo, se quita
 (r'\s*\(PR #\d+\)', ''),
 (r',\s*PR #\d+', ''),
]
def _declutter(html):
    for pat,rep in _DECL: html=re.sub(pat,rep,html)
    return html

import html as _HH, statistics as _ST
def _ascii_to_table(code_html):
    """Convierte un bloque ``` con columnas alineadas por ESPACIOS (macrociclo, dosificación HSR,
    semáforo del dolor, timeline, criterios) en una TABLA HTML real → reflúye a tarjetas en celular.
    Devuelve None si el bloque no es claramente tabular (se deja como <pre>)."""
    txt=_HH.unescape(code_html).rstrip('\n')
    rows=[]
    for ln in txt.split('\n'):
        if not ln.strip(): continue
        if re.match(r'^\s', ln) and rows:            # línea envuelta → continúa la última celda
            rows[-1][-1]=(rows[-1][-1]+' '+ln.strip()).strip(); continue
        rows.append([c for c in re.split(r'\s{2,}', ln.strip())])
    if len(rows)<2: return None
    # Recupera filas donde "nombre + rango de semanas" se fundieron por 1 solo espacio
    # (p. ej. "M4 · Pliometría/agilidad mes 5–8"): separa la columna de semanas al final de la 1ª celda.
    _wk=re.compile(r'^(.+?\S)\s+(~?(?:sem|semanas?|mes(?:es)?|d[íi]as?)\s*~?\d[\d+–\-—~\.\s]*)$', re.I)
    for r in rows:
        if len(r)>=2:
            m=_wk.match(r[0])
            if m: r[0:1]=[m.group(1).strip(), m.group(2).strip()]
    cc=[len(r) for r in rows]
    if _ST.mode(cc)<2 or sum(1 for c in cc if c>=2) < 0.7*len(rows): return None
    ncol=max(cc)
    # Fila corta porque "semanas + objetivo" se fundieron en una celda: separa el rango de semanas inicial.
    _wk2=re.compile(r'^(~?(?:sem|semanas?|mes(?:es)?|d[íi]as?)\s*~?\d[\d+–\-—~\.\s]*?)\s+(\S.+)$', re.I)
    _dos2=re.compile(r'^(\d+(?:[–\-]\d+)?\s*[×x]\s*[\d–\-]+)\s+([\d–\-]+\s*RM)$', re.I)
    _sem2=re.compile(r'^(VERDE|AMARILLO|ROJO|ÁMBAR|AMBAR)\s+(\S.+)$', re.I)
    for r in rows:
        if len(r)<ncol:
            hit=False
            for i,c in enumerate(r):
                m=_wk2.match(c) or _dos2.match(c)
                if m: r[i:i+1]=[m.group(1).strip(), m.group(2).strip()]; hit=True; break
            if not hit and r:
                m=_sem2.match(r[0])
                if m: r[0:1]=[m.group(1).strip(), m.group(2).strip()]
    # Un MACROCICLO (todas las filas empiezan por "M1…M5 ·") recibe encabezado con etiquetas →
    # tarjetas etiquetadas en celular + fila de encabezado navy en escritorio.
    hdr=None
    if ncol in (3,4) and len(rows)>=3 and all(re.match(r'^M\d+\b', (r[0] if r else '')) for r in rows):
        hdr=['Mesociclo','Semanas','Objetivo','Carga / contenido'][:ncol]
    elif ncol==4 and len(rows)>=3 and sum(1 for r in rows if len(r)>=2 and re.match(r'^\d+(?:[–\-]\d+)?\s*[×x]\s*\d', r[1])) >= 0.6*len(rows):
        hdr=['Bloque','Series × reps','Intensidad','Notas']
    out=['<table class="bib-dtbl">']
    if hdr: out.append('<thead><tr>'+''.join('<th>'+_HH.escape(x)+'</th>' for x in hdr)+'</tr></thead>')
    out.append('<tbody>')
    for r in rows:
        cells=r+['']*(ncol-len(r))
        out.append('<tr>'+''.join('<td>'+_HH.escape(c)+'</td>' for c in cells)+'</tr>')
    out.append('</tbody></table>')
    return ''.join(out)
def _conv_pre(m):
    t=_ascii_to_table(m.group(1)); return t if t else m.group(0)

def _color_semaforo(html):
    """Colorea filas de tabla por su 1ª celda: VERDE/AMARILLO/ROJO (semáforo del dolor) y las de
    PELIGRO (contraindicación clave / banderas) en ROJO, para que la seguridad resalte de un vistazo."""
    def rep(m):
        first=re.sub(r'<[^>]+>','',m.group('first')).strip().upper()
        if first.startswith('VERDE'): cls=' class="sem-g"'
        elif first.startswith(('AMARILLO','AMBAR','ÁMBAR')): cls=' class="sem-a"'
        elif first.startswith('ROJO'): cls=' class="sem-r"'
        elif first.startswith(('CONTRAINDICAC','NUNCA','🛑','⛔','🚩')) or 'BANDERA ROJA' in first or 'BANDERAS ROJAS' in first: cls=' class="sem-r"'
        else: cls=''
        return '<tr'+cls+'><td'+m.group('rest')
    return re.sub(r'<tr>\s*<td(?P<rest>[^>]*>(?P<first>.*?)</td>)', rep, html, flags=re.S)

def _link_xrefs(html):
    """Convierte las referencias internas «§N» / «§N.M» en enlaces que saltan a esa sección."""
    mp={}
    for m in re.finditer(r'<h[1-6][^>]*\bid="([^"]+)"[^>]*>(.*?)</h[1-6]>', html, re.S):
        txt=re.sub(r'<[^>]+>','',m.group(2)).strip()
        mm=re.match(r'^(\d+(?:\.\d+)?)[\.\)]?\s', txt)
        if mm and mm.group(1) not in mp: mp[mm.group(1)]=m.group(1)
    if not mp: return html
    def rep(m):
        num=m.group(1)
        if num in mp:
            return '<a class="bib-xref" onclick="_bibScrollTo(\''+mp[num]+'\')">§'+num+'</a>'
        return m.group(0)
    return re.sub(r'§\s?(\d+(?:\.\d+)?)', rep, html)

# --- DELIMITADO Y DOCUMENTADO (laboratorio clínico TKA, 2026-12-08) ----------------
# Resalta los VALORES NUMÉRICOS dentro de los <li> de la tarjeta VERDE (bib-yapuede),
# DISTINGUIENDO su significado por TIPO (no todos son "dosis"):
#   bib-dose  dosificación (series × reps, frecuencia veces/día, días/semana)
#   bib-rpe   intensidad (RPE)
#   bib-tempo tempo / tiempo (segundos, minutos de ejecución o sostén)
#   bib-rom   rango articular (grados °)
#   bib-dist  parámetro de ejecución en distancia/altura (cm)
# NO toca la tarjeta ROJA (TODAVÍA NO): los números de una prohibición son RESTRICCIONES,
# no dosis ni objetivos → sin chip, para no sugerir autorización. Conservador: si el patrón
# no es inequívoco se deja texto normal (no se reinterpretan fechas, fases, escalas ni
# umbrales de alarma; el ámbito <li> de la tarjeta verde ya los excluye). No cambia palabras
# ni números: solo envuelve el token en un <span>. Añade una LEYENDA por tarjeta con los
# tipos presentes. Ámbito compartido: todos los protocolos semana-a-semana (verificado en
# regresión que el TEXTO no cambia). Para revertir: quitar _dosis_resalta de md2html.
_DOSE_RE=re.compile(
    r'(?<![\w>])('
    r'RPE\s*\d+(?:[–-]\d+)?(?:/10)?'                                            # RPE 5–7/10
    r'|\d+(?:[–-]\d+)?\s*[×x]\s*\d+(?:[–-]\d+)?(?:\s*[×x]\s*\d+(?:[–-]\d+)?)?(?:\s*(?:s|seg|segundos|min|rep|repeticiones?)\b)?'  # 2–3 × 30 s
    r'|\d+(?:[–-]\d+)?\s*veces?/(?:d[ií]a|semana)'                              # 3–5 veces/día
    r'|\d+(?:[–-]\d+)?\s*d[ií]as?/semana'                                       # 2–3 días/semana
    r'|\d+(?:[–-]\d+)?\s*(?:repeticiones?|rep)\b'                               # 20–30 repeticiones
    r'|\d+(?:[–-]\d+)?\s*cm\b'                                                  # 10–15 cm
    r'|\d+(?:[–-]\d+)?°'                                                        # 0–60°
    r'|\d+(?:[–-]\d+)?\s*(?:s|seg|segundos|min)\b'                              # 5–10 s · 3–5 min  (tempo/tiempo)
    r')', re.I)
_DOSE_LBL={'bib-dose':'dosis','bib-rpe':'RPE','bib-tempo':'tiempo','bib-rom':'rango°','bib-dist':'cm'}
def _dose_class(t):
    if re.search(r'rpe', t, re.I): return 'bib-rpe'
    if re.search(r'[×x]', t) or re.search(r'veces|d[ií]as?/semana|/d[ií]a|repetic|\brep\b', t, re.I): return 'bib-dose'
    if '°' in t: return 'bib-rom'
    if re.search(r'\bcm\b', t): return 'bib-dist'
    if re.search(r'\b(?:s|seg|segundos|min)\b', t, re.I): return 'bib-tempo'
    return 'bib-dose'
def _dosis_resalta(html):
    def per_card(m):
        inner=m.group(2); used=set()
        def wrap_li(mm):
            def repl(d):
                c=_dose_class(d.group(1)); used.add(c)
                return '<span class="%s">%s</span>'%(c,d.group(1))
            return '<li>'+_DOSE_RE.sub(repl, mm.group(1))+'</li>'
        inner=re.sub(r'<li>(.*?)</li>', wrap_li, inner, flags=re.S)
        if used:
            orden=['bib-dose','bib-rpe','bib-tempo','bib-rom','bib-dist']
            leg=' '.join('<span class="%s">%s</span>'%(c,_DOSE_LBL[c]) for c in orden if c in used)
            leg='<p class="bib-leyenda">Código: '+leg+'</p>'
            # insertar la leyenda justo tras el encabezado yp-h
            inner=re.sub(r'(<p class="yp-h">.*?</p>)', r'\1\n'+leg, inner, count=1, flags=re.S)
        return m.group(1)+inner+m.group(3)
    return re.sub(r'(<blockquote class="bib-yapuede">)(.*?)(</blockquote>)',
                  per_card, html, flags=re.S)

# --- DELIMITADO Y DOCUMENTADO (refinamiento visual premium, 2026-12-09) -------------
# Reorganiza SOLO la PRESENTACIÓN de la tarjeta verde (bib-yapuede): cada grupo muscular
# pasa a una <section class="ex-group"> con su encabezado, y cada ejercicio a una tarjeta
# <li class="ex-card"> con nombre (.ex-name) y explicación (.ex-body) SEPARADOS. NO cambia
# el texto clínico ni los chips de dosis (ya insertados por _dosis_resalta): solo envuelve.
# Para revertir: quitar _premium_layout del pipeline de md2html.
# Clasifica la etiqueta de un campo de dosis estructurado → color de píldora por tipo.
def _dose_pill_cls(k):
    kk=norm(k)
    if 'tempo' in kk or 'tiempo' in kk: return 'dp-tempo'
    if 'rpe' in kk or 'esfuerzo' in kk: return 'dp-rpe'
    if 'rango' in kk or 'rom' in kk or 'grado' in kk or '°' in k: return 'dp-rom'
    if 'altura' in kk or ' cm' in (' '+kk) or 'distan' in kk: return 'dp-dist'
    return 'dp-dose'   # dosis / series / repeticiones / pasos / bloque / carga ...

# Devuelve el índice justo DESPUÉS del </ul> que cierra el <ul> que empieza en `start`
# (equilibra <ul>/</ul> anidados; -1 si no cierra).
def _balanced_ul(s, start):
    depth=0; i=start
    while i < len(s):
        if s.startswith('<ul>', i): depth+=1; i+=4
        elif s.startswith('</ul>', i):
            depth-=1; i+=5
            if depth==0: return i
        else: i+=1
    return -1

# --- Refinamiento premium + DOSIS ESTRUCTURADA (campos explícitos del Markdown) --------------
# NUEVO (2026-12-09, convención del laboratorio): un ejercicio puede traer una SUB-LISTA de
# campos "Etiqueta: valor" (Dosis / Series × repeticiones / Tempo / RPE / Rango / Altura ...).
# Se renderizan como FILA DE PÍLDORAS con etiqueta + valor, debajo de la descripción. El valor
# conserva el texto tal cual (unidades/condiciones incluidas); NO se inventa ni se extrae de la
# prosa. FALLBACK: un ejercicio SIN sub-lista mantiene el formato anterior (dosis inline). NO
# migra automáticamente otros protocolos ni toca el contenido clínico.
def _premium_layout(html):
    def _dp_value(v):
        # El valor puede envolver SOLO entre alternativas completas (separadores o/ó/ / ), nunca
        # cortando una cifra o su unidad. Cada tramo va en un chunk sin corte; el separador es
        # el único punto de salto. Un valor simple ("2–3 × 10–15") queda en un solo chunk.
        parts=re.split(r'(\s+(?:o|ó|/)\s+)', v)
        out=[]
        for p in parts:
            if not p: continue
            if re.fullmatch(r'\s+(?:o|ó|/)\s+', p): out.append(p)          # salto permitido
            else: out.append('<span class="dp-chunk">%s</span>'%p)         # tramo íntegro
        return ''.join(out)
    def _doses_block(ul_html):
        items=re.findall(r'<li>(.*?)</li>', ul_html, flags=re.S)
        ps=[]
        for it in items:
            it=re.sub(r'</?span[^>]*>','',it).strip()   # quita chips inline; el valor va crudo
            if ':' in it:
                k,v=it.split(':',1); k=k.strip(); v=v.strip().rstrip('.')
                if not v: continue
                ps.append('<span class="dose-pill %s"><span class="dp-k">%s</span><span class="dp-v">%s</span></span>'%(_dose_pill_cls(k),k,_dp_value(v)))
            elif it:
                ps.append('<span class="dose-pill dp-dose"><span class="dp-v">%s</span></span>'%_dp_value(it))
        return '<div class="ex-doses">'+''.join(ps)+'</div>' if ps else ''
    def _card_from_li(inner):
        doses=''
        mu=re.search(r'<ul>(.*?)</ul>\s*$', inner, flags=re.S)
        if mu:
            doses=_doses_block(mu.group(1)); inner=inner[:mu.start()]
        mn=re.match(r'\s*<strong>(.*?)</strong>(.*)$', inner, flags=re.S)
        if mn:
            name=mn.group(1); body=re.sub(r'^\s*—\s*','',mn.group(2)).strip()
        else:
            name=''; body=inner.strip()
        parts=('<span class="ex-name">'+name+'</span>') if name else ''
        if body: parts+='<span class="ex-body">'+body+'</span>'
        parts+=doses
        return '<li class="ex-card">'+parts+'</li>'
    def do_li(ul_inner):
        out=[]; i=0; n=len(ul_inner)
        while True:
            s=ul_inner.find('<li', i)
            if s<0: break
            gt=ul_inner.find('>', s); j=gt+1; depth=1
            while j<n and depth>0:
                nli=ul_inner.find('<li', j); ncl=ul_inner.find('</li>', j)
                if ncl<0: j=n; break
                if nli!=-1 and nli<ncl: depth+=1; j=ul_inner.find('>', nli)+1
                else: depth-=1; j=ncl+5
            out.append(_card_from_li(ul_inner[gt+1:j-5])); i=j
        return ''.join(out)
    def render_group(label, ul_inner):
        cards=do_li(ul_inner)
        n=cards.count('<li class="ex-card">')
        cnt=('<span class="ex-count">%d ejercicio%s</span>'%(n,'' if n==1 else 's')) if n else ''
        return ('<section class="ex-group"><div class="ex-ghead"><span class="ex-gname">'+label+'</span>'+cnt+'</div>'
                '<ul class="ex-list">'+cards+'</ul></section>')
    def per_card(m):
        inner=m.group(1); out=[]; i=0
        while True:
            mu=inner.find('<ul>', i)
            if mu<0: out.append(inner[i:]); break
            seg=inner[i:mu]
            gm=re.search(r'<p><strong>([^<]+)</strong></p>\s*$', seg)
            end=_balanced_ul(inner, mu); ul_inner=inner[mu+4:end-5]
            if gm:
                out.append(seg[:gm.start()]); out.append(render_group(gm.group(1), ul_inner))
            else:
                out.append(seg); out.append('<ul class="ex-list">'+do_li(ul_inner)+'</ul>')
            i=end
        return '<blockquote class="bib-yapuede ya-premium">'+''.join(out)+'</blockquote>'
    return re.sub(r'<blockquote class="bib-yapuede">(.*?)</blockquote>', per_card, html, flags=re.S)

def md2html(body):
    _MD.reset()
    html=_fold_mech(_declutter(_mark_urgente(_danger_zone(_tarjetas_molde(enrich(_MD.convert(_sep_lists(body))))))))
    html=re.sub(r'<pre><code>(.*?)</code></pre>', _conv_pre, html, flags=re.S)
    html=_add_table_labels(html)
    html=_color_semaforo(html)
    html=_link_xrefs(html)
    html=_dosis_resalta(html)
    html=_premium_layout(html)
    toc=[{'id':t['id'],'name':t['name']} for t in _MD.toc_tokens]
    return html, toc

def rename_area(t):
    n=norm(t)
    if n.startswith('parte 0b'):
        return '🛡️ Seguridad (agentes físicos / implantes)'
    # "PARTE 0 — Cómo se arma un plan…" → título descriptivo (quita el prefijo "PARTE N —")
    m=re.match(r'^PARTE\s+\d+\w?\s*[—–-]\s*(.+)$', t)
    if m: t=m.group(1).strip()
    # Limpieza de RUIDO de fuente en los títulos (lo ve el clínico en la lista):
    t=re.sub(r'^\d+\.\s+','',t)              # numeración de orden ("0. ", "1. ") — el orden ya lo da la posición
    t=re.sub(r'\s*\(Cap[^)]*\)','',t)        # referencias a capítulos del libro ("(Cap 2 — el núcleo)")
    t=re.sub(r'\s*/\s*`[^`]+`','',t)         # "… / `seguridadClinica`" (identificador de código)
    t=re.sub(r'`([^`]+)`',r'\1',t)           # backticks sueltos
    t=re.sub(r'\s{2,}',' ',t).strip()
    return t

def _strip_head_noise(s):
    """Quita ruido de fuente de un encabezado DERMA: numeración ('1.2 ') y capítulos ('(Cap 7)')."""
    s=re.sub(r'^\s*\d+(?:\.\d+)*\.?\s+','',s)
    s=re.sub(r'\s*\(Cap[^)]*\)','',s)
    return re.sub(r'\s{2,}',' ',s).strip()

def _limpiar_headings_derma(html):
    """Aplica _strip_head_noise al TEXTO de los h3–h6 (conserva el id del ancla y el chrome)."""
    return re.sub(r'(<h[3-6][^>]*>)(.*?)(</h[3-6]>)',
                  lambda m: m.group(1)+_strip_head_noise(m.group(2))+m.group(3), html, flags=re.S)

LIBS=[
 {'id':'ortopedia','titulo':'Ortopedia, traumatología y deporte','emoji':'🦴',
  'file':'biblioteca_rehab_ortopedia.md','skip':['parte 0 perfil']},
 {'id':'agentes','titulo':'Agentes físicos y equipos','emoji':'💠',
  'file':'biblioteca_agentes_fisicos.md','skip':[]},
 {'id':'msk','titulo':'Protocolos MSK / HSR (periodización)','emoji':'🏋️',
  'file':'biblioteca_protocolos.md','skip':['parte 3']},
 {'id':'derma','titulo':'Dermatofuncional (post-qx y estética)','emoji':'🧴',
  'file':'biblioteca_dermatofuncional.md','skip':[]},
]

out={'generado':str(datetime.date.today()),'bibliotecas':[]}
for L in LIBS:
    txt=open(f"{DOCS}/{L['file']}",encoding='utf-8').read()
    areas=split_areas(txt, skip_prefixes=L['skip'])
    render=[]
    for titulo,body in areas:
        _html,_toc=md2html(body)
        if L['id']=='derma':
            _html=_limpiar_headings_derma(_html)
            for t in _toc: t['name']=_strip_head_noise(t['name'])
        render.append({'titulo':rename_area(titulo),'toc':_toc,'html':_html})
    out['bibliotecas'].append({'id':L['id'],'titulo':L['titulo'],'emoji':L['emoji'],'areas':render})
    print(f"{L['id']:10} {len(render):2} áreas:")
    for a in render: print(f"   · {a['titulo'][:70]}  ({len(a['html'])} B)")

# Biblioteca "medidor" (guía del medidor biomecánico): HTML PRE-RENDERIZADO con CSS scopeado en .mg,
# NO pasa por el pipeline markdown (es visual: esquemas SVG + fichas). Fuente: docs/guia_medidor.json
# (regenerable con docs/guia_medidor_app.py, que importa docs/guia_medidor_figs.py). Va al INICIO de la lista.
try:
    _med=json.load(open(f'{DOCS}/guia_medidor.json',encoding='utf-8'))
    out['bibliotecas'].insert(0,_med)
    print(f"medidor     {len(_med['areas']):2} áreas (pre-render): · {_med['areas'][0]['titulo'][:60]}")
except Exception as _e:
    print('medidor: SKIP ('+str(_e)+')')

json.dump(out, open(OUT,'w',encoding='utf-8'), ensure_ascii=False, separators=(',',':'))
import os
print(f"\nWROTE {OUT}  {os.path.getsize(OUT)//1024} KB")
