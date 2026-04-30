# devtinder

1- created a vite + react application
2- remove unnecessary code
3- install tailwind css
4- we use daisy ui for component design (compatible with tailwind)
5- add the navbar component to app.jsx
6- crated a navbar.jsx seperate component file 
7- install react router dom

body is the main container 
   navbar 
       route =/ => feed
       route =/login => login page
       route =/connections => connections
       route = /profile => Profile


When navigating in a React app, React Router uses the browser’s history API to push a new URL into the history stack without reloading the page. When the back button is pressed, the browser moves back in the history stack and triggers a popstate event, which React Router listens to and updates the UI accordingly.

A Single Page Application (SPA) is a web application that loads a single HTML page initially and then dynamically updates the UI using JavaScript without reloading the entire page.

🧠 How it works (core explanation)

In an SPA, navigation is handled on the client side. When the URL changes, frameworks like React use the browser’s History API (pushState, popstate) to update the URL without making a full request to the server. The router then renders the appropriate component, updating only the necessary part of the UI.
🧠 1. React Router Basics
📌 What it is
Library for client-side routing in React
📌 Core components
BrowserRouter → wraps app, enables routing
Routes → container for routes
Route → maps path → component
📌 Example
<BrowserRouter>
  <Routes>
    <Route path="/login" element={<Login />} />
  </Routes>
</BrowserRouter>
🎯 Key point

No page reload, only component changes

🧠 2. Nested Routing
📌 What it is
Routes inside other routes
📌 Why used
To create layouts (common UI like navbar/footer)
📌 Example
<Route path="/" element={<Body />}>
  <Route path="login" element={<Login />} />
</Route>
🧠 What happens
Body
 ├── Navbar
 ├── Outlet → Login
 └── Footer
🎯 Key point

Parent route = layout, child route = content

🧠 3. <Outlet />
📌 What it is
Placeholder where child routes render
📌 Example
const Body = () => (
  <>
    <Navbar />
    <Outlet />
    <Footer />
  </>
);
🎯 Key point

Without <Outlet />, child routes won’t render

🧠 4. Layout Pattern
📌 Concept
Wrap common UI in one component
📌 Structure
Navbar (fixed)
Outlet (dynamic)
Footer (fixed)
📌 Benefit
Avoid repeating UI
Clean structure
🎯 Interview line

We use layout components with Outlet to keep shared UI consistent across pages.

🧠 5. Relative vs Absolute Paths
📌 Absolute path
<Route path="/login" />
Starts from root
📌 Relative path
<Route path="login" />
Relative to parent route
📌 In nested routes
<Route path="/" element={<Body />}>
  <Route path="login" />
</Route>

👉 final URL = /login

🎯 Key point

Prefer relative paths inside nested routes

🧠 6. Component Rendering Mistake
❌ Wrong
<Route element={Body} />
✅ Correct
<Route element={<Body />} />
🧠 Why
Body = function
<Body /> = React element
🎯 Key point

Always pass JSX, not function reference

🧠 Quick Revision Summary
1. Router → handles navigation without reload
2. Nested routes → layout + child views
3. Outlet → renders child components
4. Layout → shared UI (navbar/footer)
5. Paths → relative vs absolute
6. JSX → always use <Component />
🚀 If interviewer pushes deeper

Be ready to connect:

Router ↔ SPA
Outlet ↔ Layout pattern
BrowserRouter ↔ History API
\
ek store bnaya tha sbse phle congigurestore
store ko provide kra tha to root using provider from react redux
create slice use kra tha
mene slice create kri this 
usme state name
initial value
reducers:{
  
}
export 