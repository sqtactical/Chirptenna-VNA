"""Capturas de los README (docs/capturas/<idioma>/): la web en modo simulado, con Playwright. No toca ningún NanoVNA.

    python herramientas/capturas_readme.py [--canal msedge] [--idiomas es en fr de]

Necesita `pip install playwright`; con --canal msedge usa el Edge instalado.
"""
import argparse
import functools
import http.server
import os
import threading

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

NOMBRES = {"es": ("De serie", "Centrada", "Casera"), "en": ("Stock", "Centred", "Home-made"),
           "fr": ("D'origine", "Centrée", "Maison"), "de": ("Serie", "Zentriert", "Eigenbau")}


class Silencioso(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def recorte(pag, selectores, ruta, margen=12):
    """Captura el rectángulo que abarca todos los elementos (coordenadas de la página entera)."""
    c = pag.evaluate("""s => { const r = s.flatMap(q => [...document.querySelectorAll(q)]).filter(e => e.offsetHeight).map(e => e.getBoundingClientRect());
        const x = Math.min(...r.map(a => a.left)), y = Math.min(...r.map(a => a.top)) + scrollY;
        return { x, y, width: Math.max(...r.map(a => a.right)) - x, height: Math.max(...r.map(a => a.bottom)) + scrollY - y }; }""", selectores)
    pag.screenshot(path=ruta, full_page=True, clip={"x": c["x"] - margen, "y": c["y"] - margen,
                                                    "width": c["width"] + 2 * margen, "height": c["height"] + 2 * margen})


def abrir(nav, base, idioma, modo, ancho, alto):
    pag = nav.new_context(viewport={"width": ancho, "height": alto}, color_scheme="light", service_workers="block").new_page()
    pag.goto(f"{base}/?idioma={idioma}")
    pag.wait_for_function("document.querySelector('#antena-sim')?.options.length > 0")
    pag.click(f"#modo-{modo}")
    pag.check("#simulado")
    return pag


def medir(pag, antena):
    pag.select_option("#antena-sim", antena)
    pag.fill("#retardo", "0")
    if pag.is_disabled("#medir"):
        pag.click("#conectar")
        pag.wait_for_function("!document.querySelector('#medir').disabled")
    pag.click("#medir")
    pag.wait_for_function("!document.querySelector('#resultados').hidden && !document.querySelector('#medir').disabled")
    pag.wait_for_timeout(600)


def main():
    from playwright.sync_api import sync_playwright
    ap = argparse.ArgumentParser()
    ap.add_argument("--canal", default=None)
    ap.add_argument("--idiomas", nargs="+", default=["es", "en", "fr", "de"])
    a = ap.parse_args()
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Silencioso, directory=RAIZ))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{srv.server_address[1]}"
    with sync_playwright() as pw:
        nav = pw.chromium.launch(channel=a.canal) if a.canal else pw.chromium.launch()
        for idioma in a.idiomas:
            sal = os.path.join(RAIZ, "docs", "capturas", idioma)
            os.makedirs(sal, exist_ok=True)
            ruta = lambda n: os.path.join(sal, n + ".png")

            # Portada: el veredicto y la curva de ROE, con Cricky al lado
            p = abrir(nav, base, idioma, "simple", 1300, 800)
            medir(p, "meshtastic_serie")
            p.evaluate("""() => { document.querySelector('#grillo-burbuja').hidden = true;
                scrollTo(0, document.querySelector('#tarjeta-reco').getBoundingClientRect().top + scrollY - 14); }""")
            p.wait_for_timeout(300)
            p.screenshot(path=ruta("veredicto"))
            # Comparar antenas
            for ant, nombre in zip(("meshtastic_serie", "meshtastic_buena", "meshtastic_casera"), NOMBRES[idioma]):
                medir(p, ant)
                p.fill("#cmp-nombre", nombre)
                p.click("#cmp-guardar")
            p.evaluate("document.querySelector('#grillo').style.display = 'none'")
            p.wait_for_timeout(500)
            recorte(p, ["#cmp-tabla", "#cmp-grafico"], ruta("comparar"), 0)
            p.context.close()

            # Asistente de calibración, primer patrón
            p = abrir(nav, base, idioma, "simple", 900, 800)
            p.click("#conectar")
            p.wait_for_function("!document.querySelector('#medir').disabled")
            p.click("#cal-abrir")
            p.wait_for_selector("#pl-ir")
            p.click("#pl-ir")
            p.wait_for_selector(".fig-paso")
            p.evaluate("document.querySelector('#grillo').style.display = 'none'")
            p.wait_for_timeout(500)
            recorte(p, ["#asistente"], ruta("calibracion"))
            p.context.close()

            # Avanzado: gráficas y TDR
            p = abrir(nav, base, idioma, "avanzado", 1180, 900)
            medir(p, "meshtastic_buena")
            recorte(p, ["section:has(> #smith)", "section:has(> #g-z)", "section:has(> #g-fase)"], ruta("avanzado"))
            p.context.close()
            p = abrir(nav, base, idioma, "avanzado", 900, 900)
            p.click("#conectar")
            p.wait_for_function("!document.querySelector('#medir').disabled")
            p.click("#extra-tdr > summary")
            p.click("#tdr-medir")
            p.wait_for_selector("#tdr-resultado:not([hidden])")
            p.wait_for_timeout(500)
            recorte(p, ["#tdr-tabla", "#tdr-g"], ruta("tdr"), 0)
            p.context.close()
            print(idioma, "hecho")
        nav.close()
    srv.shutdown()


if __name__ == "__main__":
    main()
