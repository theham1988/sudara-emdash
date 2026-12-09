# Translations

English is the source. Copy is written once, in English, in `src/site/content.ts` and in the
components, and passed through `tr()`. Each other language has one file here, `<code>.json`, that maps
the exact English text to its translation:

```json
{ "Get the price list": "รับรายการราคา" }
```

A text with no entry is shown in English. A language goes live when its file exists; the list of
possible languages is `ALL` in `src/site/i18n.ts`.

## When the English copy changes

1. Change the English in `content.ts` or the component.
2. Run `node scripts/i18n-check.mjs`. It opens every page, rewrites `source.json` (every English text
   in use) and writes `todo.<code>.json` for each language: the texts that now have no translation.
3. Translate the entries in each `todo.<code>.json`, move them into `<code>.json`, and run the check
   again until every language says `ok`. `--prune` removes entries no page uses any more.

`corepack pnpm run deploy` runs the check. Missing entries do not stop a deploy (they show in
English). Broken entries do: see the rules below.

`source.json` and `todo.*.json` are written by the script. Do not edit them by hand.

## Rules for a translation

- Keep every `{marker}` exactly as written (`{n}`, `{pct}`, `{from}`, `{date}`...). Figures are filled
  in from Sudara's live price list after translation.
- Keep baht amounts exactly as written: `THB 200,000`, `THB 12.14M`, `THB {amount}`. Always `THB`,
  a space, then the number. The currency conversion finds amounts by this pattern. Do not write
  `200,000 baht`, `฿200,000` or a localised number format. The budget choices (`10-15M THB`,
  `15-20M THB`, `Over 20M THB`) are the one exception: translate the words, keep the number before
  the currency, and never start them with `THB`.
- Do not change a fact, a number, a date or a percentage. Do not strengthen a claim: where the
  English says "expected", "may", "about" or "not guaranteed", the translation says the same. No
  yield or return is promised anywhere.
- Leasehold and freehold are the legal core. Use the term buyers in that language search for and
  keep it consistent on every page. Where the English word is itself used in that market, keep it
  in brackets on first use in a long text.
- Names stay as they are: Sudara, Andara Resort and Villas, Dr. Allan Zeman, Lan Kwai Fong, Paradise
  Group, Bangtao, Boat Avenue, Porto de Phuket, Laguna Golf Club, DocuSign, Sudara Rentals,
  PropertyGuru, Michelin Key. Place names may use the usual local spelling (ภูเก็ต, 普吉岛, Пхукет).
- Counts are filled in at run time (`{n} left`, `{n} residences remain`), so phrase them so they read
  correctly for any number.
- Some texts are pieces of one line, shown in this order: `Five hundred metres` + `from the sea`;
  a bold lead ending in a full stop (`Size.`) + the sentence after it; `Yes` + `, in your own name`;
  `from` + a price. Translate each piece so the line reads naturally when they are joined. A piece
  that starts with `, ` joins the word before it: keep that join natural in the language (the check
  accepts a leading comma, not a leading space).
- Page titles keep the ` | ` separator. Keep titles near 60 characters and descriptions near 155
  where the language allows.
- No em dashes and no curly quotes. Use the language's own plain punctuation.
- Plain text only: no HTML, no markdown.
- A key such as `Home##column of the price table` is one word with a note for the translator after
  `##`. Translate only the part before `##`. The note is never shown.
