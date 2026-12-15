import type en from "../en/about";
import type { PartialDict } from "../types";

export default {
    title: "À propos",
    description:
        "Qui fait Jotoba et d’où viennent ses données de dictionnaire, ses phrases d’exemple, son audio et ses ordres des traits.",
    heading: "À propos de Jotoba",
    intro: "Jotoba est un dictionnaire japonais gratuit pour les mots, les kanji, les phrases d’exemple et les noms. Il repose sur des ressources que de nombreuses personnes partagent gratuitement. Cette page les remercie, ainsi que les personnes derrière Jotoba.",
    team: {
        title: "Qui fait Jotoba",
        roles: {
            backend: "Backend",
            frontend: "Frontend",
        },
    },
    jotoKun: "Joto-kun, notre tanuki, a été dessiné par un bon ami à nous, un vrai magicien du design.",
    sources: {
        title: "Sources de données",
        intro: "Merci à toutes les personnes qui créent et partagent ces ressources. Chacune est utilisée selon sa propre licence. Les étiquettes indiquent comment une source est signalée dans les résultats de recherche.",
        license: "Licence : <link>{{name}}</link>",
        dictionary: {
            title: "Mots, kanji et noms",
            text: "Les données des mots, des kanji et des noms proviennent de <jmdict>JMdict</jmdict>, <kanjidic>KANJIDIC2</kanjidic>, <kradfile>KRADFILE</kradfile> et <jmnedict>JMnedict</jmnedict>. Ces fichiers sont la propriété de l’<edrdg>Electronic Dictionary Research and Development Group</edrdg>.",
            translations:
                "JMdict contient aussi des significations dans d’autres langues, dont les droits d’auteur appartiennent à ceux qui les ont compilées : l’allemand vient de <wadoku>WaDoku</wadoku> d’Ulrich Apel, le russe de <warodai>Warodai</warodai> (converti par Vitaly Zagrebelny), l’espagnol de <hispadic>HISPADIC</hispadic> et du dictionnaire RUI de Francisco Barberan, le français du <dicofj>Dictionnaire français-japonais</dicofj> de Jean-Marc Desperrier et du projet d’internationalisation de JMdict, le hongrois du dictionnaire japonais-hongrois d’<varga>István Varga</varga>, le néerlandais du projet <waran>Waran Jiten</waran> de la KU Leuven, le slovène de JASLOV, mis à disposition par Kristina Hmeljak et Tomaž Erjavec, et le suédois de JSVEDIC.",
        },
        sentences: {
            title: "Phrases d’exemple",
            tatoeba:
                "Phrases issues de <tatoeba>Tatoeba</tatoeba>, d’après le corpus Tanaka du professeur Yasuhito Tanaka. Les phrases d’exemple de la recherche de mots proviennent elles aussi du corpus Tanaka. Les auteurs de chaque phrase sont indiqués sur sa page Tatoeba.",
            kevin: "Phrases fournies directement par l’auteur de <kevin>Kevin Goes to Japan</kevin>.",
            own: "Phrases ajoutées par l’équipe de Jotoba.",
        },
        audio: {
            title: "Audio",
            tofugu: "Audio de <wanikani>WaniKani</wanikani>, le site d’apprentissage des kanji et du vocabulaire de <tofugu>Tofugu</tofugu> (<github>fichiers audio sur GitHub</github>).",
            kanjiAlive: "Audio du projet <kanjialive>Kanji alive</kanjialive> (<github>fichiers audio sur GitHub</github>).",
        },
        strokeOrder: {
            title: "Ordre des traits des kanji",
            text: "Les données d’ordre des traits proviennent de <kanjivg>KanjiVG</kanjivg>, © 2009–2026 Ulrich Apel. Nous les convertissons en SVG avec une <fork>version modifiée</fork> de <original>kanjivg2svg</original> de Kim Ahlström, sous la même licence.",
        },
        jlpt: {
            title: "Niveaux JLPT",
            text: "Les niveaux JLPT s’appuient sur les <link>ressources de Jonathan Waller</link>.",
        },
        furigana: {
            title: "Furigana",
            text: "Les furigana des mots et des noms proviennent du projet <link>JmdictFurigana</link>, sous la même licence que JMdict.",
            sentences: "Les furigana des phrases d’exemple proviennent de <link>Tatoeba</link>.",
        },
        pitch: {
            title: "Accent de hauteur",
            text: "Les données d’accent de hauteur proviennent d’<link>UniDic</link>, © The UniDic Consortium.",
        },
        anki: "Jotoba sélectionne, combine et remet en forme ces données. Les paquets Anki exportés depuis Jotoba indiquent ces sources et leurs licences. Si vous partagez un tel paquet, conservez ces mentions.",
    },
    closing: "Les logiciels et les polices utilisés par Jotoba sont listés dans <link>Licences open source</link>.",
} satisfies PartialDict<typeof en>;
