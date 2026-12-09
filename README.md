# Euro Trip

A browser review arcade for AP European History, aligned to the AP European History Course and Exam Description (effective fall 2026). It has nine arcade machines, one per unit, a live Duel Arena, and a time-travel pixel-art battle quest called **The Broken Timeline**.

It's built on the same engine as the Civics Arcade and the Macro Arcade.

## Units

| # | Machine | Unit | Status |
|---|---------|------|--------|
| 1 | Rebirth & Discovery | Renaissance and Exploration (c. 1450–1648) | Open |
| 2 | Schism Station | Age of Reformation | Open |
| 3 | The Sun King's Court | Absolutism and Constitutionalism | Open |
| 4 | Enlightened Minds | Scientific, Philosophical, and Political Developments | Open |
| 5 | Revolution Road | Conflict, Crisis, and Reaction in the Late 18th Century | Open |
| 6 | Steam & Smoke | Industrialization and Its Effects | Open |
| 7 | Isms & Empires | 19th-Century Perspectives and Political Developments | Open |
| 8 | Trench Lines | 20th-Century Global Conflicts | Open |
| 9 | Iron Curtain | Cold War and Contemporary Europe | Open |

## Modes

- **Practice:** 10 untimed rounds, with an explanation after every answer.
- **Class Challenge:** everyone with the same set code gets the same 10 timed rounds and receives a check code. Teachers verify scores under **Teacher Tools** on the home page.
- **Battle Mode / Quest:** The Broken Timeline. A time traveler with a stolen Chronoscope chases the Unmaker, a creature of paradox, through nine chapters of European history. Progress is saved in each student's browser.
- **Duel Arena:** two students answer the same 10 questions at the same time, then swap codes to watch the battle.

Scores and saves stay on each player's device. Nothing is sent anywhere.

## Sensitive topics

Decks marked `memorial:true` (the Holocaust in Unit 8, and genocide in the former Yugoslavia in Unit 9) appear in every mode. In Battle Mode they are asked only in a non-combat encounter with a blue-helmeted peacekeeper (`memorial:1` in `chapters.js`): no dice, no damage, and no "defeat." Correct answers add timeline stability. No enemy ever asks these questions. To treat another deck the same way, add `memorial:true` to it and give that chapter a peacekeeper encounter.

## Editing questions

Each unit's content is in its own file. A sorting card looks like this:

```js
['Card text shown to students', binIndex, 'Explanation shown after answering'],
```

`binIndex` counts from 0 in that deck's `bins` list. A question deck (`mc:true`) uses `{q, c, w, x}`: question, correct answer, three wrong answers, explanation. Case files (`bosses`) are a short scenario with three linked questions.

## File map

- `index.html`: home screen (arcade floor and Teacher Tools)
- `unit1.html`: one page per machine
- `quest.html`: The Broken Timeline quest
- `duel.html`, `duel.js`: Duel Arena
- `engine.js`: modes, timer, scoring, check codes
- `civ.js`: turns card decks into rounds and draws the boards
- `battle.js`, `chapters.js`, `art.js`: battle system, story, pixel art
- `arcade.css`, `battle.css`: styles
