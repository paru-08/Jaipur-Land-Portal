# Jaipur Land Portal

## Run in VS Code
1. File -> Open Folder... -> select this folder (jaipur-land-portal).
2. Install the recommended extension "Live Server" (VS Code will suggest it).
3. Right-click index.html -> "Open with Live Server" (or click "Go Live" at the bottom right).
4. Site opens at http://127.0.0.1:5500

Without Live Server you can also double-click index.html.

## Files
- index.html        page structure
- css/style.css     all styling and picture animations
- js/tool.js        officer tool: CRS reprojection, GNSS alignment, record linking, quality report
- js/portal.js      portal: login, plots marketplace, buy/sell flow, registration, plot pictures
- images/photos.json  list your real photos here (see below)

## Real photos
Put your own photos in images/ (jpg/png/webp, under ~300 KB) and list them in images/photos.json:
{"P-001": ["P-001-front.jpg", "P-001-side.jpg"]}
Only use photos you took or have a licence for.

The included Commons images are licensed stock photos for visual reference, not photos of the listed Jaipur plots. Each listing and plot detail page displays this disclaimer. Owner-uploaded photos are shown first and are not independently verified.

The My plot & land tax page shows the signed-in demo owner's associated plot, ownership and tax details, history, and photos. Owners can upload up to three images there; uploads are saved only in that browser and are not synchronized to a server.

### Included stock photo credits
- `stock-vacant-india.jpg` — “Vacant plot of land” by Nithyashree Balasupramaniyan, CC0, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vacant_plot_of_land.jpg).
- `stock-vacant-newbridge.jpg` — “Vacant plot, Newbridge” by Richard Webb, CC BY-SA 2.0, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vacant_plot,_Newbridge_-_geograph.org.uk_-_4057092.jpg).
- `stock-vacant-purley-way.jpg` — “Vacant plot, Purley Way” by Christopher Hilton, CC BY-SA 2.0, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vacant_plot,_Purley_Way_-_geograph.org.uk_-_2497437.jpg).
- `stock-vacant-open-land.jpg` — “Vacant plot of land” by Richard Sutcliffe, CC BY-SA 2.0, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vacant_plot_of_land_-_geograph.org.uk_-_7026260.jpg).
- CC BY-SA 2.0 license: https://creativecommons.org/licenses/by-sa/2.0/

## Demo logins
- Owner demo accounts: open Login, then "All demo owner logins" to see each registered owner's plot, mobile, and OTP. Select a row to fill the login fields.
- Sub-Registrar: ARAVIND / naksha@123

## Service shortcuts
Each card under "Our services" and its matching header link open the same dedicated service page with a `#service/...` URL. Each service has its own page container and content, rather than reusing a shared page and only changing its heading. The login form is on its own `#login` page, opened from the Login navigation item; protected service pages provide a Login button and resume after authentication. Home remains a separate landing page, and the browser Back button returns to the previous page.

## Display settings
Use the Settings menu to switch between Light and Dark themes, select English (default) or Hindi, and adjust font size (90%, 100%, or 115%). Display preferences are saved in the browser. Hindi translations cover the main interface; unlisted text remains in English. Other Indian regional languages are not yet available.

## Deploy
Netlify: drag this whole folder to https://app.netlify.com/drop
GitHub Pages: upload the folder contents to a repo and enable Pages.

Note: login, payments and bookings are simulated and saved in the browser (localStorage). A real site needs a backend (e.g. Firebase) and secret keys must stay on the server.
