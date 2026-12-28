#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Genera la PROYECCIÓN PÚBLICA del catálogo educativo de Exploración clínica
a partir de la FUENTE ÚNICA de revisión (privada, NO versionada en este repo).

Por qué existe (orden REV.06 §3):
- El catálogo completo de revisión (con técnica/lectura/seguimiento/apoyos de fichas
  aún NO ratificadas por el responsable clínico, más notas de auditoría y estados
  internos) NO debe vivir en el repositorio público ni servirse por el SW.
- Lo que el repo sirve (exploracion_clinica.json) es una PROYECCIÓN derivada:
  * De las fichas NO aprobadas se OMITE el contenido operativo (técnica, lectura
    operativa, criterios de positividad, ejemplo de prueba realizada, seguimiento,
    apoyos visuales, fuentes). No es ocultar por CSS: el dato no viaja.
  * Se conservan identificación (id, región, nombre, tipo, alias) + "qué valora"
    (objetivo, etiqueta) + seguridad (protectora) + estado/modo para el render.
  * Las de modo 'seguridad' conservan además el "no descarta" (anti-falso-negativo).
  * Solo las fichas con estado_aprobacion == 'aprobada' (ratificadas por Carlos y el
    responsable competente) y que NO sean de modo restringida/referencia/historia
    exportan su contenido operativo completo.
- Nunca se exportan: notas de auditoría (nota_revision), estados/códigos internos
  de revisión (estado, origen, prioridad, decision del mapa), ni punteros de
  revisión (contrastar_original). Esos solo existen en la fuente privada.

Reproducible: la fuente privada se descarga de Drive (carpeta de Exploración clínica)
y se pasa como argumento. El script es determinista.

Uso:
    python3 docs/gen_exploracion_publico.py <fuente_privada.json> <salida_publica.json>
"""
import json, sys

KEEP_ALWAYS = ("id", "region", "nombre", "tipo", "app_nombres",
               "estado_aprobacion", "modo_consulta", "objetivo", "seguridad")
KEEP_NAV = ("relacionados", "alias_de", "componentes")
# Modos que NUNCA exportan instrucción operativa (ni siquiera si su estado cambiara).
HARD_GATE = {"restringida", "referencia_no_ejecutar", "historia_no_provocar"}
# LISTA POSITIVA (REV.06 §2.1): únicos modos que PUEDEN exportar contenido operativo a la
# proyección PÚBLICA, y solo si la ficha está aprobada. 'especializada' NO está aquí: aunque
# se ratifique, sus técnicas quedan solo en revisión privada hasta definir acceso autenticado
# real (fuera de este PR). Un JSON público no se vuelve privado por ocultarlo en pantalla.
PUBLIC_OPERATIVE_MODES = {"consulta_educativa", "seguridad"}
# Contenido operativo: solo para fichas aprobadas y de modo en PUBLIC_OPERATIVE_MODES.
OPERATIVE = ("tecnica", "lectura", "si_negativa_o_contraste", "registro_ejemplo",
             "seguimiento", "apoyo_visual", "estado_visual", "credito_visual",
             "pagina_manual", "pagina_atlas", "fuentes_originales",
             "fuentes_nuevas_contexto")
# Campos que NUNCA van a la proyección pública (auditoría / estado interno / código de revisión).
NEVER = ("nota_revision", "estado", "origen", "prioridad", "contrastar_original")

EST_OK = {"pendiente", "restringida", "aprobada"}
MODO_OK = {"consulta_educativa", "especializada", "seguridad",
           "referencia_no_ejecutar", "historia_no_provocar", "restringida"}


def project_ficha(f):
    est = f.get("estado_aprobacion")
    modo = f.get("modo_consulta")
    out = {k: f[k] for k in KEEP_ALWAYS if k in f}
    for k in KEEP_NAV:
        if f.get(k):
            out[k] = f[k]
    # Modo seguridad: el "un negativo/ausente no descarta" es protector → siempre.
    if modo == "seguridad" and f.get("si_negativa_o_contraste"):
        out["si_negativa_o_contraste"] = f["si_negativa_o_contraste"]
    # Contenido operativo SOLO con LISTA POSITIVA explícita (REV.06 §2.2): aprobada Y modo público
    # permitido. No depende de assert (Python -O los suprime) ni de "no está en HARD_GATE":
    # un estado/modo desconocido o 'especializada' NO exporta técnica (fallo cerrado).
    if est == "aprobada" and est in EST_OK and modo in PUBLIC_OPERATIVE_MODES:
        for k in OPERATIVE:
            v = f.get(k)
            if v not in (None, "", [], {}):
                out[k] = v
    return out


def main():
    if len(sys.argv) != 3:
        sys.exit("uso: gen_exploracion_publico.py <fuente_privada.json> <salida_publica.json>")
    src = json.load(open(sys.argv[1], encoding="utf-8"))
    fichas = src["fichas"]
    mapa = src["mapa_app"]

    # Validación de integridad (fallo cerrado si el catálogo llega incoherente).
    ids = [f["id"] for f in fichas]
    assert len(ids) == len(set(ids)), "IDs de ficha duplicados"
    fset = set(ids)
    for f in fichas:
        assert f.get("estado_aprobacion") in EST_OK, "estado_aprobacion inválido en " + f["id"]
        assert f.get("modo_consulta") in MODO_OK, "modo_consulta inválido en " + f["id"]
    for m in mapa:
        for fid in (m.get("fichas") or []):
            assert fid in fset, "mapa apunta a ficha inexistente " + fid

    out_fichas = [project_ficha(f) for f in fichas]
    # mapa_app: sin 'decision' (nota interna de revisión); todo lo demás resuelve enlaces.
    out_mapa = [{k: m[k] for k in ("zona", "region", "grupo", "nombre_app", "alias_app", "fichas") if k in m}
                for m in mapa]

    # Candado de salida: operativo SOLO si (aprobada Y modo público permitido). Cubre no aprobadas,
    # modos de bloqueo, 'especializada' aprobada y cualquier estado/modo desconocido (fallo cerrado).
    for f in out_fichas:
        permitido = (f.get("estado_aprobacion") == "aprobada"
                     and f.get("modo_consulta") in PUBLIC_OPERATIVE_MODES)
        if not permitido:
            for k in ("tecnica", "lectura", "registro_ejemplo", "seguimiento",
                      "apoyo_visual", "estado_visual", "credito_visual",
                      "fuentes_originales", "fuentes_nuevas_contexto",
                      "pagina_manual", "pagina_atlas"):
                assert k not in f, "FUGA operativa en proyección: " + f.get("id", "?") + "." + k
        for k in NEVER:
            assert k not in f, "campo interno en proyección: " + f.get("id", "?") + "." + k

    public = {"fichas": out_fichas, "mapa_app": out_mapa}
    with open(sys.argv[2], "w", encoding="utf-8") as fo:
        json.dump(public, fo, ensure_ascii=False, separators=(",", ":"))

    aprob = sum(1 for f in out_fichas if f.get("estado_aprobacion") == "aprobada")
    conop = sum(1 for f in out_fichas if "tecnica" in f)
    print("proyección: %d fichas, %d mapa, %d aprobadas, %d con técnica operativa"
          % (len(out_fichas), len(out_mapa), aprob, conop))


if __name__ == "__main__":
    main()
