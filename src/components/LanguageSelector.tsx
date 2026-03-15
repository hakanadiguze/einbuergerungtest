import { useEffect,useState } from 'react'
import type { UILang } from '../types'
import { getUiLang,setUiLang } from '../storage'
export default function LanguageSelector(){const [lang,setLang]=useState<UILang>('de'); useEffect(()=>setLang(getUiLang()),[]); return (<select className='select' value={lang} onChange={e=>{const v=e.target.value as UILang; setLang(v); setUiLang(v); window.location.reload()}}><option value='de'>DE</option><option value='tr'>TR</option><option value='en'>EN</option></select>)}
