# Architecture

AutoLux is a static single-page application using `HashRouter` for GitHub Pages refresh compatibility. The application is separated into domain types, structured data, state, pure services, reusable components, feature pages, and tests.

Browser local storage contains theme, favourites, comparison selections, recently viewed IDs, and saved configurations under `autolux-v1`. No personal form data is persisted.

The 3D scene is lazy at the page level through route navigation and renders original procedural vehicle geometry. The finance service remains UI-independent and produces a full amortisation schedule.
