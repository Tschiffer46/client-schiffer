// Om oss-sidan. Lägg till, ta bort eller ändra personer i listan.
// `ort` och `detalj` får vara tomma ("").
//
// KONTROLLERA: Åse, Susanne och Elin kommer från den gamla iWeb-sidan från
// cirka 2012. Yrken och "studerar" kan vara inaktuella — rätta här.

export type Familjemedlem = {
  namn: string;
  roll: string;
  detalj: string;
  ort: string;
  lank?: string; // egen sida, t.ex. "/lasse"
};

export const familjen: Familjemedlem[] = [
  {
    namn: "Lasse",
    roll: "DJ, f.d. radioprogramledare",
    detalj: "Gift med Susanne. Webmaster för Havstornets hemsida sedan 2009.",
    ort: "Rydebäck",
    lank: "/lasse",
  },
  {
    namn: "Thomas",
    roll: "Bror till Lasse",
    detalj: "",
    ort: "",
  },
  {
    namn: "Åse",
    roll: "Mamma till Lasse & Thomas",
    detalj: "",
    ort: "Helsingborg",
  },
  {
    namn: "Susanne",
    roll: "Delägare, serviceinrättning",
    detalj: "Gift med Lasse",
    ort: "Rydebäck",
  },
  {
    namn: "Elin",
    roll: "Dotter till Lasse & Susanne",
    detalj: "",
    ort: "",
  },
];

// Sätt till "" för att dölja stycket.
// KONTROLLERA: den gamla sidan påstod att hundarna hette "Pima, Lasse och
// Thomas" — Lasse och Thomas är bröderna. Pima är labradoren i filmerna.
export const husdjur = "Labradoren Pima har egna filmer under Film.";
