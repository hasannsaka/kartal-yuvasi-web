import { catalogRouteAliases } from '~/src/data/catalogRouteAliases'
import { archivedProductCategories } from '~/src/data/products'
import { informationLink, serviceRouteRedirects } from '~/src/data/serviceNavigation'

export default defineNuxtRouteMiddleware((to) => {
  if (to.path === '/' && to.query['efl--edit'] === '1') return navigateTo(informationLink('cerez-tercihleri'))
  if (to.path === '/login') return navigateTo(to.query.action === 'register' ? '/kayit' : '/giris')
  if (to.name === 'product-detail') {
    const slug = typeof to.params.slug === 'string' ? to.params.slug : to.params.slug?.join('/')
    if (slug && Object.hasOwn(archivedProductCategories, slug)) {
      return navigateTo(archivedProductCategories[slug], { redirectCode: 301 })
    }
  }
  const category: string | undefined = catalogRouteAliases[to.path]
  if (category) return navigateTo(category, { redirectCode: 301 })
  const service = serviceRouteRedirects[to.path]
  if (service && to.path !== '/giris') return navigateTo(typeof service === 'function' ? service(to) : service)
})
