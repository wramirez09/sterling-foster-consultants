import { existsSync } from 'node:fs'
import { expect, test } from 'vitest'
import { pageDates } from './page-dates'
import { servicePages } from './service-pages'
import { services } from './services'

test('every service in the nav has a page, and vice versa', () => {
  expect(servicePages.map((page) => [page.slug, page.title]).sort()).toEqual(
    services.map((service) => [service.slug, service.title]).sort(),
  )
})

test('every service has a sitemap date and a distinct headline', () => {
  expect(services.filter((service) => !pageDates[`/${service.slug}`])).toEqual([])
  expect(new Set(servicePages.map((page) => page.heading)).size).toBe(servicePages.length)
})

test('every referenced image exists in public/', () => {
  const paths = JSON.stringify([services, servicePages]).match(/\/images\/[^"]+/g) ?? []
  expect(paths.length).toBeGreaterThan(20)
  expect(paths.filter((path) => !existsSync(`public${path}`))).toEqual([])
})
