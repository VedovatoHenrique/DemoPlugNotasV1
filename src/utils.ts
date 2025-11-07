export const API_CONFIG_KEY = 'demo_plugnotas_config'
export const CHECKPOINT_KEY = 'demo_plugnotas_checkpoints'

export function setApiConfig(cfg:{ apiKey:string; baseUrl:string; timeout?:number }) {
  localStorage.setItem(API_CONFIG_KEY, JSON.stringify(cfg))
}
export function getApiConfig(){ 
  const raw = localStorage.getItem(API_CONFIG_KEY)
  if(!raw) return { apiKey:'', baseUrl:'https://api.plugnotas.com.br', timeout:30 }
  try{ return JSON.parse(raw) }catch{ return { apiKey:'', baseUrl:'https://api.plugnotas.com.br', timeout:30 } }
}
export function getApiKey(){ return getApiConfig().apiKey || '' }
export function getApiBaseUrl(){ return (getApiConfig().baseUrl || 'https://api.plugnotas.com.br').replace(/\/$/,'') }

export function validateIds(lines:string[]) {
  const valid:string[] = []; const invalid:string[] = []
  for(const raw of lines) {
    const s = raw.trim()
    if(!s) continue
    if(s.length !== 24) invalid.push(s) ; valid.push(s)
  }
  return { valid, invalid }
}

export function saveCheckpoint(tab:string, index:number) {
  const raw = localStorage.getItem(CHECKPOINT_KEY)
  const obj = raw ? JSON.parse(raw) : {}
  obj[tab] = { index, time: new Date().toISOString() }
  localStorage.setItem(CHECKPOINT_KEY, JSON.stringify(obj))
}
export function loadCheckpoint(tab:string) {
  const raw = localStorage.getItem(CHECKPOINT_KEY)
  if(!raw) return null
  try{ const obj = JSON.parse(raw); return obj[tab] ?? null }catch{return null}
}
export function clearCheckpoint(tab:string) {
  const raw = localStorage.getItem(CHECKPOINT_KEY)
  if(!raw) return
  try{ const obj = JSON.parse(raw); delete obj[tab]; localStorage.setItem(CHECKPOINT_KEY, JSON.stringify(obj)) }catch{}
}

export function downloadBlob(blob:Blob, filename:string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a'); a.href = url; a.download = filename
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url)
}

export function formatLog(msg:string) {
  const t = new Date().toLocaleString(); return `[${t}] ${msg}`
}
