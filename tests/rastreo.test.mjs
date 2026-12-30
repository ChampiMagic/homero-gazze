import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
const host = "https://homero-gazze.vercel.app";
async function leer(path) {
  if (process.env.TEST_SITE) {
    const res = await fetch(new URL(path, process.env.TEST_SITE));
    assert.equal(res.status, 200, path);
    assert.doesNotMatch(res.headers.get("x-robots-tag") || "", /noindex/i);
    return res.text();
  }
  return readFile(
    "dist" + path + (path.endsWith("/") ? "index.html" : ""),
    "utf8",
  );
}
test("El índice enlaza cada ficha sin ejecutar JavaScript", async () => {
  const [portada, indice, mapa, guia, robots, raiz] = await Promise.all(
    [
      "/",
      "/proyectos/",
      "/sitemap-0.xml",
      "/llms.txt",
      "/robots.txt",
      "/sitemap-index.xml",
    ].map(leer),
  );
  assert.match(portada, /<a [^>]*href="\/proyectos\/"/);
  assert.ok(robots.includes("Sitemap: " + host + "/sitemap-index.xml"));
  assert.ok(raiz.includes(host + "/sitemap-0.xml"));
  const archivos = (await readdir("src/proyectos")).filter((p) =>
    p.endsWith(".mdx"),
  );
  assert.ok(archivos.length > 0);
  for (const archivo of archivos) {
    const id = archivo.slice(0, -4);
    const ruta = "/proyectos/" + id + "/";
    assert.ok(indice.includes('href="' + ruta + '"'), ruta);
    assert.ok(mapa.includes("<loc>" + host + ruta + "</loc>"), ruta);
    assert.ok(guia.includes(host + ruta), ruta);
    const html = await leer(ruta);
    assert.ok(html.includes('rel="canonical" href="' + host + ruta + '"'));
    const datos = JSON.parse(
      html.match(
        /<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/s,
      )[1],
    );
    assert.equal(datos.url, host + ruta);
    assert.match(html, /<h1[^>]*>.+?<\/h1>/);
    assert.match(html, /<article[^>]*>.*?<p>.+?<\/p>/s);
    await readFile("public/objetos/" + id + ".webp");
  }
});
test("Solo se muestran sitios originales o imágenes con fuente", async () => {
  const sitios = {
    "corrientes-viva": "https://corrientes-viva.vercel.app/",
    maular: "https://maular-landing.vercel.app/",
  };
  const galerias = {
    bloomaut: 8,
    geral: 5,
    scrumit: 3,
    laposta: 2,
    kantina: 1,
    "2fast2furious": 1,
  };
  for (const archivo of await readdir("src/proyectos")) {
    const id = archivo.replace(/\.mdx$/, "");
    const ficha = await leer("/proyectos/" + id + "/");
    assert.match(ficha, /aria-label="Tecnologías del proyecto"/);
    assert.doesNotMatch(
      ficha,
      /Probar demo|Ver recorrido|simulación|datos ficticios/i,
    );
    const ruta = "/demos/" + id + "/";
    assert.equal(
      ficha.includes('href="' + ruta + '"'),
      Boolean(sitios[id] || galerias[id]),
      id,
    );
    if (!sitios[id] && !galerias[id]) {
      if (!process.env.TEST_SITE)
        assert.ok(
          (await leer(ruta)).includes("url=/proyectos/" + id + "/"),
          id,
        );
      continue;
    }
    const html = await leer(ruta);
    assert.doesNotMatch(html, /Reiniciar demo|Simulación web|\.demo</);
    if (sitios[id]) {
      assert.ok(html.includes('src="' + sitios[id] + '"'), id);
      assert.ok(html.includes("<iframe"), id);
    } else {
      assert.ok(!html.includes("<iframe"), id);
      const imgs = Array.from(
        html.matchAll(/<img [^>]*src="(\/capturas\/[^"]+)"/g),
        (m) => m[1],
      );
      assert.equal(imgs.length, galerias[id], id);
      for (const path of imgs) {
        assert.ok(path.startsWith("/capturas/" + id + "/"));
        assert.ok((await readFile("public" + path)).length > 1000);
        if (process.env.TEST_SITE) {
          const res = await fetch(new URL(path, process.env.TEST_SITE), {
            method: "HEAD",
          });
          assert.ok(
            res.ok && res.headers.get("content-type")?.startsWith("image/"),
            path,
          );
        }
      }
    }
  }
});
test("El cajón conserva la prioridad editorial", async () => {
  const ids = [
    "small",
    "geral",
    "corrientes-viva",
    "ludela",
    "daxes",
    "soulflow",
    "kantina",
    "laposta",
    "mask-detector",
    "nequi",
    "uber",
    "2fast2furious",
    "mikkabook",
    "ai-news",
    "uniswap",
    "face-recognition",
  ];
  const indice = await leer("/proyectos/");
  const orden = Array.from(
    indice.matchAll(/href="\/proyectos\/([a-z0-9-]+)\/"/g),
    (m) => m[1],
  );
  assert.deepEqual(orden.slice(5), ids);
});

test("La presentación y el contacto se pueden consultar sin abrir diálogos", async () => {
  const [html, guia] = await Promise.all([leer("/"), leer("/llms.txt")]);
  const { author } = JSON.parse(
    html.match(
      /<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/s,
    )[1],
  );
  assert.equal(author.name, "Homero Gazze");
  assert.equal(author.jobTitle, "Software Engineer");
  assert.equal(author.sameAs.length, 3);
  assert.ok(html.includes('href="mailto:' + author.email + '"'));
  assert.ok(guia.includes(author.email));
  for (const url of author.sameAs) {
    assert.ok(html.includes('href="' + url + '"'));
    assert.ok(guia.includes(url));
  }
  for (const text of [html, guia]) {
    assert.doesNotMatch(text, /hola@example.com|Biografía de ejemplo/);
    assert.match(text, /Jetpack Compose/);
    assert.match(text, /nenes\.io/);
  }
});

test("El CV general se ofrece en español e inglés y coincide con los PDF del sitio", async () => {
  const [inicio, guia] = await Promise.all([leer("/"), leer("/llms.txt")]);
  for (const lang of ["es", "en"]) {
    const ruta = "/cv/Homero-Gazze-" + lang + ".pdf";
    assert.ok(inicio.includes('href="' + ruta + '"'));
    assert.ok(guia.includes(host + ruta));
    const original = await readFile("public" + ruta);
    assert.equal(original.subarray(0, 5).toString(), "%PDF-");
    if (process.env.TEST_SITE) {
      const r = await fetch(new URL(ruta, process.env.TEST_SITE));
      assert.equal(r.status, 200);
      assert.match(r.headers.get("content-type") || "", /application\/pdf/);
      assert.deepEqual(Buffer.from(await r.arrayBuffer()), original);
    } else assert.deepEqual(await readFile("dist" + ruta), original);
  }
});

test("Las traducciones comparten URL con las fichas en español", async () => {
  const traducciones = JSON.parse(await readFile("src/english.json", "utf8"));
  const ids = (await readdir("src/proyectos"))
    .filter((p) => p.endsWith(".mdx"))
    .map((p) => p.slice(0, -4));
  assert.deepEqual(Object.keys(traducciones).sort(), ids.sort());
  const portada = await leer("/");
  assert.match(portada, /data-language/);
  assert.match(portada, /navigator.languages/);
  assert.match(portada, /What I Keep/);
  for (const id of ids) {
    const ficha = await leer("/proyectos/" + id + "/");
    assert.ok(ficha.includes('data-only="en"'), id);
    assert.ok(ficha.includes('data-only="es"'), id);
    assert.ok(ficha.includes(traducciones[id].intro), id);
  }
});
