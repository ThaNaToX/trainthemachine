/*
 * Der Trainingsplan als Daten.
 * Wer eine Übung, einen Link oder eine Stufe ändern will, ändert nur diese Datei.
 *
 * Felder pro Übung:
 *   name   Name der Übung
 *   meta   Sätze, Wiederholungen, Pause oder Typ (farbig hervorgehoben)
 *   cue    Technik-Hinweis
 *   video  Link zu einem Video (öffnet Instagram oder YouTube)
 *   link   "skills" verlinkt statt eines Videos auf die Skill-Leitern
 */
window.PLAN = {
  title: "Trainingsplan Athletik × Krav Maga",
  weeks: 12,

  sessions: {
    hard: {
      name: "Hard",
      day: "Montag",
      minutes: "45 min",
      focus:
        "Kraft-Ausdauer im Intervall: jede Übung 45 Sekunden, dann 15 Sekunden Pause. Klassische Übungen mit Kampfsport-Elementen. Knieschonend: keine Sprünge, keine tiefen Kniebeugen.",
      short: "Zirkel mit 12 Stationen: 45 Sekunden Vollgas, 15 Sekunden Pause, 3 Runden.",
      timeline: [
        { label: "Warm-up", text: "Lockeres Schattenboxen", time: "3 min" },
        { label: "3 Runden", text: "12 Stationen pro Runde, je 45 s Arbeit und 15 s Pause", time: "36 min" },
        { label: "Cool-down", text: "Dehnen", time: "6 min" }
      ],
      groups: [
        {
          title: "Stationen",
          items: [
            { name: "Push-Ups", meta: "Drücken", cue: "Jede Runde andere Variante (Classic, Diamond, Dip Bar).", video: "https://www.instagram.com/reel/DSklTv2EeIW/" },
            { name: "Wrestlers Halo", meta: "Rotation", cue: "Mit Gewichtsplatte. Im Video die 1. Übung.", video: "https://www.instagram.com/reel/DdeVaVnsQau/" },
            { name: "Kick Outs", meta: "Kampfsport", cue: "Kopf hoch. Wenn zu einfach, dann mit Handstand.", video: "https://www.instagram.com/reel/DeZkIw4Mbnb/" },
            { name: "Reissen", meta: "Ziehen", cue: "Mit Kettlebell oder Hantel. Möglichst gerade hoch.", video: "https://youtube.com/shorts/VpFdOL_xXfs" },
            { name: "Pull Over", meta: "Ganzkörper", cue: "Mit Gewichtsplatte.", video: "https://www.instagram.com/reel/Ddv7_B2InHx/" },
            { name: "Rotation Up", meta: "Rotation", cue: "Mit Gewichtsplatte. Im Video die 2. Übung.", video: "https://www.instagram.com/reel/DdeVaVnsQau/" },
            { name: "Back Roll Hip Thrust", meta: "Kampfsport", cue: "Hüfte nach vorne drücken und Fuss aufgestellt.", video: "https://www.instagram.com/reel/DfUYPMAozmY/" },
            { name: "Supermans", meta: "Rücken", cue: "Für 3 s halten.", video: "https://www.instagram.com/reel/DdiWK9AC7FL/" },
            { name: "Push-Ups mit Kettlebell", meta: "Rumpf", cue: "Nach jeder Liegestütz die Kettlebell unter dem Körper durchziehen. Im Video die 1. Übung.", video: "https://www.instagram.com/reel/DdZYHr5oHph/" },
            { name: "Iron Trident", meta: "Rumpf", cue: "Mit Gewichtsplatte oder Kettlebell.", video: "https://www.instagram.com/reel/Ddv7_B2InHx/" },
            { name: "Mountain Climbers", meta: "Finisher", cue: "Vollgas! Im Video die unterste Übung.", video: "https://www.instagram.com/reel/DDKn5C2yRP3/" },
            { name: "Schattenboxen", meta: "Kampfsport", cue: "Dient als Durchatmer." }
          ]
        }
      ]
    },

    skilled: {
      name: "Skilled",
      day: "Dienstag, jede 2. Woche",
      minutes: "40 min",
      focus:
        "Skill-Einheit in der Woche ohne Krav Maga am Dienstag. Schwerpunkt: Calisthenics und Kampfsport-Techniken, dazu Boxsack. Kein schweres Gewicht.",
      short: "Calisthenics, Technik und Boxsack. Kein schweres Gewicht.",
      groups: [
        {
          title: "Calisthenics · 15 min",
          items: [
            { name: "Handstand-, Klimmzug- und L-Sit-Leiter", meta: "Aktuelle Stufen üben", cue: "Die Stufen findest du unter Skills.", link: "skills" }
          ]
        },
        {
          title: "Kampfsport-Technik · 10 min",
          items: [
            { name: "Technik der Woche", meta: "Aussuchen und lernen", cue: "Zum Beispiel eine Schlagkombination oder eine Grappling-Technik.", video: "https://youtube.com/playlist?list=PLfI_g6WPeb9IDErc2NU7ZNlXSKrEerDS2" }
          ]
        },
        {
          title: "Boxsack · 10 min",
          items: [
            { name: "Boxsack-Runden", meta: "3 Runden × 2 min · 1 min Pause", cue: "Vollgas!" }
          ]
        },
        {
          title: "Nacken · 5 min",
          note: "Fünf Übungen, je 1 min. Bei Fragen: Trainer fragen.",
          items: [
            { name: "Kopf auf Boden rotieren", meta: "1 min", cue: "Knie und Hände auf dem Boden." },
            { name: "Kopf auf Boden rotieren", meta: "1 min", cue: "Knie in der Luft." },
            { name: "Kopf auf Boden rotieren", meta: "1 min", cue: "Hände in der Luft." },
            { name: "Ja sagen auf dem Rücken", meta: "1 min" },
            { name: "Nein sagen auf dem Rücken", meta: "1 min" }
          ]
        }
      ]
    },

    classic: {
      name: "Classic",
      day: "Freitag",
      minutes: "60 min",
      focus: "Klassisches Krafttraining für den Muskelaufbau. Wenige Übungen, dafür 4 bis 5 Sätze.",
      short: "Krafttraining für den Muskelaufbau: wenige Übungen, dafür 4 bis 5 Sätze.",
      groups: [
        {
          title: "Warm-up · 8 min",
          items: [
            { name: "Glute Bridge", meta: "2 × 12", cue: "Oben kurz halten. Zusatzgewicht optional.", video: "https://www.instagram.com/reel/DSNzUMfkScF/" },
            { name: "Hip Hinge mit leichter Kettlebell", meta: "2 × 12", cue: "Rücken lang, Hüfte nach hinten schieben.", video: "https://www.instagram.com/reel/DZ8xUhXtoYt/" },
            { name: "Dead Hang an der Klimmzugstange", meta: "2 × 60 s", cue: "Schultern aktiv, nicht durchhängen.", video: "https://www.instagram.com/reel/DGnLtIwJ2FW/" },
            { name: "Wall Handstand Hold", meta: "2 × 20–30 s", cue: "Schultern aktiv, Bauch fest.", video: "https://www.instagram.com/reel/DHY52BLI0oa/" }
          ]
        },
        {
          title: "A · Superset · 15 min",
          items: [
            { name: "A1 Klimmzug", meta: "5 × 3–8 · direkt zu A2", cue: "Schultern tief, Brust zur Stange. Aktuelle Stufe der Klimmzug-Leiter.", link: "skills" },
            { name: "A2 Kettlebell Overhead Press einarmig, stehend", meta: "5 × 6–12 / Seite · 90 s Pause, dann zurück zu A1", cue: "Bauch und Po fest, Ellbogen unter dem Handgelenk.", video: "https://www.instagram.com/p/CNk5xlKFdKn/" }
          ]
        },
        {
          title: "B · Hintere Kette · 12 min",
          items: [
            { name: "Romanian Deadlift mit Kettlebells", meta: "5 × 8–12 · 90 s Pause", cue: "Rücken lang, Hüfte nach hinten schieben, Knie nur leicht gebeugt.", video: "https://www.instagram.com/reel/Cj5kmvzDdek/" }
          ]
        },
        {
          title: "C · Gesäss · 8 min",
          items: [
            { name: "Hip Thrust mit Gewichtsscheibe", meta: "4 × 10–15 · 75 s Pause", cue: "Schultern auf Sofa oder Bank. Schienbeine senkrecht, oben 2 s halten, Knie nicht nach innen.", video: "https://www.instagram.com/reel/DUvWyrqCG6M/" }
          ]
        },
        {
          title: "D · Ziehen · 9 min",
          items: [
            { name: "Kettlebell Row einarmig", meta: "4 × 8–12 / Seite · 60 s Pause", cue: "Freie Hand abgestützt. Ellbogen zur Hüfte ziehen, Rücken bleibt ruhig.", video: "https://www.instagram.com/reel/DCE_cNHu39y/" }
          ]
        },
        {
          title: "Finisher · 8 min",
          items: [
            { name: "Farmer Carry", meta: "3 × 30 Meter · 60 s Pause", cue: "Mit zwei Kettlebells. Mit einer: Suitcase Carry, Seite wechseln. Aufrecht bleiben, Schultern tief.", video: "https://www.instagram.com/reel/DbBFZxgi4DQ/" },
            { name: "Dead Hang Rekord", meta: "1 × so lange wie möglich", cue: "Zeit stoppen und im Bericht als Notiz eintragen. Schultern aktiv." }
          ]
        }
      ],
      rules: {
        title: "Regeln für den Muskelaufbau",
        items: [
          "Der erste Satz dient zum Aufwärmen der Muskelgruppe. Entweder nicht bis zum Muskelversagen oder kein volles Gewicht.",
          "Jeden anderen Satz bis zum Muskelversagen trainieren. Sollte die Maximalwiederholung erreicht werden, ohne ans Muskelversagen zu kommen, muss das Gewicht erhöht werden.",
          "Gelingt in allen Sätzen die obere Wiederholungszahl sauber, kommt die nächste Stufe aus der Steigerung."
        ]
      },
      progression: {
        title: "Steigerung",
        items: [
          { name: "Klimmzug", steps: ["Aktuelle Leiter-Stufe", "Nächste Leiter-Stufe", "Klimmzug mit 3 s Absenken"] },
          { name: "Overhead Press", steps: ["8 kg", "8 kg mit 3 s Absenken", "12 kg"] },
          { name: "Romanian Deadlift", steps: ["Beidbeinig mit allen vorhandenen Kettlebells", "Beidbeinig mit 3 s Absenken", "B-Stance: ein Bein vorne, das hintere nur als Stütze"] },
          { name: "Hip Thrust", steps: ["Beidbeinig mit 15 kg", "Beidbeinig mit 15 kg + 10 kg", "Einbeinig mit 10 bis 15 kg"] },
          { name: "Kettlebell Row", steps: ["8 kg", "12 kg", "12 kg mit 3 s Absenken und 1 s Halten oben"] },
          { name: "Farmer Carry", steps: ["30 m", "40 m", "Schwerere Kettlebells oder weiteres Zusatzgewicht"] }
        ]
      }
    },

    long: {
      name: "Long",
      day: "Samstag oder Sonntag",
      minutes: "90 min",
      focus: "Du wählst jede Woche selbst, was Spass macht. Fokus auf Ausdauer oder mindestens Kraft-Ausdauer.",
      short: "Du wählst selbst, was Spass macht. Fokus auf Ausdauer oder Kraft-Ausdauer.",
      sports: [
        { name: "Velo / Indoor-Bike", hint: "Sattel hoch genug, Knie beugt nie über 90°." },
        { name: "Kraul- oder Rückenschwimmen", hint: "Kein Brustschwimmen (Scherschlag belastet das Knie)." },
        { name: "Rudern (Ergometer)", hint: "Kniebeugung bleibt unter 90°." },
        { name: "Wandern", hint: "Nur schmerzfrei." },
        { name: "Langlauf", hint: "Winter-Favorit." },
        { name: "Klettern", hint: "Bouldern als Alternative." },
        { name: "Joggen mit Vitaparcours", hint: "Nur schmerzfrei." },
        { name: "Mini-Triathlon", hint: "3 × 30 min." },
        { name: "Boxsack-Runden", hint: "Bis er nicht mehr steht." },
        { name: "Paddle-Tennis", hint: "Nur schmerzfrei." },
        { name: "Open Mat", hint: "Ausgiebiges Sparring, möglichst ohne Pausen." },
        { name: "Eigene Idee", hint: "Mit dem Trainer abklären." }
      ]
    },

    short: {
      name: "Short",
      day: "Freiwillig",
      minutes: "ca. 30 min",
      focus: "Kettlebell-Workout nach Joe Rogan gegen Langeweile. Regel: maximal 1× pro Woche.",
      short: "Kettlebell-Workout gegen Langeweile. Höchstens einmal pro Woche.",
      video: { label: "Erklärung ansehen", url: "https://www.instagram.com/reel/Deb-Rirs5oG/" },
      groups: [
        {
          title: "Aufwärmen",
          items: [
            { name: "Push-ups", meta: "5 × 20", cue: "Richtige, sonst auf den Knien, sonst Negative." },
            { name: "Rumpfbeugen mit Beinen hoch", meta: "5 × 20", cue: "Mit dem Bauch eindrehen, nicht mit der Hüfte." }
          ]
        },
        {
          title: "Kettlebell",
          items: [
            { name: "Swing einarmig", meta: "3 × 10 / Seite", cue: "Hüfte schnappt, Knie nur leicht gebeugt." },
            { name: "Clean & Press", meta: "3 × 10 / Seite", cue: "Hilft für den Handstand." },
            { name: "Windmill", meta: "3 × 10 / Seite", cue: "Beine gestreckt, Blick zur Kettlebell." },
            { name: "Renegade Row + Push-up", meta: "3 × 10 / Seite", cue: "Links und rechts abwechselnd." }
          ]
        }
      ]
    }
  },

  /* Seite "Basics": nur zum Nachlesen, ohne Häkchen. */
  basics: {
    intro: "Training wirkt nur mit genug Essen und Schlaf. Das ist dein grösster Hebel für Fortschritt und gegen Verletzungen.",
    tiles: [
      { label: "Schlaf", value: "7–9 h", text: "pro Nacht" },
      { label: "Protein", value: "1–2 g", text: "pro kg Körpergewicht und Tag" }
    ],
    cards: [
      { title: "Kohlenhydrate", text: "Vor und nach jeder Einheit eine Portion." },
      { title: "Viel essen", text: "Keine Diät und keine Kalorienreduktion während des Plans." },
      { title: "Trinken", text: "Wasser zu jedem Training. Keine Energy Drinks nach 17:00." },
      { title: "Kreatin", tag: "Optional", style: "optional", text: "Kreatin Monohydrat, 5 g pro Tag. Nur mit OK der Eltern." },
      { title: "Warnzeichen", style: "alert", text: "Dauernd müde, oft krank oder keine Lust mehr aufs Training? Sag es deinem Trainer." }
    ]
  },

  ladderRule: "Eine Stufe ist geschafft, wenn sie in zwei Einheiten hintereinander sauber gelingt.",

  ladders: [
    {
      id: "hspu",
      name: "Handstand Push-up",
      stages: [
        "Pike Push-up am Boden, 3 × 10",
        "Pike Push-up, Füsse auf Box, 3 × 8",
        "Wall Walk + Hold 30 s, 3 ×",
        "Wall Handstand Hold 60 s",
        "Negative Handstand Push-up, 5 s abwärts, 3 × 3",
        "Handstand Push-up partial, Block unter dem Kopf, 3 × 3",
        "Voller Handstand Push-up an der Wand",
        "6 Handstand Push-ups an der Wand",
        "Voller Handstand Push-up ohne Wand",
        "6 Handstand Push-ups ohne Wand"
      ]
    },
    {
      id: "pullup",
      name: "Klimmzug",
      stages: [
        "Ring- oder Tisch-Row, 3 × 12",
        "Negative Klimmzüge, 5 s abwärts, 3 × 4",
        "Band-assistierte Klimmzüge, 3 × 6",
        "1 sauberer Klimmzug",
        "3 Klimmzüge am Stück",
        "6 Klimmzüge am Stück",
        "10 Klimmzüge am Stück",
        "20 Klimmzüge am Stück",
        "1 Muscle Up",
        "6 Muscle Ups"
      ]
    },
    {
      id: "lsit",
      name: "L-Sit",
      stages: [
        "Tuck Sit, 3 × 10 s",
        "Tuck Sit, 3 × 20 s",
        "One-Leg L-Sit, 3 × 10 s",
        "One-Leg L-Sit, 3 × 20 s",
        "L-Sit, 3 × 10 s",
        "L-Sit, 3 × 20 s",
        "L-Sit, 3 × 30 s",
        "L-Sit to Tuck Planche, 3 × mit je 3 s halten",
        "L-Sit to Tuck Planche, 10 × mit je 3 s halten",
        "L-Sit to Handstand, 6 × mit je 3 s halten"
      ]
    }
  ]
};
