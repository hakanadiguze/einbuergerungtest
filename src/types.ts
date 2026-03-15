export type UILang='tr'|'de'|'en'
export type Bundesland='Baden-Württemberg'|'Bayern'|'Berlin'|'Brandenburg'|'Bremen'|'Hamburg'|'Hessen'|'Mecklenburg-Vorpommern'|'Niedersachsen'|'Nordrhein-Westfalen'|'Rheinland-Pfalz'|'Saarland'|'Sachsen'|'Sachsen-Anhalt'|'Schleswig-Holstein'|'Thüringen'
export type Question={id:string;category:'general'|'state';topic?:string;bundesland?:Bundesland;textDe:string;answersDe:[string,string,string,string];correctIndex:0|1|2|3;image?:string|null}
export type QuestionBank={version:string;meta?:Record<string,any>;general:Question[];states:Partial<Record<Bundesland,Question[]>>}
