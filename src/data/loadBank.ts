import type { QuestionBank } from '../types'
export async function loadQuestionBank():Promise<QuestionBank>{const r=await fetch('/question-bank.json',{cache:'no-store'}); if(!r.ok) throw new Error('Failed'); return (await r.json()) as QuestionBank}
