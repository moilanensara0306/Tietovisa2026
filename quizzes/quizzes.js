const quizzes = [

    {
        id: "miesten_mestarit",

        title: "Miesten Superpesiksen mestarit 1990-2025",

        category: "Pesäpallo",

        description: "Arvaa kaikki miesten Superpesiksen mestarit vuosilta 1990-2025",

        type: "year",

        data: MiestenMestarit,

        time: 480
    },

{
    id: "miesten_karkilyonnit",

    title: "Miesten Superpesiksen kärkilyöntitilaston TOP 10",

    category: "Pesäpallo",

    description: "Arvaa kärkilyöntitilaston TOP 10 pelaajat vuosilta 2000-2025",

    type: "grouped-list",

    data: MiestenKarkilyonti,

    time: 1500
},

{
    id: "etenijakuninkaat",
    title: "Miesten Superpesiksen etenijäkuninkaat",
    category: "Pesäpallo",
    description: "Arvaa etenijäkuningas vuosilta 2000-2025",
    type: "year",
    time: 480,
    data: MiestenEtenijakuninkaat
},

{
    id: "pesaysit-pelaajat",
    title: "Pesä Ysien pelaajat 2010-2021",
    category: "Pesäpallo",
    description: "Arvaa Pesä Ysien superpesiksen runkosarjassa pelanneet pelaajat kausittain vuosilta 2010-2021",
    type: "grouped-list",
    time: 1500,
    data: PesaysitPelaajat
},

{
    id: "miehet-2026",
    title: "Miesten Superpesis 2026 pelaajat",
    category: "Pesäpallo",
    description: "Arvaa pelaajat joukkueittain, tilanne 3.8.2026",
    type: "grouped-list",
    time: 1800,
    data: MiestenSuperpesis2026
},


{
    id: "naiset-2026",
    title: "Naisten Superpesis 2026 pelaajat",
    category: "Pesäpallo",
    description: "Arvaa pelaajat joukkueittain, tilanne 3.8.2026",
    type: "grouped-list",
    time: 1800,
    data: NaistenSuperpesis2026
},

{
    id: "pesisseurat",
    title: "Pesäpalloseurat",
    category: "Pesäpallo",
    description: "Arvaa vuonna 2026 aktiiviset pesäpalloseurat. Joku voi puuttua.",
    type: "grouped-list",
    time: 1800,
    data: Pesisseurat
},

{
    id: "MiestenHistoria",
    title: "Miesten kaikkien aikojen tilastot",
    category: "Pesäpallo",
    description: "Miesten superpesiksen TOP 20 tilastot.",
    type: "grouped-list",
    time: 1800,
    data: MiestenHistoria
},

{
    id: "MiestenKapteenit",
    title: "Miesten superpesiksen hutunkeittäjät",
    category: "Pesäpallo",
    description: "Miesten superpesiksen hutunkeittäjät 2015-2026.",
    type: "grouped-list",
    time: 1800,
    data: MiestenKapteenit
},

{
    id: "IPV",
    title: "IPV miesten superpesiksen pelaajat",
    category: "Pesäpallo",
    description: "IPV:n miesten superpesiksen runkosarjassa pelanneet kausittain 2017-2026.",
    type: "grouped-list",
    time: 1800,
    data: IPV
},

{
    id: "Lukkarit",
    title: "Miesten superpesiksen lukkarit",
    category: "Pesäpallo",
    description: "Miesten superpesiksessä lukkarina runkosarjassa pelanneet kausittain 2015-2026. Järjestys määräytyy kärkilyöntien mukaan.",
    type: "grouped-list",
    time: 1800,
    data: Lukkarit
},

{
    id: "JymyPelaajat",
    title: "Sotkamon Jymyn pudotuspeleissä pelanneet",
    category: "Pesäpallo",
    description: "Sotkamon Jymyssä pudotuspeleissä vuonna 2010-2026 pelanneet.",
    type: "grouped-list",
    time: 1800,
    data: JymyPelaajat
},

{
    id: "EssiKärkilyönti",
    title: "Yli 10 kärkilyöntiä Essi Rytteriä vastaan saaneet",
    category: "Pesäpallo",
    description: "Superpesiksessä yli 10 kärkilyöntiä saaneet, Essi Rytterin lukkaroidessa. Tilastoihin tulee merkintä, kun Essillä on kärkilyöntiyritys.",
    type: "grouped-list",
    time: 1800,
    data: EssiKärkilyönti
}


];