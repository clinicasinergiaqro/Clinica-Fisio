#!/usr/bin/env python3
"""Offline deterministic extraction of source excerpts, not clinical inference.
Run: python build_catalog.py /path/to/docs/biblioteca_rehab_ortopedia.md /path/to/protocolos.json
Never run on/with patient data. Source must be the reviewed pilot baseline.
"""
import sys, json, hashlib, re
from pathlib import Path

BASE="3a105869fd11c961d44afe2c8f85b9dba1010b3a"
MD_BLOB="1336475b8b4f162c501d90a468110de33580ac58"
JSON_BLOB="25d5ebc43b05c7158275822f0a6c49ab553a9359"
def git_blob(raw):return hashlib.sha1(b"blob "+str(len(raw)).encode()+b"\0"+raw).hexdigest()
def sha(raw):return hashlib.sha256(raw).hexdigest()
def assertx(yes, why):
    if not yes: raise ValueError(why)
records=[
("rehab.tka.primaria","TKA primaria",23,r"^(SEM |MES )","quirurgico","TKA primaria no complicada"),
("rehab.tha.primaria","THA primaria",10,r"^(SEM |MES )","quirurgico","THA primaria electiva no complicada"),
("rehab.lca.menisco.reparacion","LCA + reparación meniscal",17,r"^(SEM |MES )","quirurgico","Reconstrucción primaria de LCA y reparación meniscal confirmadas"),
("rehab.menisco.meniscectomia","Meniscectomía parcial aislada",18,r"^RUTA A · SEM ","quirurgico","Meniscectomía parcial aislada"),
("rehab.menisco.reparacion","Reparación meniscal aislada",18,r"^RUTA B · (SEM|MES) ","quirurgico","Reparación/sutura meniscal aislada"),
("rehab.gtps.conservador","GTPS conservador",13,r"^SEM ","conservador","GTPS/tendinopatía glútea compatible sin desgarro mayor ni alarma")]
expected_counts=[6,6,9,4,6,5]
if len(sys.argv)!=3: raise SystemExit(__doc__)
raw=Path(sys.argv[1]).read_bytes(); rawj=Path(sys.argv[2]).read_bytes()
assertx(git_blob(raw)==MD_BLOB,"Fuente Markdown distinta del blob base: revisar antes de extraer")
assertx(git_blob(rawj)==JSON_BLOB,"JSON distinto del blob base: revisar")
lines=raw.decode().splitlines()
p=json.loads(rawj); ort=next(x for x in p["bibliotecas"] if x["id"]=="ortopedia")
areas=ort["areas"]
assertx(len(areas)==32,"32 áreas esperadas")
def loc(i,j):
    assertx(0<=i<j<=len(lines),"rango inválido")
    return {"lineStart":i+1,"lineEnd":j,"sha256":sha("\n".join(lines[i:j]).encode()),"text":"\n".join(lines[i:j])}
def area_sections(title):
    starts=[i for i,x in enumerate(lines) if x=="## "+title]
    assertx(len(starts)==1,"Área no única: "+title); i=starts[0]
    j=next((k for k in range(i+1,len(lines)) if lines[k].startswith("## ")),len(lines))
    starts=[k for k in range(i+1,j) if lines[k].startswith("### ")]
    return i,j,[(k,starts[n+1] if n+1<len(starts) else j,lines[k][4:]) for n,k in enumerate(starts)]
def is_modality(name,group):
    return bool(re.search(r"electroestimul|\bnmes\b|\btens\b|crioterap|termoterap|radiofrecu|tecar|ultrasonido|láser|laser|ondas de choque|presoterapia|magnetoterapia|masaje|movilización patelar|movilización de cicatriz|vendaje|compresión|higiene de posturas|educación",name+" "+group,re.I))
def rows_from_phase(a,b):
    seg=lines[a:b]
    starts=[i for i,x in enumerate(seg) if "YA PUEDE — ejercicios y dosificación" in x]
    stops=[i for i,x in enumerate(seg) if "TODAVÍA NO" in x]
    assertx(len(starts)==1 and len(stops)==1 and starts[0]<stops[0],"Marcadores de fase no únicos")
    s=a+starts[0]; e=a+stops[0]; group="Menú de fuente (sin grupo)"
    rs=[]
    for i in range(s+1,e):
        t=lines[i]
        if re.fullmatch(r"> \*\*.+\*\*",t) and not t.startswith("> - "):group=t[4:-2];continue
        m=re.match(r"^> - \*\*(.+?)\*\*(.*)$",t)
        if not m: continue
        j=i+1
        while j<e and re.match(r"^>\s{2,}- ",lines[j]):j+=1
        dose=[re.sub(r"^>\s+- ","",z) for z in lines[i+1:j]]
        title=m.group(1); mode="ejercicio_candidato"
        reason=""
        if is_modality(title,group):mode="referencia_no_transferir";reason="Referencia/adjunto o intervención clínica; no se selecciona como ejercicio del piloto."
        elif not dose:mode="dosis_no_estructurada";reason="No hay dosificación estructurada en la fila fuente; no se crea dosis."
        rs.append({"name":title,"group":group,"text":t[4:],"dose":dose,"mode":mode,"reason":reason,"source":loc(i,j)})
    assertx(rs,"Fase sin filas")
    criterion=[i for i in range(e+1,b) if re.match(r"^- \*\*Criterios? (?:para avanzar|de alta)",lines[i],re.I)]
    assertx(criterion,"Criterio no encontrado")
    k=criterion[0]
    return rs,loc(a+1,s),loc(s+1,e),loc(e,k),loc(k,k+1)
routes=[]
for rec,cnt in zip(records,expected_counts):
    rid,label,idx,pat,approach,scope=rec
    title=areas[idx]["titulo"]; aa,bb,sections=area_sections(title)
    toc=areas[idx]["toc"]
    phases=[]
    general=[]
    # Important: include exact area preface and all common first/semáforo/safety/dosing sections;
    # never include another route's phase/menu in selectable rows.
    pre_end=sections[0][0]
    general.append({"title":"Encuadre original","source":loc(aa,pre_end)})
    for a,b,h in sections:
        if re.match(pat,h):
            matches=[t for t in toc if t["name"]==h]
            assertx(len(matches)==1,"TOC no coincide: "+h)
            rows,prior,menu,no,crit=rows_from_phase(a,b)
            pid=rid+".f"+str(len(phases)+1).zfill(2)
            for n,row in enumerate(rows,1):row["id"]=pid+".e"+str(n).zfill(2)
            phases.append({"id":pid,"name":h,"anchor":matches[0]["id"],"source":loc(a,b),"prior":prior,"menu":menu,"restrictions":no,"advance":crit,"rows":rows})
        elif re.match(r"^(Primero |Reparación meniscal —|Semáforo del dolor|Reglas de dosificación|🚩 Banderas rojas|Valoración(?:, fuerza| y criterios)|Criterios de alta|Criterios para carrera|Criterios de retorno|Línea de tiempo|Fuentes|Alcance|Microciclos de ejemplo|Ruta distinta —|Cómo colocar la liga|Entrena desde el día 1)",h):
            general.append({"title":h,"source":loc(a,b)})
        elif ("meniscectomia" in rid and h.startswith("RUTA A —")) or (rid=="rehab.menisco.reparacion" and h.startswith("RUTA B —")):
            general.append({"title":h,"source":loc(a,b)})
    assertx(len(phases)==cnt,"Conteo de fases distinto "+rid)
    routes.append({"id":rid,"label":label,"area":title,"approach":approach,"scope":scope,"source":{"path":"docs/biblioteca_rehab_ortopedia.md","blob":MD_BLOB,"commit":BASE,"areaLineStart":aa+1,"areaLineEnd":bb,"sha256":loc(aa,bb)["sha256"]},"reference":general,"phases":phases})
map_rows=[]
pilot={i for _,_,i,_,_,_ in records};trans={0,22};legacy={1,2,4,7,8,16,19,27,28}
for i,a in enumerate(areas):
    rid=[r["id"] for r in routes if r["area"]==a["titulo"]]
    status="piloto" if i in pilot else "transversal" if i in trans else "solape_legacy" if i in legacy else "consulta"
    map_rows.append({"area":a["titulo"],"biblioteca":"ortopedia","status":status,"routes":rid,"source":"docs/biblioteca_rehab_ortopedia.md","blob":MD_BLOB,"reason":{"piloto":"Seis rutas candidatas con selección explícita y restricciones.","transversal":"Referencia/seguridad, no genera plan.","solape_legacy":"Conservar rutas existentes; alcance parcial, variantes no inferidas.","consulta":"Biblioteca existente, sin ruta P-1 habilitada."}[status]})
from collections import Counter
assertx(Counter(x["status"] for x in map_rows)=={"piloto":5,"transversal":2,"solape_legacy":9,"consulta":16},"Mapa 32 incoherente")
out={"schema":"sinergia-p1.preview.1","baselineCommit":BASE,"sourceBlob":MD_BLOB,"sourceSha256":sha(raw),"publicLibraryBlob":JSON_BLOB,"clinicallyRatified":False,"routes":routes,"areaMap":map_rows}
dest=Path(__file__).parent
rawout=json.dumps(out,ensure_ascii=False,separators=(",",":"))
(dest/"catalogo-p1.json").write_text(rawout+"\n",encoding="utf8")
# Static script so file:// preview works; escape </ in source. No executing source strings as HTML.
(dest/"catalogo-p1.js").write_text("globalThis.P1_CATALOGO="+rawout.replace("</","<\\/")+";\n",encoding="utf8")
print("32 áreas,",len(routes),"rutas,",sum(len(r["phases"]) for r in routes),"fases,",sum(len(f["rows"]) for r in routes for f in r["phases"]),"filas exactas")
print("SHA256",sha((rawout+"\n").encode()))
