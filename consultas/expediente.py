#!/usr/bin/env python3
# Consulta del expediente de un paciente (Clinica Sinergia): lista sus notas SOAP
# con fecha/terapeuta y marca una fecha concreta si se pasa como 2do argumento.
# Uso:  python3 -I consultas/expediente.py "Nombre Apellido" [DD/MM/AAAA]
# Requiere la variable de entorno CLAUDE_TOKEN (no se guarda en el repo).
import os, sys, json, re, unicodedata, urllib.request

EXEC = "https://script.google.com/macros/s/AKfycbyM9yFDxmP-HWLyZg-v2-rfQXJlMyA_l0iozqYNkeIR-gKaZj3oEDhUrM2VBlGU0n3l/exec"

def norm(s):
    return unicodedata.normalize('NFKD', str(s or '')).encode('ascii','ignore').decode().lower().strip()

def call(payload):
    tok=os.environ.get("CLAUDE_TOKEN")
    if not tok:
        print("ERROR: falta CLAUDE_TOKEN en el entorno."); sys.exit(2)
    payload=dict(payload); payload["token"]=tok
    req=urllib.request.Request(EXEC, data=json.dumps(payload).encode(),
                               headers={"Content-Type":"application/json"})
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read().decode())

def nota_txt(s):
    parts=[]
    for k in ("s","o","a","p"):
        v=s.get(k)
        if isinstance(v,dict): v=json.dumps(v,ensure_ascii=False)
        v=str(v or "").strip()
        if v: parts.append(k.upper()+":"+v[:60])
    return " | ".join(parts) if parts else "(sin texto S/O/A/P)"

def main():
    if len(sys.argv)<2:
        print("Uso: python3 -I consultas/expediente.py \"Nombre Apellido\" [DD/MM/AAAA]"); sys.exit(1)
    nombre=sys.argv[1]; fecha_busca=sys.argv[2] if len(sys.argv)>2 else None
    toks=[t for t in norm(nombre).split() if t]

    lst=call({"action":"claudeGetPacientes"})
    arr=lst.get("pacientes") or lst.get("data") or (lst if isinstance(lst,list) else [])
    def mn(p): return norm(p.get("name") or p.get("nombre") or "")
    cand=[p for p in arr if all(t in mn(p).split() for t in toks)]
    if not cand:
        print("No se encontro en activos. Buscando en historicos...")
        h=call({"action":"claudeGetHistoricos"})
        harr=h.get("pacientes") or h.get("data") or []
        cand=[p for p in harr if all(t in mn(p).split() for t in toks)]
    if not cand:
        print("Sin coincidencias para:", nombre); return

    print("=== EXPEDIENTE:", nombre, "===")
    for p in cand:
        pid=p.get("id") or p.get("pid")
        print("\n--- id:", pid, "| nombre:", (p.get("name") or p.get("nombre")), "---")
        full=call({"action":"claudeGetExpedienteFull","id":pid})
        exp=full.get("expediente") or full
        soaps=[]
        for key in ("soap","soap2","soap3"):
            v=exp.get(key)
            if isinstance(v,list): soaps+=v
        # tambien la fila de la hoja (claudeGetPacientes) por si trae soap inline
        for key in ("soap","soap2","soap3"):
            v=p.get(key)
            if isinstance(v,list): soaps+=v
        # notas vivas (subcoleccion sesiones): probar id crudo + app_live_<hash>
        def hlive(s):
            h=0
            for ch in str(s):
                h=((h<<5)-h)+ord(ch); h&=0xFFFFFFFF
            if h>=0x80000000: h-=0x100000000
            return format(h & 0xFFFFFFFF,'08x')
        pids=[pid, "app_live_"+hlive(pid), "app_live_"+hlive(str(p.get("appSourceId") or p.get("appId") or ""))]
        for q in pids:
            try:
                nn=call({"action":"claudeGetNotas","id":q})
                na=nn.get("notas") or nn.get("sesiones") or nn.get("data") or []
                if na:
                    print("  [claudeGetNotas", q, "] ->", len(na), "notas")
                    soaps+=na
            except Exception as e:
                print("  [claudeGetNotas", q, "] error:", e)
        if not soaps:
            print("  (sin notas SOAP en el expediente)"); continue
        def fk(s):
            f=str(s.get("fecha") or "")
            try: d,m,y=f.split("/"); return (int(y),int(m),int(d))
            except: return (0,0,0)
        soaps.sort(key=fk)
        print("  notas SOAP:", len(soaps))
        for s in soaps:
            f=str(s.get("fecha") or "?")
            mark=" <<< BUSCADA" if fecha_busca and f==fecha_busca else ""
            ter=s.get("terapeuta") or s.get("atendidoPor") or s.get("creadoPor") or ""
            print(f"   {f:<12}| {ter:<10}| {nota_txt(s)}{mark}")
        if fecha_busca:
            hit=[s for s in soaps if str(s.get('fecha'))==fecha_busca]
            print(f"\n  >> {fecha_busca}: {'TIENE NOTA ('+str(len(hit))+')' if hit else 'SIN NOTA'}")
            for i,s in enumerate(hit):
                print(f"     nota#{i+1} autoria:")
                for k in ("terapeuta","atendidoPor","registradoPor","creadoPor",
                          "modificadoPor","fechaHoraISO","horaCreacion","horaModificacion",
                          "updatedAt","createdAt","id","num","origen"):
                    if k in s: print(f"        {k} = {s.get(k)}")

if __name__=="__main__":
    main()
