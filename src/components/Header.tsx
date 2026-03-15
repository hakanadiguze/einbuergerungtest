import { Link,NavLink } from 'react-router-dom'
import { UI_TEXT } from '../i18n/uiText'
import { getUiLang } from '../storage'
import LanguageSelector from './LanguageSelector'
const GermanFlagIcon=({size=18}:{size?:number})=>(<svg width={size} height={size} viewBox='0 0 64 64' aria-hidden='true' focusable='false' style={{borderRadius:4,border:'1px solid rgba(15,23,42,.12)'}}><rect width='64' height='64' fill='#000'/><rect y='21.333' width='64' height='21.333' fill='#DD0000'/><rect y='42.666' width='64' height='21.334' fill='#FFCE00'/></svg>)
export default function Header(){const t=UI_TEXT[getUiLang()]; return (<header className='header'><div className='container headerRow'><Link to='/' className='brand'><GermanFlagIcon /><span className='brandText'>Leben in Deutschland</span></Link><nav className='nav'><NavLink to='/' className={({isActive})=>isActive?'navItem active':'navItem'}>{t.navHome}</NavLink><NavLink to='/test' className={({isActive})=>isActive?'navItem active':'navItem'}>{t.navTest}</NavLink><NavLink to='/questions' className={({isActive})=>isActive?'navItem active':'navItem'}>{t.navAll}</NavLink></nav><LanguageSelector /></div></header>)}
