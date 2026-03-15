export function shuffle<T>(arr:T[]):T[]{const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]} return a}
export function clamp(n:number,min:number,max:number){return Math.max(min,Math.min(max,n))}
export function formatTime(ms:number){const s=Math.max(0,Math.floor(ms/1000)); const m=Math.floor(s/60); const r=s%60; return `${String(m).padStart(2,'0')}:${String(r).padStart(2,'0')}`}
