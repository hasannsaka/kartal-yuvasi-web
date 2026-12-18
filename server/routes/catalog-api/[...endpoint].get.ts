import { createError, defineEventHandler, getQuery, getRouterParam, setResponseStatus } from 'h3'

export default defineEventHandler(async event => {
  const endpoint = getRouterParam(event, 'endpoint', { decode: true }) ?? ''
  if (!/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/i.test(endpoint)) {
    throw createError({ statusCode: 404, statusMessage: 'Catalog endpoint not found' })
  }

  const upstream = useRuntimeConfig(event).catalogUpstream.replace(/\/+$/, '')
  try {
    const response = await $fetch.raw(upstream + '/' + endpoint, {
      query: getQuery(event),
      ignoreResponseError: true,
      timeout: 5000,
    })
    setResponseStatus(event, response.status)
    return response._data
  } catch {
    setResponseStatus(event, 502)
    return { error: { code: 'CATALOG_UNAVAILABLE', message: 'Kataloğa şu anda ulaşılamıyor.' } }
  }
})
