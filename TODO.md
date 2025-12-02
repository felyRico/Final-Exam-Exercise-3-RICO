# TODO List for Multi-Page Data-Driven Application

## 1. Standardize Sidebars Across All Pages
- [x] Update `pages/dashboard.js` to use AntD Menu in Sider instead of custom div
- [x] Update `pages/employees/index.js` to use AntD Menu in Sider
- [x] Update `pages/employees/[id].js` to use AntD Menu in Sider
- [x] Ensure Menu theme reacts to context theme (dark/light)

## 2. Fix Dashboard Data Fetching
- [ ] Change `pages/dashboard.js` to use `getStaticProps` for departments (SSG)
- [ ] Keep `getServerSideProps` for total employees (SSR)
- [ ] Ensure random employee is fetched client-side (useEffect)

## 3. Adjust Employees List Page
- [ ] Enable pagination on AntD Table in `pages/employees/index.js` (remove InfiniteScroll or integrate)
- [ ] Ensure search and filter work with pagination
- [ ] Verify auto-filter based on selectedDepartment from context

## 4. Employee Detail Page Adjustments
- [x] In `pages/employees/[id].js`, make department selectable manually from categories (add Select in display or edit modal)
- [x] Ensure Skeleton loading state works properly

## 5. Global Context Enhancements
- [ ] Add usage for isLoggedIn and userName if needed (e.g., display in sidebar)
- [ ] Ensure theme toggle affects all components

## 6. Testing and Verification
- [ ] Run the app and test all pages
- [ ] Verify bonus features: Infinite scroll, CSV export, Print
- [ ] Check for any remaining inconsistencies
