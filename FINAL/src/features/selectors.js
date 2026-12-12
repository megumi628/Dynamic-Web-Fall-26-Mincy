import {createSelector} from '@reduxjs/toolkit'
import {buildCategoryColors} from '../categoryColors'
import {today} from '../visited'

// plain lookups
export const selectRestaurants = (state) => state.restaurants.items
export const selectIsLoading = (state) => state.restaurants.isLoading
export const selectLoadError = (state) => state.restaurants.loadError
export const selectActionError = (state) => state.restaurants.actionError
export const selectIsAdding = (state) => state.restaurants.isAdding
export const selectFilters = (state) => state.filters

// a selector with an argument: is THIS row saving?
export const selectIsRestaurantSaving = (state, id) =>
  Boolean(state.restaurants.savingIds[id])

export const selectCategories = createSelector(
  [selectRestaurants],
  (items) =>
    [...new Set(items.map((item) => item.category).filter(Boolean))].sort(
      (a, b) => a.localeCompare(b)
    )
)

export const selectActiveCategory = createSelector(
  [selectCategories, selectFilters],
  (categories, filters) =>
    categories.includes(filters.category) ? filters.category : 'all'
)

// one colour per cuisine, for the tag on each row
export const selectCategoryColors = createSelector(
  [selectRestaurants],
  buildCategoryColors
)

const selectMatchingFilters = createSelector(
  [selectRestaurants, selectFilters, selectActiveCategory],
  (items, filters, activeCategory) => {
    const query = filters.search.trim().toLowerCase()

    return items
      .filter(
        // rows without a category never match a specific cuisine
        (item) => activeCategory === 'all' || item.category === activeCategory
      )
      .filter((item) => {
        if (filters.price === 'all') {
          return true
        }
        // places from before the price field have none at all
        if (filters.price === 'none') {
          return !item.price
        }
        return item.price === filters.price
      })
      .filter((item) => item.title.toLowerCase().includes(query))
  }
)

// What the list actually shows: the above, plus visited / to-try, sorted.
export const selectVisibleRestaurants = createSelector(
  [selectMatchingFilters, selectFilters],
  (items, filters) =>
    items
      .filter((item) => {
        if (filters.status === 'active') {
          return !item.done
        }
        if (filters.status === 'done') {
          return item.done
        }
        return true
      })
      // filter() made a new array, so sorting it does not touch the store
      .sort((a, b) => {
        if (filters.sort === 'rating') {
          // old rows have no rating; treat that as 0. Ties go A to Z.
          return (
            (b.rating || 0) - (a.rating || 0) || a.title.localeCompare(b.title)
          )
        }
        if (filters.sort === 'recent') {
          return (
            (b.visitedAt || '').localeCompare(a.visitedAt || '') ||
            a.title.localeCompare(b.title)
          )
        }
        return a.title.localeCompare(b.title)
      })
)

export const selectPickCandidates = createSelector(
  [selectMatchingFilters],
  (items) => items.filter((item) => !item.done)
)

export const selectStats = createSelector([selectRestaurants], (items) => {
  const visited = items.filter((item) => item.done)
  const rated = visited.filter((item) => item.rating > 0)
  const average =
    rated.length === 0
      ? null
      : rated.reduce((sum, item) => sum + item.rating, 0) / rated.length

  const thisMonth = today().slice(0, 7)
  const visitedThisMonth = visited.filter((item) =>
    (item.visitedAt || '').startsWith(thisMonth)
  ).length

  return {
    total: items.length,
    visited: visited.length,
    left: items.length - visited.length,
    average,
    visitedThisMonth,
  }
})
