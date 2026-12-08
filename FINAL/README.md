# To-Eat List

A list of restaurants I want to try. I can mark each one as visited, rate it,
and leave a note. When I can't decide where to go, **What should I eat?** picks
a place I haven't tried yet.

**Who it is for:** anyone with a long Google Maps “Want to go” list who can't remember what is on it, also has requirements for the budget, and suffer from difficulty in making choices.


## User stories

I often have difficulty choosing from a long list of restaurants, but at the same time, I also want to taste more delicious dishes of different cuisines and at different prices. So I updated my To-eat list, which can help me pick restaurants that suit my preference and needs today.


## How to run it

Open two terminals in this folder:

```bash
npm install
npm run server       # terminal 1: the server, http://localhost:3001
npm run dev          # terminal 2: the app, http://localhost:5173
```

If the page says *"Could not reach the server"*, `npm run server` isn't
running.

## Why Redux (instead of props or Context)

Many parts of the page use the same restaurant list: the list, the filters,
the stats, and the picker. With props, `App` would have to hold all the data
and pass it down through several components that don't use it. So I used
**Redux Toolkit**:

- **`restaurantsSlice`** holds the restaurants, loading and error messages,
  and which row is saving. Every request to the server is a **thunk**
  (`createAsyncThunk`).
- **`filtersSlice`** holds the filter, search, and sort settings.
- **`selectors.js`** works out things that are not stored, like the filtered
  list, the stats, and the picker's choices.

Each component reads what it needs with `useSelector` and changes it with
`useDispatch`. `App` is only about 120 lines, and `TodoItem` takes just one
prop.

Some state stays in `useState` on purpose: whether a row's edit form is open,
what you are typing in a form, and which place the picker chose. Only one
component needs each of these, and they don't need to survive a refresh.

## Developer checklist 

1. Add a price select to `TodoCreate`.
2. Send `price` in the POST request in `api.js`.
3. Show the price as a tag in `TodoItem`.
4. Add the price select to `TodoEdit`.
5. Add a price filter.

## Revised checklist 

1. Move the data into Redux first (store, two slices, thunks, selectors), so
   the new field didn't have to be passed through `App`.
2. Make `prices.js` with the price levels, and one `PriceSelect` component
   used by both forms.
3. `api.js`: send `price: ''` by default in the POST request.
4. `TodoCreate` and `TodoEdit`: add the select. In the edit form, start it at
   `todo.price || ''`, because old places have no `price` and a controlled
   select can't be `undefined`.
5. Editing uses PUT, which replaces the whole record, so send the full record
   with the new price. Otherwise `done`, `rating`, and the map link get erased.
6. `TodoItem`: only show a price tag when there is a price.
7. `PriceFilter`, plus a **No price yet** option so old places can be found and
   filled in.
8. Show the price on the picker card too.
9. Fix: with three dropdowns in a row, the labels got cut off on a phone, so
   they became just "Cuisine" and "Price".

## What I forgot

1. **Old data.** The 152 places already saved have no price, so they need a
   default (`''`), no tag, and a "No price yet" filter.
2. **Empty is not cheap.** An empty price means "not set", not `$`.
3. **PUT replaces the whole record.** Editing must send every field, or
   `done` and `rating` get erased.
4. **Phone width.** One more dropdown cut off the filter labels.
5. **Redux first.** Passing the field down from `App` got too messy, so I
   moved the data into Redux.

## With another week

- TypeScript: a `Restaurant` type and typed hooks.
- A "visited on" date, so I could sort by most recently visited.
- Import places straight from a Google Maps export instead of pasting names.
