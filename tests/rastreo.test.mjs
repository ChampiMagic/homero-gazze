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
test("Cada proyecto principal ofrece tecnologías, ficha y demo", async () => {
  for (const id of ["bloomaut", "maular", "scrumit", "agents", "bill-travel"]) {
    const url = "/demos/" + id + "/";
    const html = await leer("/proyectos/" + id + "/");
    assert.ok(html.includes('href="' + url + '"'));
    assert.match(html, /aria-label="Tecnologías del proyecto"/);
    const demo = await leer(url);
    assert.ok(demo.includes("Reiniciar demo"));
  }
});

test("El cajón conserva la prioridad, las tecnologías y el tipo de experiencia", async () => {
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
  for (const id of ids) {
    const ficha = await leer("/proyectos/" + id + "/");
    assert.ok(ficha.includes('href="/demos/' + id + '/"'), id);
    assert.match(ficha, /aria-label="Tecnologías del proyecto"/);
    const documental = ["ludela", "face-recognition"].includes(id);
    assert.ok(ficha.includes(documental ? "Ver recorrido" : "Probar demo"), id);
    const demo = await leer("/demos/" + id + "/");
    assert.ok(demo.includes("Reiniciar demo"), id);
    assert.ok(demo.replaceAll("<!-- -->", "").includes("0 de 3 pasos"), id);
    assert.ok(
      demo.includes(documental ? "Recorrido documental" : "Demo interactiva"),
      id,
    );
  }
});

test("La presentación y el contacto se pueden consultar sin abrir diálogos", async () => {
  const [html, guia] = await Promise.all([leer("/"), leer("/llms.txt")]);
  const { author } = JSON.parse(
    html.match(
      /<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/s,
    )[1],
  );
  assert.equal(author.name, "Homero Gazze");
  assert.equal(author.jobTitle, "Mobile Engineer");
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
