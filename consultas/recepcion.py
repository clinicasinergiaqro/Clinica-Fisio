#!/usr/bin/env python3
# Consulta de pagos de un paciente en la hoja de recepcion (Clinica Sinergia).
# Lee REGISTRO DEL DIA (pagos normales) y PAQUETES Y ABONOS.
# Uso:  python3 -I consultas/recepcion.py "Nombre Apellido"
# Requiere la variable de entorno CLAUDE_TOKEN (no se guarda en el repo).
import os, sys, json, re, unicodedata, urllib.request

EXEC = "https://script.google.com/macros/s/AKfycbyM9yFDxmP-HWLyZg-v2-rfQXJlMyA_l0iozqYNkeIR-gKaZj3oEDhUrM2VBlGU0n3l/exec"

def norm(s):
    return unicodedata.normalize('NFKD', str(s or '')).encode('ascii','ignore').decode().lower()
def up(s):
    return unicodedata.normalize('NFKD', str(s or '')).encode('ascii','ignore').decode().upper().strip()
def num(v):
    if isinstance(v,(int,float)): return float(v)
    d=re.sub(r'[^0-9.]','',str(v or '')); return float(d) if d else 0.0
def dk(fs):
    try: d,m,y=str(fs).split("/"); return (int(y),int(m),int(d))
    except: return (0,0,0)

def call(payload):
    tok=os.environ.get("CLAUDE_TOKEN")
    if not tok:
        print("ERROR: falta CLAUDE_TOKEN en el entorno."); sys.exit(2)
    payload=dict(payload); payload["token"]=tok
    req=urllib.request.Request(EXEC, data=json.dumps(payload).encode(),
                               headers={"Content-Type":"application/json"})
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read().decode())

def main():
    if len(sys.argv) < 2:
        print('Uso: python3 -I consultas/recepcion.py "Nombre Apellido"'); sys.exit(1)
    nombre = " ".join(sys.argv[1:]).strip()
    toks = [t for t in norm(nombre).split() if t]
    distintivo = max(toks, key=len) if toks else nombre
    PAGO_OK = {"EFECTIVO","TARJETA CREDITO","TARJETA DEBITO","TRANSFERENCIA","TARJETA","MIXTO","SEGURO"}

    print(f"=== PACIENTE: {nombre} ===\n")
    print("----- REGISTRO DEL DIA (pagos normales) -----")
    r = call({"action":"claudeRecepcion","sub":"leer","hoja":"REGISTRO DEL DÍA",
              "filtro":{"PACIENTE":distintivo},"limite":500})
    allf = r.get("filas") or []
    def matchp(f):
        pk=norm(f.get("PACIENTE")).split(); return all(t in pk for t in toks)
    reg = sorted([f for f in allf if matchp(f)], key=lambda x: dk(x.get("FECHA")))
    nombres = sorted(set(f.get("PACIENTE") for f in allf if matchp(f)))
    print(f"coincidencias de nombre: {nombres}")
    print(f"registros: {len(reg)}")
    pag=0; suma=0.0; ses638=0.0
    porNombre={}
    for f in reg:
        tp=up(f.get("TIPO DE PAGO")); c=num(f.get("COSTO ($)"))
        pagada = tp in PAGO_OK and c>0
        if pagada: pag+=1; suma+=c; ses638+=c/638.0
        pac=str(f.get('PACIENTE') or '')
        porNombre[pac]=porNombre.get(pac,0)+1
        print(f"  {f.get('FECHA'):<11} | {pac:<28} | pago={str(f.get('TIPO DE PAGO') or ''):<16} | ${f.get('COSTO ($)')!s:<6} | fact={str(f.get('FACTURA') or ''):<3} | {str(f.get('ASISTIÓ') or ''):<12} | {f.get('TERAPEUTA')}")
    print(f"  -> cobros con monto: {pag} | suma ${suma:,.0f} | equivalente a {ses638:.2f} sesiones de $638")
    print(f"  -> filas por nombre exacto: {porNombre}")

    print("\n----- PAQUETES Y ABONOS -----")
    p = call({"action":"claudeRecepcion","sub":"leer","hoja":"PAQUETES Y ABONOS","limite":500})
    pf = p.get("filas") or []
    def tit(f): return f.get("TITULAR") or f.get("PACIENTE") or f.get("NOMBRE") or ""
    mine = [f for f in pf if all(t in norm(tit(f)).split() for t in toks)]
    print(f"paquetes: {len(mine)}")
    for f in mine:
        campos={k:v for k,v in f.items() if k!="_fila" and str(v).strip()!=""}
        print(f"  {campos}")
    print("\n(Fin. Los dobles/triple de $638 cubren varias sesiones.)")

if __name__ == "__main__":
    main()
