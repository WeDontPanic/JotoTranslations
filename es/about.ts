import type en from "../en/about";
import type { PartialDict } from "../types";

export default {
    title: "Acerca de",
    description:
        "Quién hace Jotoba y de dónde vienen sus datos de diccionario, oraciones de ejemplo, audios y órdenes de trazos.",
    heading: "Acerca de Jotoba",
    intro: "Jotoba es un diccionario de japonés gratuito para palabras, kanji, oraciones de ejemplo y nombres. Se basa en recursos que muchas personas comparten de forma gratuita. Esta página les da el crédito que merecen, a ellos y a las personas que hay detrás de Jotoba.",
    team: {
        title: "Quién hace Jotoba",
        roles: {
            backend: "Backend",
            frontend: "Frontend",
        },
    },
    jotoKun: "A Joto-kun, nuestro tanuki, lo dibujó una buena amiga nuestra que es una auténtica maga del diseño.",
    sources: {
        title: "Fuentes de datos",
        intro: "Gracias a todas las personas que crean y comparten estos recursos. Cada uno se usa bajo su propia licencia. Las etiquetas muestran cómo se marca una fuente en los resultados de búsqueda.",
        license: "Licencia: <link>{{name}}</link>",
        dictionary: {
            title: "Palabras, kanji y nombres",
            text: "Los datos de palabras, kanji y nombres proceden de <jmdict>JMdict</jmdict>, <kanjidic>KANJIDIC2</kanjidic>, <kradfile>KRADFILE</kradfile> y <jmnedict>JMnedict</jmnedict>. Estos archivos son propiedad del <edrdg>Electronic Dictionary Research and Development Group</edrdg>.",
            translations:
                "JMdict también contiene significados en otros idiomas, cuyos derechos de autor pertenecen a quienes los recopilaron: alemán de <wadoku>WaDoku</wadoku>, de Ulrich Apel; ruso de <warodai>Warodai</warodai> (convertido por Vitaly Zagrebelny); español de <hispadic>HISPADIC</hispadic> y del diccionario RUI de Francisco Barberan; francés del <dicofj>Dictionnaire français-japonais</dicofj>, de Jean-Marc Desperrier, y del proyecto de internacionalización de JMdict; húngaro del diccionario japonés-húngaro de <varga>István Varga</varga>; neerlandés del proyecto <waran>Waran Jiten</waran> de la KU Leuven; esloveno de JASLOV, facilitado por Kristina Hmeljak y Tomaž Erjavec; y sueco de JSVEDIC.",
        },
        sentences: {
            title: "Oraciones de ejemplo",
            tatoeba:
                "Oraciones de <tatoeba>Tatoeba</tatoeba>, basadas en el Corpus Tanaka del profesor Yasuhito Tanaka. Las oraciones de ejemplo de la búsqueda de palabras también proceden del Corpus Tanaka. Los autores de cada oración figuran en su página de Tatoeba.",
            kevin: "Oraciones cedidas directamente por el autor de <kevin>Kevin Goes to Japan</kevin>.",
            own: "Oraciones añadidas por el equipo de Jotoba.",
        },
        audio: {
            title: "Audio",
            tofugu: "Audio de <wanikani>WaniKani</wanikani>, el sitio de <tofugu>Tofugu</tofugu> para aprender kanji y vocabulario (<github>archivos de audio en GitHub</github>).",
            kanjiAlive:
                "Audio del proyecto <kanjialive>Kanji alive</kanjialive> (<github>archivos de audio en GitHub</github>).",
        },
        strokeOrder: {
            title: "Orden de trazos de los kanji",
            text: "Los datos del orden de trazos proceden de <kanjivg>KanjiVG</kanjivg>, © 2009–2026 Ulrich Apel. Los convertimos a SVG con una <fork>versión modificada</fork> de <original>kanjivg2svg</original> de Kim Ahlström, que usa la misma licencia.",
        },
        jlpt: {
            title: "Niveles del JLPT",
            text: "Los niveles del JLPT se basan en los <link>recursos de Jonathan Waller</link>.",
        },
        furigana: {
            title: "Furigana",
            text: "El furigana de palabras y nombres procede del proyecto <link>JmdictFurigana</link>, con la misma licencia que JMdict.",
            sentences: "El furigana de las oraciones de ejemplo procede de <link>Tatoeba</link>.",
        },
        pitch: {
            title: "Acento tonal",
            text: "Los datos del acento tonal proceden de <link>UniDic</link>, © The UniDic Consortium.",
        },
        anki: "Jotoba selecciona, combina y adapta estos datos. Los mazos de Anki exportados desde Jotoba indican estas fuentes y sus licencias. Si compartes un mazo así, conserva estas indicaciones.",
    },
    closing: "El software y las fuentes tipográficas que usa Jotoba aparecen en <link>Licencias de código abierto</link>.",
} satisfies PartialDict<typeof en>;
