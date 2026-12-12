# To-Eat List 2.0

A list of restaurants I want to try. I can mark each one as visited, rate it,
and leave a note. When I can't decide where to go, **What should I eat?** picks
a place I haven't tried yet.

**Who it is for:** anyone with a long Google Maps “Want to go” list who can't remember what is on it, also has requirements for the budget, and suffer from difficulty in making choices.


## User stories

I often struggle to choose from a long list of restaurants, yet I also want to try more delicious dishes from different cuisines and at different price points. So I updated my To-Eat list to help me pick a restaurant that fits my preference and needs on any given day.


## How to run it

Open two terminals in this folder:

```bash
npm install
npm run server       # terminal 1: the server, http://localhost:3001
npm run dev          # terminal 2: the app, http://localhost:5173
```

If the page says *"Could not reach the server"*, `npm run server` isn't
running.

## Why Redux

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

## Three things from the list

**Redux Toolkit, with two slices.** Many parts of the page use the same
restaurants: the list, the filters, the numbers at the top, and the "What
should I eat?" button. Instead of passing the data down from `App`, I put it
in a Redux store. `restaurantsSlice` holds the places, and `filtersSlice`
holds the cuisine, price, search and sort choices. Each component gets what it
needs with `useSelector` and makes changes with `useDispatch`.

**`createAsyncThunk` with `rejectWithValue`.** Every change is saved to
json-server, so every save is a thunk. While it is saving, the button says
"Saving…" or the row turns grey. When it works, the new data goes into the
store. When it fails, `rejectWithValue` shows a simple message I wrote, like
"Could not reach the server. Is `npm run server` running?", instead of a
confusing error.

**Selectors.** I don't store anything I can work out from the list. The
filtered list, the numbers at the top, and the places the picker can choose
from are all worked out with `createSelector`. The picker uses the same filter
as the list, so if I filter by price, the picker only picks from that price
too. Because these are worked out every time, they always match the list.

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

## What broke, and how I worked it out

1. **Editing a place erased its rating.** After I changed a price, the place lost
its rating and was no longer marked as visited. I opened `db.json` and saw
that only the fields from the edit form were left. That is because PUT
replaces the whole record. To fix it, the edit now sends the full record with
the changes added on top.

2. **A warning about old places.** My 152 places from the midterm have no price.
When I edited one, the price box got `undefined`, and React showed a warning
in the console. To fix it, the price box starts as an empty string instead.
An empty price means "not set yet", and the "No price yet" filter helps me
find these places.

3. **Labels cut off on a phone.** When I added the Price dropdown, the filter row
got too crowded on a small screen and the labels were cut off. I found this by
making the browser phone-sized in Chrome's dev tools. To fix it, I made the
labels shorter: "Cuisine" and "Price".

4. **Passing data around got messy.** To add the price and the picker, I had to
pass the list and filters through components that didn't use them. To fix it,
I moved the data into Redux first, before adding the new features.


## With another week

- TypeScript: a `Restaurant` type and typed hooks.
- ~~A "visited on" date, so I could sort by most recently visited.~~
- Import places straight from a Google Maps export instead of pasting names.
- ~~Count how many places I visited this month~~

## PowerPoint

https://docs.google.com/presentation/d/1Vi5eIKDWZHCrc3a1Hy9tRRn2VgWW5cWL/edit?usp=sharing&ouid=108555970548988884826&rtpof=true&sd=true
