import type { Dict } from "../types";

export default {
    title: "About",
    description: "Who makes Jotoba and where its dictionary data, example sentences, audio and stroke orders come from.",
    heading: "About Jotoba",
    intro: "Jotoba is a free Japanese dictionary for words, kanji, example sentences and names. It is built on resources that many people share for free. This page credits them and the people behind Jotoba.",
    team: {
        title: "Who makes Jotoba",
        roles: {
            backend: "Backend",
            frontend: "Frontend",
        },
    },
    jotoKun: "Joto-kun, our tanuki, was drawn by a good friend of ours who is a true wizard when it comes to design.",
    sources: {
        title: "Data sources",
        intro: "Thank you to everyone who creates and shares these resources. Each one is used under its own license. The labels show how a source is marked in the search results.",
        license: "License: <link>{{name}}</link>",
        dictionary: {
            title: "Words, kanji and names",
            text: "Word, kanji and name data come from <jmdict>JMdict</jmdict>, <kanjidic>KANJIDIC2</kanjidic>, <kradfile>KRADFILE</kradfile> and <jmnedict>JMnedict</jmnedict>. These files are the property of the <edrdg>Electronic Dictionary Research and Development Group</edrdg>.",
            /** Where the meanings in other languages within JMdict come from (EDRDG's WWWJDIC documentation) */
            translations:
                "JMdict also contains meanings in other languages, whose compilers hold the copyright to them: German from <wadoku>WaDoku</wadoku> by Ulrich Apel, Russian from <warodai>Warodai</warodai> (converted by Vitaly Zagrebelny), Spanish from <hispadic>HISPADIC</hispadic> and the RUI dictionary by Francisco Barberan, French from the <dicofj>Dictionnaire français-japonais</dicofj> by Jean-Marc Desperrier and the JMdict internationalization project, Hungarian from the Japanese-Hungarian dictionary by <varga>István Varga</varga>, Dutch from the <waran>Waran Jiten</waran> project at KU Leuven, Slovenian from JASLOV, provided by Kristina Hmeljak and Tomaž Erjavec, and Swedish from JSVEDIC.",
        },
        sentences: {
            title: "Example sentences",
            tatoeba:
                "Sentences from <tatoeba>Tatoeba</tatoeba>, based on the Tanaka Corpus by Prof. Yasuhito Tanaka. Example sentences in the word search also come from the Tanaka Corpus. The authors of each sentence are named on its page on Tatoeba.",
            kevin: "Sentences provided directly by the author of <kevin>Kevin Goes to Japan</kevin>.",
            own: "Sentences added by the Jotoba team.",
        },
        audio: {
            title: "Audio",
            tofugu: "Audio from <tofugu>Tofugu</tofugu>'s kanji and vocabulary learning site <wanikani>WaniKani</wanikani> (<github>audio files on GitHub</github>).",
            kanjiAlive:
                "Audio from the <kanjialive>Kanji alive</kanjialive> project (<github>audio files on GitHub</github>).",
        },
        strokeOrder: {
            title: "Kanji stroke order",
            text: "Stroke order data comes from <kanjivg>KanjiVG</kanjivg>, © 2009–2026 Ulrich Apel. We convert it to SVG with a <fork>modified version</fork> of <original>kanjivg2svg</original> by Kim Ahlström, which uses the same license.",
        },
        jlpt: {
            title: "JLPT levels",
            text: "JLPT levels are based on the <link>resources by Jonathan Waller</link>.",
        },
        furigana: {
            title: "Furigana",
            text: "Furigana for words and names come from the <link>JmdictFurigana</link> project, under the same license as JMdict.",
            sentences: "Furigana for example sentences come from <link>Tatoeba</link>.",
        },
        /** UniDic, the source of the pitch accent of words */
        pitch: {
            title: "Pitch accent",
            text: "Pitch accent data come from <link>UniDic</link>, © The UniDic Consortium.",
        },
        /** Below the sources: what Jotoba does with them, and the Anki decks */
        anki: "Jotoba selects, combines and reformats this data. Anki decks exported from Jotoba name these sources and their licenses. If you share such a deck, keep these notes.",
    },
    closing: "Software and fonts used by Jotoba are listed under <link>Open source licenses</link>.",
} as const satisfies Dict;
