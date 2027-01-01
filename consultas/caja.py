#!/usr/bin/env python3
# Corte de caja por dia (Clinica Sinergia): suma por TIPO DE PAGO en REGISTRO DEL DIA.
# Uso:  python3 -I consultas/caja.py [DD/MM/AAAA]   (sin fecha = hoy, zona America/Mexico_City)
# Requiere la variable de entorno CLAUDE_TOKEN (no se guarda en el repo).
import os, sys, json, re, unicodedata, urllib.request, datetime
try:
    from zoneinfo import ZoneInfo
    HOY = datetime.datetime.now(ZoneInfo("America/Mexico_City")).date()
except Exception:
    HOY = (datetime.datetime.utcnow()-datetime.timedelta(hours=6)).date()

EXEC = "https://script.google.com/macros/s/AKfycbyM9yFDxmP-HWLyZg-v2-rfQXJlMyA_l0iozqYNkeIR-gKaZj3oEDhUrM2VBlGU0n3l/exec"

def up(s): return unicodedata.normalize('NFKD', str(s or '')).encode('ascii','ignore').decode().upper().strip()
def num(v):
    if isinstance(v,(int,float)): return float(v)
    d=re.sub(r'[^0-9.]','',str(v or '')); return float(d) if d else 0.0
def samedate(fs, d):
    m=re.findall(r'\d+', str(fs))
    if len(m)<3: return False
    dd,mm,yy=int(m[0]),int(m[1]),int(m[2])
    return dd==d.day and mm==d.month and yy==d.year

def call(payload):
    tok=os.environ.get("CLAUDE_TOKEN")
    if not tok: print("ERROR: falta CLAUDE_TOKEN en el entorno."); sys.exit(2)
    payload=dict(payload); payload["token"]=tok
    req=urllib.request.Request(EXEC, data=json.dumps(payload).encode(), headers={"Content-Type":"application/json"})
    with urllib.request.urlopen(req, timeout=120) as r: return json.loads(r.read().decode())

def main():
    if len(sys.argv)>1:
        m=re.findall(r'\d+', sys.argv[1]); d=datetime.date(int(m[2]),int(m[1]),int(m[0]))
    else:
        d=HOY
    iso=f"{d.year:04d}-{d.month:02d}-{d.day:02d}"
    r=call({"action":"claudeRecepcion","sub":"leer","hoja":"REGISTRO DEL DÍA","filtro":{"FECHA":iso},"limite":500})
    filas=[f for f in (r.get("filas") or []) if samedate(f.get("FECHA"), d)]
    print(f"=== CORTE DEL DIA {d.day:02d}/{d.month:02d}/{d.year} ===  (citas: {len(filas)})")
    tot={}
    efe=[]
    for f in filas:
        tp=up(f.get("TIPO DE PAGO")); c=num(f.get("COSTO ($)"))
        tot[tp]=tot.get(tp,0.0)+c
        if tp=="EFECTIVO":
            efe.append((f.get("PACIENTE"), c, f.get("TERAPEUTA")))
    print("\n--- EFECTIVO ---")
    for pac,c,ter in efe: print(f"  {str(pac):<30} ${c:,.0f}   ({ter})")
    print(f"  >> EFECTIVO HOY: ${tot.get('EFECTIVO',0):,.0f}  ({len(efe)} pagos)")
    print("\n--- todos los tipos ---")
    for tp in sorted(tot, key=lambda k:-tot[k]):
        if tot[tp]>0: print(f"  {tp:<18} ${tot[tp]:,.0f}")
    ingresos=sum(v for k,v in tot.items() if k in {"EFECTIVO","TARJETA CREDITO","TARJETA DEBITO","TRANSFERENCIA","TARJETA","MIXTO","SEGURO"})
    print(f"  TOTAL INGRESOS: ${ingresos:,.0f}")

if __name__=="__main__": main()
