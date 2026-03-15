import type { Bundesland,UILang } from './types'
export const LS_KEYS={uiLang:'ebt.uiLang.v2',state:'ebt.state.v1'}
export function getUiLang():UILang{const v=localStorage.getItem(LS_KEYS.uiLang);return v==='tr'||v==='de'||v==='en'?v:'de'}
export function setUiLang(v:UILang){localStorage.setItem(LS_KEYS.uiLang,v)}
export function getState(d:Bundesland):Bundesland{return (localStorage.getItem(LS_KEYS.state) as Bundesland)||d}
export function setState(v:Bundesland){localStorage.setItem(LS_KEYS.state,v)}
