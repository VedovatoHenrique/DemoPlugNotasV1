import { getApiKey, getApiBaseUrl } from './utils'
import type { ApiResponse } from './types'

function buildHeaders(contentType='application/json') {
  const headers: Record<string,string> = {}
  const key = getApiKey()
  if(key) headers['X-API-Key'] = key
  if(contentType) headers['Content-Type'] = contentType
  return headers
}

function makeUrl(path:string) {
  const base = getApiBaseUrl().replace(/\/$/,'')
  if(!path) return base
  if(path.startsWith('/')) return base + path
  return base + '/' + path
}

export async function apiGet(path:string): Promise<ApiResponse> {
  const url = makeUrl(path)
  const headers = buildHeaders()
  const res = await fetch(url, { method: 'GET', headers })
  const ct = res.headers.get('content-type') || ''
  if(ct.includes('application/json')) {
    const data = await res.json()
    return { status: res.status, data }
  } else {
    const blob = await res.blob()
    return { status: res.status, data: blob }
  }
}

export async function apiPost(path:string, body?: any): Promise<ApiResponse> {
  const url = makeUrl(path)
  const headers = buildHeaders()
  const res = await fetch(url, { method: 'POST', headers, body: body !== undefined ? JSON.stringify(body) : undefined })
  const ct = res.headers.get('content-type') || ''
  if(ct.includes('application/json')) {
    const data = await res.json()
    return { status: res.status, data }
  } else {
    const text = await res.text()
    return { status: res.status, text }
  }
}
