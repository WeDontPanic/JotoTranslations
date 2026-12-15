import type en from "../en/about";
import type { PartialDict } from "../types";

export default {
    title: "Rólunk",
    description:
        "Kik készítik a Jotobát, és honnan származnak a szótári adatok, a példamondatok, a hangfelvételek és a vonássorrendek.",
    heading: "A Jotobáról",
    intro: "A Jotoba ingyenes japán szótár szavakhoz, kandzsikhoz, példamondatokhoz és nevekhez. Olyan forrásokra épül, amelyeket sokan ingyen osztanak meg. Ez az oldal őket és a Jotoba mögött álló embereket mutatja be.",
    team: {
        title: "Kik készítik a Jotobát",
        roles: {
            backend: "Backend",
            frontend: "Frontend",
        },
    },
    jotoKun: "Joto-kunt, a tanukinkat egy jó barátunk rajzolta, aki igazi varázsló, ha dizájnról van szó.",
    sources: {
        title: "Adatforrások",
        intro: "Köszönjük mindenkinek, aki ezeket a forrásokat létrehozza és megosztja. Mindegyiket a saját licence szerint használjuk. A címkék azt mutatják, hogyan van jelölve egy forrás a találatok között.",
        license: "Licenc: <link>{{name}}</link>",
        dictionary: {
            title: "Szavak, kandzsik és nevek",
            text: "A szavak, kandzsik és nevek adatai a <jmdict>JMdict</jmdict>, a <kanjidic>KANJIDIC2</kanjidic>, a <kradfile>KRADFILE</kradfile> és a <jmnedict>JMnedict</jmnedict> fájlokból származnak. Ezek a fájlok az <edrdg>Electronic Dictionary Research and Development Group</edrdg> tulajdonában vannak.",
            translations:
                "A JMdict más nyelvű jelentéseket is tartalmaz, ezek szerzői joga az összeállítóikat illeti: a német Ulrich Apel <wadoku>WaDoku</wadoku> szótárából, az orosz a <warodai>Warodai</warodai> szótárból (Vitaly Zagrebelny átalakításában), a spanyol a <hispadic>HISPADIC</hispadic> szótárból és Francisco Barberan RUI szótárából, a francia Jean-Marc Desperrier <dicofj>Dictionnaire français-japonais</dicofj> szótárából és a JMdict nemzetköziesítési projektjéből, a magyar <varga>Varga István</varga> japán–magyar szótárából, a holland a Leuveni Katolikus Egyetem <waran>Waran Jiten</waran> projektjéből, a szlovén a Kristina Hmeljak és Tomaž Erjavec által rendelkezésre bocsátott JASLOV-ból, a svéd pedig a JSVEDIC-ből származik.",
        },
        sentences: {
            title: "Példamondatok",
            tatoeba:
                "Mondatok a <tatoeba>Tatoebáról</tatoeba>, Prof. Yasuhito Tanaka Tanaka-korpusza alapján. A szókeresés példamondatai szintén a Tanaka-korpuszból származnak. Az egyes mondatok szerzőit a mondat Tatoeba-oldala tünteti fel.",
            kevin: "Mondatok, amelyeket a <kevin>Kevin Goes to Japan</kevin> szerzője közvetlenül bocsátott a rendelkezésünkre.",
            own: "A Jotoba csapata által hozzáadott mondatok.",
        },
        audio: {
            title: "Hangfelvételek",
            tofugu: "Hangfelvételek a <tofugu>Tofugu</tofugu> kandzsi- és szókincstanuló oldaláról, a <wanikani>WaniKaniról</wanikani> (<github>hangfájlok a GitHubon</github>).",
            kanjiAlive:
                "Hangfelvételek a <kanjialive>Kanji alive</kanjialive> projektből (<github>hangfájlok a GitHubon</github>).",
        },
        strokeOrder: {
            title: "A kandzsik vonássorrendje",
            text: "A vonássorrend adatai a <kanjivg>KanjiVG</kanjivg>-ből származnak, © 2009–2026 Ulrich Apel. SVG-vé Kim Ahlström <original>kanjivg2svg</original> eszközének <fork>módosított változatával</fork> alakítjuk őket, amely ugyanazt a licencet használja.",
        },
        jlpt: {
            title: "JLPT-szintek",
            text: "A JLPT-szintek <link>Jonathan Waller forrásain</link> alapulnak.",
        },
        furigana: {
            title: "Furigana",
            text: "A szavak és nevek furiganája a <link>JmdictFurigana</link> projektből származik, a JMdicttel azonos licenc alatt.",
            sentences: "A példamondatok furiganája a <link>Tatoebáról</link> származik.",
        },
        pitch: {
            title: "Zenei hangsúly",
            text: "A zenei hangsúly adatai a <link>UniDic</link> szótárból származnak, © The UniDic Consortium.",
        },
        anki: "A Jotoba válogatja, kombinálja és átformázza ezeket az adatokat. A Jotobából exportált Anki-paklik feltüntetik ezeket a forrásokat és licenceiket. Ha megosztasz egy ilyen paklit, hagyd meg ezeket az adatokat.",
    },
    closing:
        "A Jotoba által használt szoftvereket és betűtípusokat a <link>Nyílt forráskódú licencek</link> oldalon találod.",
} satisfies PartialDict<typeof en>;
