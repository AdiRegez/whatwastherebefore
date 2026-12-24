// SPDX-FileCopyrightText: 2026 Adrian Regez
// SPDX-License-Identifier: MIT AND CC-BY-4.0
// Code: MIT. Der Beispieltext über die Giraffe (deutsch und englisch): CC BY 4.0. Siehe LICENSE.txt.

/* ============================================================================
   WHAT WAS THERE BEFORE  ·  example.js
   ----------------------------------------------------------------------------
   Das Beispiel auf example.html: ein kurzer Text über die Giraffe, dessen
   Schreibverlauf hier als "Partitur" notiert ist – jeder Anschlag, jede Pause,
   jede Streichung, jeder Mausweg. script.js spielt die Partitur durch dieselbe
   Aufzeichnung wie echtes Tippen (siehe dort, Abschnitt 11) und zeichnet das
   Ergebnis. Das Beispiel ist also inszeniert, das Bild aber echt.

   Die Partitur ist so gesetzt, dass auf kleinem Raum alles vorkommt, was das
   Werk aufzeichnet:
     · Tempo         schnell (kursiv, eng) und langsam (weit)
     · Pausen        Lücke in der Zeile, neue Zeile (ab 5 s), Leerzeile (ab 14 s)
     · Tastendauer   lange gehaltene Tasten: grösser, kräftiger, dunkler
     · Streichungen  Absatz ersetzt, Stelle markiert und gelöscht, Wort ersetzt,
                     Rücktaste (jeder Anschlag eine eigene Schicht)
     · Ergänzungen   nachträglich eingefügtes Wort, nachträglich angehängter Buchstabe
     · Mausspur      Wege, Ruhepunkte, einfache, doppelte und dreifache Klicks

   WICHTIG beim Ändern:
     · Der fertige Text steht zusätzlich als gewöhnlicher Text in example.html
       (für Suchmaschinen und für Browser ohne JavaScript). Beide Fassungen
       müssen Zeichen für Zeichen übereinstimmen.
     · Die Leseanleitung in example.html nennt Stellen aus dieser Partitur
       («höher», «nur», «etwa» …) und die Zahl der Anschläge und Klicks.
     · Wird MITTEN im Text getippt, darf der getippte Buchstabe nicht derselbe
       sein wie der, der unmittelbar folgt (z. B. «n» direkt vor «neck»): Die
       Aufzeichnung vergleicht nur den Text vorher und nachher und könnte dann
       den falschen der beiden Buchstaben für den neuen halten.

   Datenschutz: Diese Datei speichert nichts und sendet nichts.
   ============================================================================ */

(function () {
  "use strict";

  const FAST = { ms: 68, vary: 0.15 };            // schnell: unter 100 ms je Anschlag → kursiv
  const SLOW = { ms: 700, vary: 0.1 };            // langsam: über 600 ms je Anschlag → weit
  const HELD = { ms: 440, dwell: 350, vary: 0.1 };// lange gehaltene Tasten → grösser, kräftiger
  const NEWLINE = { ms: 235 };

  const SCORE = {

    /* ------------------------------ Deutsch ------------------------------ */
    de: [
      // Der Zeiger liegt links unten im Schreibfeld und wird beiseitegelegt
      ["enter", 0.12, 5.2],
      ["wait", 350],
      ["move", { at: [0.78, 1.6] }],
      ["wait", 800],

      // Titel
      ["type", "Die Giraffe"],
      ["type", "\n\n", NEWLINE],

      // Erster Anlauf …
      ["wait", 1300],
      ["type", "Die Giraffe ist ein sehr grosses Tier."],
      // … wird verworfen: Dreifachklick wählt den Absatz, der neue Satz ersetzt ihn
      ["wait", 900],
      ["tri", "Die Giraffe ist"],
      ["type", "Kein Tier an Land ist "],
      ["type", "höher", HELD],
      ["type", " als sie: Ein ausgewahc"],              // Buchstabendreher …
      ["wait", 260],
      ["back", 2, { ms: 105 }],                         // … sofort mit der Rücktaste behoben
      ["type", "chsener Bulle kann über "],
      ["wait", 2400],                                   // Zögern vor der Zahl → Lücke in der Zeile
      ["type", "fünf Meter messen."],
      ["wait", 700],
      ["type", " Und doch trägt ihr langer Hals sieben Wirbel, genauso viele wie deiner."],

      // Gleich nachgetragen: «nur» vor «sieben» → rostrot
      ["click", { before: "sieben" }, { ms: 520 }],
      ["type", "nur "],
      ["click", "end"],
      ["type", "\n\n", NEWLINE],
      ["park", 70, 64],

      // Zweiter Absatz
      ["wait", 1700],
      ["type", "Trinken muss sie nur alle paar Tage; dann spreizt sie die Vorderbeine weit. "],
      ["wait", 6200],                                   // lange Pause → der Satz beginnt auf neuer Zeile
      ["type", "Ihre dunkle Zunge, fast einen halben Meter lang, holt die Blätter zwischen den Dornen der Akazie hervor."],
      // «holt» → «pflückt»: Doppelklick wählt das Wort
      ["wait", 500],
      ["dbl", "holt"],
      ["type", "pflückt"],
      ["click", "end"],
      ["type", "\n\n", NEWLINE],
      ["park", -60, 62],

      // Dritter Absatz
      ["wait", 1500],
      ["type", "Beim Gehen setzt sie beide Beine einer Seite fast gleichzeitig vor. "],
      ["wait", 1100],
      ["type", "Sie sieht langsam aus, "],
      ["wait", 2900],
      ["type", "aber das täuscht."],
      // Der Satz wird mit der Maus markiert und gelöscht …
      ["wait", 1900],
      ["drag", "Sie sieht langsam aus, aber das täuscht."],
      ["cut"],
      // … und schnell neu geschrieben
      ["wait", 500],
      ["type", "Im Galopp erreicht sie gut fünfzig Kilometer pro Stunde", FAST],
      ["type", " und wirkt doch, als liefe sie in "],
      ["type", "Zeitlupe", SLOW],
      ["type", ".", { ms: 400 }],
      ["type", "\n\n", NEWLINE],

      // Vierter Absatz
      ["wait", 2000],
      ["type", "Ein Kalb fällt bei der Geburt etwa"],
      ["wait", 450],
      ["back", 4, { ms: 150 }],                         // «etwa» Buchstabe für Buchstabe gelöscht
      ["type", "fast zwei Meter tief und steht meist innerhalb einer Stunde auf eigenen Beinen."],
      ["wait", 800],
      ["type", " Sein Fleckenmuster gleicht keinem anderen. "],
      ["wait", 15000],                                  // sehr lange Pause → eine Zeile bleibt leer
      ["type", "Was am ersten Tag auf seinem Fell geschrieben stand, bleibt."],

      // Durchlesen mit der Maus; «Akazie» wird zu «Akazien» (angehängter Buchstabe → rostrot)
      ["wait", 2200],
      ["move", { before: "Ihre dunkle", dy: 17 }],
      ["move", { after: "lang,", dy: 17 }, { ms: 2600, bend: 0.03 }],
      ["wait", 700],
      ["click", { after: "Akazie" }],
      ["type", "n"],

      // Das letzte Wort wird ersetzt – «bleibt» bleibt als jüngste Schicht stehen
      ["wait", 900],
      ["dbl", "bleibt"],
      ["type", "steht dort noch am letzten"],

      // Der Zeiger verlässt das Schreibfeld in Richtung «FERTIG»
      ["wait", 1500],
      ["leave", 150, 95],
      ["wait", 700],
    ],

    /* ------------------------------ English ------------------------------ */
    en: [
      ["enter", 0.12, 5.2],
      ["wait", 350],
      ["move", { at: [0.78, 1.6] }],
      ["wait", 800],

      ["type", "The giraffe"],
      ["type", "\n\n", NEWLINE],

      ["wait", 1300],
      ["type", "The giraffe is a very large animal."],
      ["wait", 900],
      ["tri", "The giraffe is"],
      ["type", "No animal on land stands "],
      ["type", "taller", HELD],
      ["type", ": a full-gor"],
      ["wait", 260],
      ["back", 2, { ms: 105 }],
      ["type", "rown bull can measure more than "],
      ["wait", 2400],
      ["type", "five metres."],
      ["wait", 700],
      ["type", " And yet its long neck holds seven vertebrae, exactly as many as yours."],

      ["click", { before: "seven" }, { ms: 520 }],
      ["type", "only "],
      ["click", "end"],
      ["type", "\n\n", NEWLINE],
      ["park", 70, 64],

      ["wait", 1700],
      ["type", "It needs to drink only every few days; when it does, it spreads its forelegs wide. "],
      ["wait", 6200],
      ["type", "Its dark tongue, almost half a metre long, takes the leaves from between the thorns of the acacia."],
      ["wait", 500],
      ["dbl", "takes"],
      ["type", "plucks"],
      ["click", "end"],
      ["type", "\n\n", NEWLINE],
      ["park", -60, 62],

      ["wait", 1500],
      ["type", "When it walks, it moves both legs on one side almost together. "],
      ["wait", 1100],
      ["type", "It looks slow, "],
      ["wait", 2900],
      ["type", "but that is deceptive."],
      ["wait", 1900],
      ["drag", "It looks slow, but that is deceptive."],
      ["cut"],
      ["wait", 500],
      ["type", "At a gallop it reaches a good fifty kilometres an hour", FAST],
      ["type", " and yet seems to be running in "],
      ["type", "slow motion", SLOW],
      ["type", ".", { ms: 400 }],
      ["type", "\n\n", NEWLINE],

      ["wait", 2000],
      ["type", "A calf drops about"],
      ["wait", 450],
      ["back", 5, { ms: 150 }],
      ["type", "almost two metres at birth and is usually standing on its own legs within an hour."],
      ["wait", 800],
      ["type", " Its pattern of spots is like no other. "],
      ["wait", 15000],
      ["type", "What was written on its coat on the first day remains."],

      ["wait", 2200],
      ["move", { before: "Its dark", dy: 17 }],
      ["move", { after: "long,", dy: 17 }, { ms: 2600, bend: 0.03 }],
      ["wait", 700],
      ["click", { after: "acacia" }],
      ["type", "s"],

      ["wait", 900],
      ["dbl", "remains"],
      ["type", "is still there on the last"],

      ["wait", 1500],
      ["leave", 150, 95],
      ["wait", 700],
    ],
  };


  /* --------------------------------------------------------------------------
     Abspielen
     Die Zeilenbreite des Beispiels ist die Textbreite des Blatts «Der fertige
     Text» – dieselbe Breite, die auf diesem Gerät auch das Schreibfeld hätte.
     Das Beispiel sieht deshalb so aus, wie ein hier geschriebener Text aussähe.
     ------------------------------------------------------------------------ */
  let lastWidth = 0;

  function measure() {
    const sheet = document.getElementById("finalText");
    if (!sheet || typeof getComputedStyle !== "function") return 0;
    const cs = getComputedStyle(sheet);
    const w = sheet.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
    return w > 60 ? Math.max(220, Math.round(w)) : 0;
  }

  function play() {
    const api = window.WWTB;
    if (!api || typeof api.playScore !== "function") return;
    lastWidth = measure();
    const result = api.playScore(SCORE[api.lang === "en" ? "en" : "de"], { seed: 7, wrapWidth: lastWidth });
    if (result.skipped.length && window.console) {
      console.warn("example.js: Schritte ohne passende Textstelle:", result.skipped);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", play);
  else play();

  // Sprachwechsel: die andere Fassung abspielen
  document.addEventListener("wwtb:langchange", play);

  // Fensterbreite/Drehung des Geräts: neu setzen, wenn sich die Textbreite ändert
  let resizeTimer = 0;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (Math.abs(measure() - lastWidth) > 8) play();
    }, 200);
  });
})();
