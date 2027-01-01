# Mastra workspace search misses words in Hindi, Bengali and Thai

This small project shows one bug in the BM25 search of a Mastra workspace (`@mastra/core` 1.91.0).

    npm install
    npm start

Each document contains the word that we search for, so every line should say `found`. Today four of them don't:

| Text | Word | Result |
|---|---|---|
| English | language | found |
| Russian | язык | found |
| Hindi | हिन्दी | NOT FOUND |
| Bengali | বাংলা | NOT FOUND |
| Arabic with vowel marks | مُحَمَّد | NOT FOUND |
| Thai | น้ำ | NOT FOUND |

The last three lines of the output (emoji, keycap, accent) work today. They are there to check that a fix doesn't break them.
