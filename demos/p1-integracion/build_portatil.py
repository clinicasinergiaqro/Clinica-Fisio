#!/usr/bin/env python3
"""Genera seguimiento-p1.html AUTOCONTENIDO (todo inline) para el candidato de
integración P-1. Se sirve desde demos/ (ignorado por Hosting) y se abre en un
iframe sandbox de ORIGEN NULO, por eso NO puede depender de <script src> ni fetch:
todo va inline con CSP estricta. Determinista: reproducible desde archivos del repo."""
import re, sys, json, hashlib
from pathlib import Path

D = Path(__file__).parent
esc = lambda s: re.sub(r"</(script)", r"<\\/\1", s, flags=re.IGNORECASE)

base_css = (D / "estilo-base.css").read_text(encoding="utf-8")
extra_css = """
/* ---- Candidato integración: expediente sintético + Protocolo + Seguimiento ---- */
.wrap{max-width:980px;margin:0 auto;padding:16px 20px 48px}
.exp-panel{background:var(--paper);border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow);padding:16px;margin-bottom:12px}
.exp-eyebrow{font-size:11px;font-weight:750;letter-spacing:.06em;color:var(--muted)}
.exp-id{font-size:20px;font-weight:700;letter-spacing:-.3px;margin:2px 0}
.exp-selectors{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:12px}
.protonav-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0 10px}
.protonav{min-height:38px;padding:8px 14px}
.protonav.active{background:var(--tint);border-color:var(--accent);color:var(--accent)}
.protonav:disabled{opacity:.7}
.card{background:var(--paper);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow);padding:14px;margin:12px 0;overflow-wrap:anywhere;min-width:0}
.testbanner{font-weight:600}
.ident{font-size:13px;color:var(--muted);margin-top:0}
.phase-step.actual{background:var(--tint);border:2px solid var(--accent)}
.phase-step.held{background:var(--redbg);border:1px solid var(--red)}
.phase-step.held .phase-step-status{color:var(--red);font-weight:700}
.histlist{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.histitem{border:1px solid var(--line);border-left:3px solid var(--accent);border-radius:8px;padding:10px;background:var(--bg);overflow-wrap:anywhere}
.histitem.held{border-left-color:var(--red)}
.hist-head{font-weight:700;font-size:13px}
.hist-meta{font-size:12px;color:var(--muted);margin-top:2px}
.card h4{margin-top:12px}
.check{display:flex;gap:8px;align-items:flex-start;font-weight:500;margin:10px 0}
.check input{width:20px;height:20px;flex:none;margin:0}
@media(max-width:700px){.wrap{padding:12px}.exp-selectors{grid-template-columns:1fr}.phase-track-list{grid-template-columns:1fr}}
"""

def mod(name):
    return esc((D / name).read_text(encoding="utf-8"))

catalog_json = (D / "catalogo-p1.json").read_text(encoding="utf-8").rstrip("\n")
catalog_inline = "window.P1_CATALOGO=" + esc(catalog_json) + ";"

scripts = [
    catalog_inline,
    mod("motor-p1.js"),
    mod("seguimiento-p1.js"),
    mod("registro-p1.js"),
    mod("app-registro.js"),
]
script_block = "\n".join("<script>\n" + s + "\n</script>" for s in scripts)

CSP = ("default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; "
       "img-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; object-src 'none'")

html = f"""<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="{CSP}">
<title>Seguimiento de rehabilitación P-1 · candidato aislado (prueba)</title>
<style>{base_css}
{extra_css}</style></head><body>
<header><div class="brand"><span class="mark" aria-hidden="true">S+</span><div><h1>Clínica Sinergia</h1><small>Expediente → Protocolo → Seguimiento de rehabilitación · P-1 (candidato aislado)</small></div></div><button id="theme" type="button" aria-label="Cambiar tema">Oscuro</button></header>
<div class="banner"><div class="notice"><strong>Candidato de integración · solo expedientes ficticios.</strong> Sección independiente del expediente. Sin pacientes reales, sin red, sin guardado en expediente, sin prescripción ni ratificación clínica. Roles = simulación, no autenticación.</div></div>
<main class="wrap" id="app">
<section id="exp" class="exp-panel"></section>
<nav id="nav" class="protonav-row" aria-label="Navegación de Protocolo"></nav>
<section id="seg" aria-label="Seguimiento de rehabilitación P-1"></section>
</main>
<div class="footer" id="foot">Candidato no publicado · ejecución local · sin datos de paciente real</div>
{script_block}
</body></html>
"""

out = D / "seguimiento-p1.html"
out.write_text(html, encoding="utf-8")
sha = hashlib.sha256(html.encode("utf-8")).hexdigest()
print("wrote", out, len(html.encode("utf-8")), "bytes")
print("sha256", sha)
