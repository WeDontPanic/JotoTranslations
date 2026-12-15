import type en from "../en/about";
import type { PartialDict } from "../types";

export default {
    title: "Om oss",
    description: "Vilka som gör Jotoba och varifrån ordboksdata, exempelmeningar, ljud och streckordningar kommer.",
    heading: "Om Jotoba",
    intro: "Jotoba är en gratis japansk ordbok för ord, kanji, exempelmeningar och namn. Den bygger på resurser som många människor delar gratis. Den här sidan tackar dem och personerna bakom Jotoba.",
    team: {
        title: "Vilka som gör Jotoba",
        roles: {
            backend: "Backend",
            frontend: "Frontend",
        },
    },
    jotoKun: "Joto-kun, vår tanuki, ritades av en god vän till oss som är en riktig trollkarl när det gäller design.",
    sources: {
        title: "Datakällor",
        intro: "Tack till alla som skapar och delar de här resurserna. Var och en används under sin egen licens. Etiketterna visar hur en källa märks i sökresultaten.",
        license: "Licens: <link>{{name}}</link>",
        dictionary: {
            title: "Ord, kanji och namn",
            text: "Data om ord, kanji och namn kommer från <jmdict>JMdict</jmdict>, <kanjidic>KANJIDIC2</kanjidic>, <kradfile>KRADFILE</kradfile> och <jmnedict>JMnedict</jmnedict>. Filerna ägs av <edrdg>Electronic Dictionary Research and Development Group</edrdg>.",
            translations:
                "JMdict innehåller också betydelser på andra språk, och upphovsrätten till dem ligger hos dem som sammanställt dem: tyska från <wadoku>WaDoku</wadoku> av Ulrich Apel, ryska från <warodai>Warodai</warodai> (konverterat av Vitaly Zagrebelny), spanska från <hispadic>HISPADIC</hispadic> och RUI-ordboken av Francisco Barberan, franska från <dicofj>Dictionnaire français-japonais</dicofj> av Jean-Marc Desperrier och JMdicts internationaliseringsprojekt, ungerska från den japansk-ungerska ordboken av <varga>István Varga</varga>, nederländska från projektet <waran>Waran Jiten</waran> vid KU Leuven, slovenska från JASLOV, tillhandahållet av Kristina Hmeljak och Tomaž Erjavec, och svenska från JSVEDIC.",
        },
        sentences: {
            title: "Exempelmeningar",
            tatoeba:
                "Meningar från <tatoeba>Tatoeba</tatoeba>, baserade på Tanaka-korpusen av professor Yasuhito Tanaka. Exempelmeningarna i ordsökningen kommer också från Tanaka-korpusen. Vem som har skrivit en mening står på meningens sida på Tatoeba.",
            kevin: "Meningar som har tillhandahållits direkt av författaren till <kevin>Kevin Goes to Japan</kevin>.",
            own: "Meningar som Jotoba-teamet har lagt till.",
        },
        audio: {
            title: "Ljud",
            tofugu: "Ljud från <tofugu>Tofugus</tofugu> webbplats för kanji och ordförråd, <wanikani>WaniKani</wanikani> (<github>ljudfiler på GitHub</github>).",
            kanjiAlive: "Ljud från projektet <kanjialive>Kanji alive</kanjialive> (<github>ljudfiler på GitHub</github>).",
        },
        strokeOrder: {
            title: "Kanjins streckordning",
            text: "Streckordningsdata kommer från <kanjivg>KanjiVG</kanjivg>, © 2009–2026 Ulrich Apel. Vi konverterar dem till SVG med en <fork>modifierad version</fork> av <original>kanjivg2svg</original> av Kim Ahlström, som använder samma licens.",
        },
        jlpt: {
            title: "JLPT-nivåer",
            text: "JLPT-nivåerna bygger på <link>resurserna av Jonathan Waller</link>.",
        },
        furigana: {
            title: "Furigana",
            text: "Furigana för ord och namn kommer från projektet <link>JmdictFurigana</link>, under samma licens som JMdict.",
            sentences: "Furigana för exempelmeningar kommer från <link>Tatoeba</link>.",
        },
        pitch: {
            title: "Tonhöjdsaccent",
            text: "Data om tonhöjdsaccent kommer från <link>UniDic</link>, © The UniDic Consortium.",
        },
        anki: "Jotoba väljer ut, kombinerar och bearbetar dessa data. Anki-lekar som exporteras från Jotoba anger källorna och deras licenser. Om du delar en sådan lek, behåll de uppgifterna.",
    },
    closing: "Programvara och typsnitt som Jotoba använder listas under <link>Licenser för öppen källkod</link>.",
} satisfies PartialDict<typeof en>;
