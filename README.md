# Employee Portal (ReactJS Assignment)

This repository contains a sample **ReactJS** application built as part of an assignment. The app demonstrates authentication, data fetching from an API, navigation between multiple screens, and UI elements (charts, map, camera capture).

## Screens / Features

1. **Login Page**
   - Accepts username and password (`testuser` / `Test123`).
   - Includes "Forgot password?" link, and a non-functional "Register" button for demonstration.
   - Styled as a centered card with modern UI.

2. **List Page**
   - Fetches employee data from a REST API (`https://backend.jotish.in/backend_dev/gettabledata.php`).
   - Displays employees in a grid with initials avatars, search bar, pagination, and count.
   - Navbar contains logo, title and profile dropdown (Test User / logout).
   - Buttons to view chart or map, plus employee count indicator.

3. **Details Page**
   - Navigated to by clicking a card on the list.
   - Shows full details (salary with ₹, city, employee ID, join date) and initials avatar.
   - Includes embedded camera component to capture a photo.

4. **Photo Result Page**
   - Displays the captured image and metadata (employee name, date).
   - Allows retake or download of the photo.

5. **Chart Page**
   - Accessible via "View Chart" from list page.
   - Shows a bar chart (Recharts) of the first 10 employee salaries.
   - Includes highest/average/lowest stats.

6. **Map Page**
   - Accessible via "View Map" from list page.
   - Uses Leaflet to plot cities from employee data on a world map.
   - Popups display employee counts per city.

## Technical Details

- React 18 + Vite bundler  
- `react-router-dom` for navigation  
- `axios` for API calls  
- `recharts` for charts  
- `leaflet` & `react-leaflet` for maps  
- Camera functionality using native MediaDevices API  
- Styling with CSS and Inter font  

## API

The app posts the following JSON to the REST endpoint:

```json
{ "username": "test", "password": "123456" }

# clone the repo
git clone <your-repo-url>
cd employee-portal

# install dependencies
npm install

# start dev server
npm run dev

Then open http://localhost:5173

Notes -- 
UI elements like forgot password and register button are non-functional placeholders.
Credentials are hardcoded for demonstration.
Map coordinates are manually defined for a handful of cities.