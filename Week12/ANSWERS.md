# Favourites slice: answers

## 1. What is the action type string, and where do its two halves come from?

When the toggle fires, it dispatches `favourites/favouriteToggled`.
`favourites` is the slice name I passed to `createSlice`, and `favouriteToggled` is my reducer key.
Redux Toolkit combines them with a slash and makes the action creator automatically

## 2. Why a list of ids, rather than a `favourite: true` flag on each print?

The comment at the top of `prints.js` says the catalogue is not state. It is a plain module export and stays fixed while the app runs. If I wanted to attach a `favourite` flag to each print, I would need to copy the whole catalogue into the store first. Reducers can only change data that lives inside the store. The store would then own every detail of these prints, including titles, prices and colours. It would have to keep all of this in sync with the real catalogue just to track one true or false value per print. A list of ids keeps the store simple. It only holds the state that actually matters, which prints the user has favourited. It references the catalogue by ID instead of copying all the data over.

## 3. A print is removed from the catalogue, and somebody had favourited it. What happens?

I favourited Composition I (p1) and Blue Rhythm (p5), then deleted p5 from `prints.js`. The app kept running with no errors. Blue Rhythm left the grid, but the header still read **★ 2**, and the "★ only" view showed just one print. The id `'p5'` remained in `state.favourites.ids`, even though the catalogue no longer had it. The count selector adds up raw ids, so it counts this leftover entry. The grid renders from `PRINTS` and ignores p5. A real app would fix this inconsistency. It could filter out missing ids when loading favourites, or compute the count by matching ids against the catalogue instead of using the array length.

## Part 8: which optional part I tried

**Clear all favourites.** I added the `favouritesCleared` reducer to
`favouritesSlice.js` (it just sets `state.ids = []`). It is two lines,
because the shape is already a single array. I didn't add a button for it in
the UI.

I did not try **survive a reload**. 
The store is created fresh from each slice's `initialState` every time the
page loads, and nothing we have learned saves it anywhere. The missing piece
would have two halves. One would write `state.favourites.ids` somewhere that
outlives the page (like `localStorage`) every time it changes. The other
would read it back and hand it to the store as the starting state before the
first render.
