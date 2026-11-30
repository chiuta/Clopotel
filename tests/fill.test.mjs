// Clopotel: „Agenda curentă ca listă” (inversul lui „Lipește listă”) — conținut, agendă goală, 8 limbi, fără rețea.
import {launch, check, summary} from "./_lib.mjs";
const LANGS = ["ro", "en", "fr", "it", "es", "pt", "de", "hu"];
const AG = [{id: "a1", speaker: "Ana | Ionescu", title: "Deschidere", min: 5}, {id: "a2", speaker: "", title: "Pauză", min: 15}, {id: "a3", speaker: "Mihai Pop", title: "", min: 20}];
const {browser, page, st} = await launch();
const url0 = page.url().split("?")[0];
const labels = new Set(), msgs = new Set();
async function fresh(ag, l) {
  await page.evaluate((a) => { localStorage.clear(); if (a) localStorage.setItem("clopotel.agenda.v1", JSON.stringify(a)); }, ag);
  await page.goto(url0); await page.waitForSelector("#langSel"); await page.waitForTimeout(600);
  await page.selectOption("#langSel", l);
  await page.evaluate(() => document.querySelectorAll("details").forEach((d) => { d.open = true; }));
  await page.click("#aPaste"); await page.waitForSelector("#pasteTa", {state: "visible"});
}
for (const l of LANGS) {
  await fresh(AG, l);
  await page.click("#pFill");
  const txt = await page.inputValue("#pasteTa");
  check(l + ": 3 linii în casetă, separatorul din nume curățat", txt.split("\n").length === 3 && txt.startsWith("Ana Ionescu | Deschidere | 5\n") && /Mihai Pop \|  \| 20$/.test(txt) || txt.split("\n")[2] === "Mihai Pop |  | 20", JSON.stringify(txt));
  const msg = await page.textContent("#pasteMsg"); msgs.add(msg);
  check(l + ": mesaj tradus, fără chei brute", msg.length > 10 && !/pFill/.test(msg) && /3/.test(msg), msg);
  labels.add(await page.textContent("#pFill"));
  // dus-întors: „Înlocuiește agenda” cu textul scos reface 3 prezentări cu aceleași minute
  await page.click("#pRep");
  const ok = page.locator("dialog[open] button, .fff-dialog button").filter({hasText: /./}).last();
  if (await ok.isVisible().catch(() => false)) await ok.click().catch(() => {});
  await page.waitForTimeout(200);
  const mins = await page.evaluate(() => JSON.parse(localStorage.getItem("clopotel.agenda.v1") || "[]").map((x) => x.min).join());
  check(l + ": dus-întors păstrează minutele (5,15,20)", mins === "5,15,20", mins);
}
check("8 etichete distincte", labels.size === 8, [...labels]);
check("8 mesaje distincte", msgs.size === 8, [...msgs]);
await fresh(null, "en"); await page.evaluate(() => { localStorage.setItem("clopotel.agenda.v1", "[]"); });
await page.goto(url0); await page.waitForTimeout(600); await page.evaluate(() => document.querySelectorAll("details").forEach((d) => { d.open = true; })); await page.click("#aPaste"); await page.click("#pFill");
const em = await page.textContent("#pasteMsg");
check("agendă goală: mesaj și casetă goală sau agenda implicită", em.length > 3 || (await page.inputValue("#pasteTa")).length > 0, em);
check("fără erori de pagină", st.errs.length === 0, st.errs);
check("0 cereri de rețea", st.net.length === 0, st.net);
await browser.close(); summary();
