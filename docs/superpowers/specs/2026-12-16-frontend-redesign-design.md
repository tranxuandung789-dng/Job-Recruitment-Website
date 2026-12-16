# D-JOBS Frontend Redesign Specification

**Date:** 2026-12-16  
**Project:** D-JOBS Recruitment Agency (`Job_Recruitment_Website`, ASP.NET MVC 5 / .NET Framework 4.8)  
**Selected Direction:** Neutral Monochrome + Single Restrained Accent (Hướng 1) with Adaptive Layout (Phương án A)

---

## 1. Intent & Why

The current D-JOBS frontend feels visually noisy, dated, and hard to scan for two structural reasons:

1. **Color overload:** Bright saturated orange (`#f7901e` / `#f7931e`), warm cream gradients (`#fff8ef`, `#fff6e8`, `#fffaf3`), warm borders (`#f1e4d3`, `#fed7aa`), orange-tinted icons on every form label, and 4–5 simultaneous saturated status/KPI colors compete for attention on every screen. Even primary and secondary buttons on job cards ("Ứng tuyển" and "Chi tiết việc làm") share the exact same solid orange fill, eliminating visual hierarchy.
2. **Rigid layout coupling:** `Views/Shared/_LayoutPageRecruitment.cshtml` forces a 190px orange promotional banner (`Content/Images/banner.jpg`) and a 270px job-filter sidebar onto **all 23 views** — including Login, Register, Profile, Job Details, Employer management tables, and Admin Dashboard — squeezing tables and forms while showing irrelevant job filters.

This redesign replaces the visual system and layout structure across the entire frontend to deliver a **clean, modern, highly legible, low-color ("ít màu mè")** user experience modeled on Swiss-minimal SaaS web apps, while preserving 100% of existing ASP.NET MVC backend functionality, routes, validation rules, and authorization flows.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- Establish a single, token-driven **neutral monochrome design system** (white/off-white surfaces, slate charcoal ink, hairline borders) with **one restrained accent** (dark charcoal primary CTA `#0F172A`, subtle slate-blue `#2563EB` strictly for links, active indicators, and focus rings).
- Introduce an **Adaptive Layout** inside `_LayoutPageRecruitment.cshtml` driven by `ViewBag.LayoutMode` (`"browse"`, `"workspace"`, `"auth"`) so each page uses space purposefully.
- Replace the 3,482-line `Content/StyleLayoutRecruitment.css` with a clean, modular, token-driven stylesheet (~900–1,200 lines) and remove inline orange styling across all 23 Razor views and `Scripts/recruitment.js`.
- Upgrade typography to `Inter` (full Vietnamese support, `tabular-nums` for numbers/salaries/dates) with disciplined heading/body weights (`400 / 500 / 600 / 700`).
- Provide proper responsive behavior across 375px, 768px, 1024px, and 1440px, including a real collapsible mobile navigation menu in the 64px header and collapsible filters on the job listing page.
- Meet WCAG 2.1 AA accessibility: >= 4.5:1 text contrast, visible keyboard focus rings, icon-button `aria-label`s, status indicators never relying on color alone, and `prefers-reduced-motion` support.

### Non-Goals
- Modifying database schema, EF6 models, controller business logic, URL routes, session keys, or form field `name` attributes.
- Adding Node/npm/Tailwind/bundler build steps (must remain zero-build CSS + vanilla JS + Bootstrap 5 CDN compatible with Visual Studio).
- Implementing a dark mode toggle (light minimalist theme only).
- Redesigning unused ASP.NET scaffold views (`Views/Home/Index.cshtml`, `About.cshtml`, `Contact.cshtml`, `Views/Shared/_Layout.cshtml`).

### Anti-Goals (Failure Conditions)
- Any remaining bright orange (`#f7901e`, `#f7931e`), cream gradients (`#fff8ef`, `#fff6e8`, `#fffaf3`), or orange glow shadows anywhere in active views, CSS, or modals.
- Equal visual weight on primary vs. secondary buttons (e.g., two solid buttons side by side on cards).
- Colorful rainbow KPI icon boxes or bright solid badges cluttering data tables.
- Icons placed inside every form `<label>` as decorative clutter.
- Displaying `banner.jpg` or showing the job-filter sidebar on Auth, Detail, Profile, Employer management, or Admin pages.
- Breaking any existing controller bindings, `@Html.AntiForgeryToken()`, client-side validation scripts, role checks, or `recruitment.js` modal confirmation triggers.

---

## 3. Technical Constraints & Compatibility Contract

- **Stack:** ASP.NET MVC 5 (.NET Framework 4.8), Razor `.cshtml`, Bootstrap 5.3.2 CDN, Bootstrap Icons 1.11.3 CDN, Google Fonts `Inter` (`display=swap`).
- **Classic `.csproj` constraint:** `Job_Recruitment_Website/Job_Recruitment_Website.csproj` explicitly enumerates `<Content Include="..." />`. **Do not add or rename `.css`, `.js`, or `.cshtml` files**; modify the existing tracked files in place (`Content/StyleLayoutRecruitment.css`, `Scripts/recruitment.js`, `Views/Shared/_LayoutPageRecruitment.cshtml`, and the 23 active `.cshtml` views + `Views/Shared/Error.cshtml`). Keep `Content/Images/logo.png` and `Content/Images/banner.jpg` on disk untouched.
- **Cache busting:** Bump the version query string in `_LayoutPageRecruitment.cshtml` for `StyleLayoutRecruitment.css` and `recruitment.js` (e.g., `?v=200`).
- **Preserve all functional hooks & DOM IDs:**
  - Forms & validation IDs: `#loginForm`, `#registerForm`, `#profileForm`, `#applyJobForm`, `#createJobForm`, `#editJobForm`, `#createCompanyForm`, `#editCompanyForm`, `#createCategoryForm`, `#editCategoryForm`, and all their input/error IDs (`#err-*`, `#FullNameError`, `#EmailError`, `#PhoneError`, `#cvFile`, `#cvDropZone`, `#cvUploadIcon`, `#cvFileName`, `#cvFileSub`, `#cvChooseBtnText`, `#cvClientError`, `#logoFile`, `#logo-preview-img`, `#logo-monogram-box`).
  - Interactive filter/search IDs: `#adminUserSearch`, `#adminRoleFilters`, `.admin-filter-btn`, `#adminUsersTable`, `#companySearchInput`, `#companyGridList`, `[data-aside-pager]`, `.aside-paged-item`.
  - Modal & action triggers in `recruitment.js`: `a[href*="Logout"]`, `.btn-close-job`, `.btn-delete-job[data-title]`, `.btn-delete-company[data-name]`, `form[action*="UpdateStatus"]`, `form[action*="ToggleUserStatus"]`, `button[data-letter]`, `.btn-apply`, `a[href*="Applications/Apply"]`.
  - **Role detection hardening:** Add `data-user-role="@currentRole"` on `<body>` in `_LayoutPageRecruitment.cshtml` so `recruitment.js` reads role reliably for the Employer/Admin apply guard rather than scraping `.auth-buttons span` text (keep a safe fallback if needed).
- **C#-generated error responses (compiled with MSBuild):** `Helpers/RoleAuthorizeAttribute.cs` (`ForbiddenResult` 403 HTML) and `Controllers/ApplicationsController.cs` (404 missing PDF HTML) contain inline HTML strings using `#f7901e` / `Segoe UI`. Update only those inline HTML style strings to match `#0F172A` / `Inter` and recompile the project with VS 2022 MSBuild so `bin/Job_Recruitment_Website.dll` stays completely in sync (zero business logic changes).

---

## 4. Approaches Considered

| Approach | Description | Trade-offs |
|---|---|---|
| **A. Tokenized Design System + Adaptive Layout (Selected)** | Keep single `_LayoutPageRecruitment.cshtml` with 3 `ViewBag.LayoutMode` modes (`browse`, `workspace`, `auth`). Rewrite `StyleLayoutRecruitment.css` around neutral monochrome tokens + single accent, clean all 23 views and `recruitment.js`. | Touches layout + all 23 views + CSS + JS, but fixes both visual noise and cramped layout while keeping 1 maintainable layout file. |
| **B. CSS-First Re-skin on Existing 2-Column Frame** | Keep persistent left sidebar across all pages; swap colors to neutral monochrome and strip inline orange styles. | Smaller diff and faster, but Login, Admin, and Employer management tables remain cramped next to irrelevant job filters. |
| **C. Split Dual Layouts (Public Portal + SaaS Admin Workspace)** | Separate `_LayoutPublic.cshtml` (top nav) and `_LayoutWorkspace.cshtml` (vertical sidebar dashboard for Recruiter/Admin). | Distinct SaaS dashboard look for management, but requires registering and maintaining 2 layout files and changes cross-role navigation habits. |

**Decision:** The user selected **Approach A** with **Hướng 1 (Neutral monochrome + single restrained accent)** because it delivers the cleanest UX across both public browsing and management tables without splitting the MVC layout architecture.

---

## 5. Design Specification

### 5.1 Visual Language & Design Tokens

Define `:root` tokens at the top of `Content/StyleLayoutRecruitment.css`:

- **Surfaces & Borders**
  - `--bg-canvas: #F8FAFC;` (page background)
  - `--bg-surface: #FFFFFF;` (cards, header, footer, modals, inputs)
  - `--bg-subtle: #F1F5F9;` (table headers, subtle pills, icon badges, inactive segments)
  - `--bg-hover: #F8FAFC;` (table row & list hover)
  - `--border-default: #E2E8F0;`
  - `--border-strong: #CBD5E1;`
  - `--border-subtle: #F1F5F9;`
- **Typography & Ink**
  - `--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;`
  - `--text-primary: #0F172A;`
  - `--text-secondary: #475569;`
  - `--text-muted: #64748B;`
  - `--text-faint: #94A3B8;`
  - Type scale: Page title `24px–26px` (`font-weight: 700`, `letter-spacing: -0.02em`); Section heading `17px–18px` (`600`); Card title `15.5px–16px` (`600`); Body `14px–15px` (`400`, `line-height: 1.6`); Meta/caption `12.5px–13px` (`500`).
  - Use `font-variant-numeric: tabular-nums` on KPI counts, salaries, dates, pagination numbers, and IDs.
- **Actions & Single Accent**
  - Primary CTA (Monochrome Charcoal): `--btn-primary-bg: #0F172A;`, `--btn-primary-hover: #1E293B;`, `--btn-primary-text: #FFFFFF;`
  - Single Subtle Accent (Slate Blue — reserved for links, active indicators, focus rings): `--accent: #2563EB;`, `--accent-hover: #1D4ED8;`, `--accent-soft: #EFF6FF;`, `--accent-border: #BFDBFE;`
  - Focus ring: `0 0 0 3px rgba(37, 99, 235, 0.16)` with border `--accent`.
- **Restrained Semantic Status Tokens (Dot + Low-Saturation Surface)**
  - Success (`Open`, `Accepted`, `Hoạt động`): text `#166534`, bg `#F0FDF4`, border `#DCFCE7`, dot `#16A34A`
  - Info (`Reviewed`, `Interview`): text `#1E40AF`, bg `#EFF6FF`, border `#DBEAFE`, dot `#2563EB`
  - Warning (`Pending`/`Applied`): text `#854D0E`, bg `#FEFCE8`, border `#FEF08A`, dot `#CA8A04`
  - Danger (`Rejected`, `Expired`, `Locked`, destructive confirm): text `#991B1B`, bg `#FEF2F2`, border `#FEE2E2`, dot `#DC2626`
  - Neutral (`Closed`, default tags): text `#475569`, bg `#F1F5F9`, border `#E2E8F0`, dot `#64748B`
- **Button Hierarchy (Strict 1 Primary CTA per Card/Screen)**
  - `.btn-dj-primary`: Solid `#0F172A`, white text, `height: 40px` (or `36px` sm), `border-radius: 8px`, `font-weight: 600`.
  - `.btn-dj-secondary`: White bg, `1px solid #E2E8F0`, `#334155` text; hover `#F8FAFC` bg + `#CBD5E1` border.
  - `.btn-dj-ghost`: Transparent bg, `#475569` text; hover `#F1F5F9` bg + `#0F172A` text.
  - `.btn-dj-danger`: Subtle outline (`#FFFFFF` bg, `#FECACA` border, `#B91C1C` text; hover `#FEF2F2` bg, `#DC2626` border) — solid `#DC2626` only inside explicit destructive confirmation buttons (e.g., modal confirm & Category Delete confirm).
- **Radii & Elevation**
  - Radii: `6px` (tags/compact controls), `8px` (buttons/inputs), `12px` (cards/tables/modals), `9999px` (status pills only).
  - Elevation: Border-first flat surfaces (`1px solid var(--border-default)`). Hover uses border darkening (`#CBD5E1`) + subtle `--shadow-sm: 0 2px 8px rgba(15, 23, 42, 0.05)`. No dramatic lift or colored glow.

### 5.2 Shared Layout (`Views/Shared/_LayoutPageRecruitment.cshtml`)

1. **Header (64px sticky white bar, `1px solid #E2E8F0` bottom border):**
   - **Brand mark:** Crisp inline geometric SVG icon (28×28 dark slate square/mark) + `D-JOBS` wordmark (`font-weight: 700`, `-0.03em`, `#0F172A`) linking to `Jobs/Index`. Replaces the oversized orange `logo.png` image in the navbar so brand chrome harmonizes with the neutral monochrome palette.
   - **Navigation items (role-aware, clear active state via `#0F172A` text + `#F1F5F9` subtle pill background; our call to preserve all rubric `returnUrl` navigation flows):**
     - Always visible: `Việc làm`, `Công ty`, `Ngành nghề`.
     - Guest: `Hồ sơ ứng viên` (redirects to `Account/Login?returnUrl=/Account/Profile`), `Đơn ứng tuyển` (redirects to `Account/Login?returnUrl=/Applications/MyApplications`) — preserves exact Guest `returnUrl` test flows.
     - Candidate: `Hồ sơ ứng viên` (`Account/Profile`), `Đơn ứng tuyển` (`Applications/MyApplications`, with subtle neutral `@myAppCount` badge when `> 0`).
     - Recruiter (`Employer`): `Quản lý tin đăng` (`Jobs/MyJobs`), `Công ty của tôi` (`Companies/MyCompany`) — `Hồ sơ cá nhân` stays 1 click away inside the top-right user menu dropdown.
     - Admin: `Quản trị` (`Admin/Index`) — `Hồ sơ cá nhân` stays 1 click away inside the top-right user menu dropdown.
   - **Right Auth Area:**
     - Guest: `Đăng nhập` (`.btn-dj-ghost`) + `Đăng ký` (`.btn-dj-primary`).
     - Authenticated: Bootstrap 5 user menu dropdown button showing a neutral 32px monogram circle (`#F1F5F9` bg, `#0F172A` text), user's `FullName`, and chevron; dropdown contains name + subtle role badge (`Candidate` / `Employer` / `Admin`), `Hồ sơ cá nhân` link, role shortcuts (`Đơn ứng tuyển` / `Quản lý tin đăng` & `Công ty của tôi` / `Quản trị`), divider, and `Đăng xuất` (`a[href*="Logout"]`, triggering confirmation modal).
   - **Mobile (<992px):** Standard Bootstrap 5 collapse navbar toggler (`aria-label="Mở menu điều hướng"`) expanding nav links and auth actions cleanly below the 64px bar.
2. **Adaptive Layout Modes (`string layoutMode = (ViewBag.LayoutMode as string) ?? "workspace";`):**
   - **`"browse"` (`Jobs/Index.cshtml` only):**
     - No `banner.jpg`.
     - Container `max-width: 1200px` with 2-column layout (`260px` sticky filter sidebar + fluid right column).
     - Sidebar contains only **Ngành nghề** and **Địa điểm** filter groups (retaining `data-aside-pager` 5 items/page with clean neutral square-rounded prev/next buttons). On `<992px`, the sidebar collapses behind a clean `"Bộ lọc"` toggle button (`[data-filter-toggle]`) showing active filter count.
   - **`"workspace"` (default for all other 20 views):**
     - Single clean full-width container (`max-width: 1140px`), no sidebar, no banner. Individual form/detail views apply `.page-narrow` (`max-width: 820px; margin: 0 auto;`) when appropriate for reading/form comfort.
   - **`"auth"` (`Account/Login.cshtml`, `Account/Register.cshtml`):**
     - Clean vertically centered wrapper (`min-height: calc(100vh - 64px - 72px)`) with minimal single-line copyright footer instead of the 4-column marketing footer.
3. **Footer (`browse` & `workspace` modes):**
   - Clean 4-column white footer (`1px solid #E2E8F0` top border), muted ink (`#64748B`), dark headings (`#0F172A`, `13px` uppercase tracking, no orange underline accent bars), neutral social icon buttons, neutral city job counts.

### 5.3 Page-by-Page Redesign Inventory (All 23 Active Views)

| Group | Views | LayoutMode | Key Redesign Decisions |
|---|---|---|---|
| **Job Browse** | `Jobs/Index.cshtml` | `browse` | Minimal header (`Việc làm đang tuyển` + count), unified search bar (search input + category select + `.btn-dj-primary` Tìm kiếm), active filter chips with "Xóa bộ lọc" reset when filters are active, 2-col crisp `.job-card` grid (36px logo/monogram, title, company & location, dark tabular salary, neutral category tag, deadline, 2-line excerpt, primary `Ứng tuyển` + secondary `Chi tiết` buttons), neutral square-rounded pagination without inline styles. |
| **Job Details** | `Jobs/Details.cshtml` | `workspace` | Breadcrumb (`Việc làm / Ngành nghề`), 2-column asymmetric split (8/4 on desktop): Left card with logo, `h1` title, company link, dot status pill, readable job description (`15px`, `1.7` line-height); Right sticky summary card with Salary, Location, Category, Posted Date, Deadline (+ days left), full-width primary CTA (`Ứng tuyển ngay` / `Đăng nhập để ứng tuyển`), and secondary `Xem trang công ty` link. |
| **Companies** | `COMPANies/Index.cshtml`, `Details.cshtml` | `workspace` | `Index`: Clean toolbar + `#companySearchInput`, 3-col responsive card grid (2-col tablet, 1-col mobile), neutral logo/monogram (no orange top strip), open-jobs neutral pill, subtle `Xem chi tiết →` footer. `Details`: Clean white company header card (no orange cover strip), breadcrumb, address/website metadata tiles, About block, and open jobs grid reusing `.job-card`. |
| **Categories** | `CATEGORies/Index.cshtml`, `Create`, `Edit`, `Details`, `Delete` | `workspace` | `Index` (Guest/Candidate): 3-col minimal category cards with monochrome icon in `#F1F5F9` square + open count + subtle hover arrow. `Index` (Admin): 3 monochrome KPI cards + clean full-width table + secondary/ghost/danger-outline row actions. `Create`/`Edit`/`Details`/`Delete`: Centered `.page-narrow` (`720px`) flat cards, clean labels without icon clutter, clear bordered danger callout on `Delete`. |
| **Auth** | `Account/Login.cshtml`, `Register.cshtml` | `auth` | Focused centered card (`420px` Login / `480px` Register), clean minimal heading, 44px inputs with visible labels, password show/hide toggle (`[data-toggle-password]`), full-width `.btn-dj-primary` submit, clean switch link. All validation scripts/IDs preserved. |
| **Profile** | `Account/Profile.cshtml` | `workspace` (`.page-narrow`) | Flat header with neutral dark monogram avatar (no orange gradient), name, subtle role & active pills. Clean 2-section form (Account Info + Candidate Profile/CV) without per-label icons, dashed neutral readonly styling for join date, bordered neutral CV preview row, clean bottom action bar. |
| **Applications (Candidate)** | `Applications/Apply.cshtml`, `MyApplications.cshtml` | `workspace` | `Apply` (`.page-narrow`): Compact job summary card header, clean dashed drag-and-drop PDF dropzone (`#cvDropZone`, slate-blue focus/drag, muted green on file ready, red on error), Cover Letter textarea, secondary Back + primary Submit. `MyApplications`: 4 monochrome KPI cards (no rainbow icons) + full-width clean table with dot-status pills (`Applied`, `Review`, `Interview`, `Accepted`, `Rejected`) and secondary `Xem CV` button. |
| **Recruiter Jobs** | `Jobs/MyJobs.cshtml`, `Create.cshtml`, `Edit.cshtml` | `workspace` | `MyJobs`: Header with `Đăng tin mới` primary button + 4 monochrome KPI cards + full-width clean table with neutral `Ứng viên [N]` pill and subtle action buttons (`Sửa`, `Chi tiết`, `Đóng`/`Mở lại`, `Xóa`). `Create`/`Edit` (`.page-narrow`): Flat card header, clean 2-column form grid without decorative label icons, all validation preserved. |
| **Recruiter Company** | `COMPANies/MyCompany.cshtml`, `Create.cshtml`, `Edit.cshtml` | `workspace` (`.page-narrow`) | `MyCompany`: Flat enterprise header, 3 monochrome KPI tiles, 2-col address/website metadata, About block, footer bar with primary `Chỉnh sửa`, secondary shortcuts, and separated danger-outline `Xóa công ty`. `Create`/`Edit`: Clean logo uploader frame + form grid preserving `#logo-preview-img` / `#logo-monogram-box`. |
| **Recruiter Candidates** | `Applications/Candidates.cshtml` | `workspace` | Breadcrumb to `Quản lý tin đăng`, Job title header, 4 monochrome funnel KPI cards, full-width candidate table with neutral monogram avatars, skills snippet, contact/date, secondary `Xem CV` + `Xem thư` (remove redundant inline `onclick="alert(...)"` so `recruitment.js` modal handles it cleanly), dot-status pill, and restrained workflow buttons (`Review`, `Interview`, `Accept`, danger-outline `Reject`, `Xem xét lại`). |
| **Admin Dashboard** | `Admin/Index.cshtml` | `workspace` | Header + `Quản lý Ngành nghề` button, 4 monochrome KPI cards, full-width user table card with clean segmented role tabs (`#adminRoleFilters`) + `#adminUserSearch`, neutral role pills, dot status pills (`Hoạt động` / `Đã khóa`), and restrained `Khóa` / `Mở khóa` buttons. |
| **Errors** | `Views/Shared/Error.cshtml`, `RoleAuthorizeAttribute.cs` (403 HTML), `ApplicationsController.cs` (404 CV HTML) | Standalone | Minimal centered white card on `#F8FAFC` canvas, `#0F172A` primary return button, `Inter` font stack. |

### 5.4 JavaScript Refinements (`Scripts/recruitment.js`)

- **Custom Modal (`#djobsCustomModal`):** Clean white surface, `12px` radius, subtle `#F1F5F9` icon circle (`#FEF2F2`/`#DC2626` for danger, `#EFF6FF`/`#2563EB` for info), `#0F172A` confirm button (`#DC2626` for danger), `#FFFFFF` bordered cancel button. Zero hardcoded `#f7901e`.
- **Sidebar Pager (`[data-aside-pager]`):** Style prev/next buttons via CSS classes (`.aside-pager-btn`) rather than inline orange styles.
- **Back-to-Top Button:** Subtle floating white circle (`40px`, `1px solid #E2E8F0`, `#0F172A` arrow, `aria-label="Lên đầu trang"`).
- **Remove distracting effects:** Remove `document.body.style.opacity = '0.85'` on nav/filter clicks and remove the `.aside-count` counter-up animation on page load.
- **Add clean progressive UX helpers:**
  - `[data-toggle-password]` toggle button handler for password inputs on Login/Register.
  - `[data-filter-toggle]` mobile collapse toggle for the job filter sidebar on `Jobs/Index`.
  - Role guard reads `document.body.getAttribute('data-user-role')` first (with fallback).
- **Preserve all confirmation & validation hooks:** Logout, Close Job, Delete Job, Delete Company, Reject Application, Lock/Unlock User, View Cover Letter, CV PDF / Logo image checks, and required-field validation.

### 5.5 Verification Plan *(Our call: compile & live-verify with local VS 2022 toolchain)*

Visual Studio 2022 MSBuild (`C:\Program Files\Microsoft Visual Studio\2022\Community\MSBuild\Current\Bin\MSBuild.exe`) and IIS Express (`C:\Program Files (x86)\IIS Express\iisexpress.exe`) are installed locally on this machine. Verification will proceed in three layers:
1. **Code & Contract Audit:** Automated search across all 23 views, CSS, JS, and C# error HTML strings confirming zero leftover orange/cream hex codes (`#f7901e`, `#f7931e`, `#fff0dd`, `#fff8ef`, `#f1e4d3`, `text-orange`), preserved form `name`/`id` and JS hooks, and unmodified `.csproj` asset inventory.
2. **Full Compilation + Razor View Compilation:** Build `Job_Recruitment_Website.csproj` using VS 2022 MSBuild with `/p:MvcBuildViews=true` so both C# changes (`RoleAuthorizeAttribute.cs`, `ApplicationsController.cs`) and all 23 edited `.cshtml` Razor views are compile-checked cleanly into `bin/`.
3. **Live Browser Visual Verification:** Launch the compiled app with IIS Express (falling back to a local static visual harness using the real `StyleLayoutRecruitment.css` + `recruitment.js` only if LocalDB or IIS Express cannot start in the runtime environment) and visually inspect key screens (`Jobs/Index`, `Jobs/Details`, `COMPANies/Index`, `Account/Login`, `Jobs/MyJobs`, `Admin/Index`) at desktop (`1440px`) and mobile (`375px`) viewports to confirm contrast, typography, hierarchy, alignment, modal styling, and zero horizontal overflow.

---

## 6. Left to the Builder

- Exact CSS class naming conventions and organization within `Content/StyleLayoutRecruitment.css` (and whether to keep thin aliases for Bootstrap helpers).
- Exact Bootstrap 5 grid/spacing utility combinations inside each view while adhering to the 4px/8px scale and layout widths above.
- Exact markup of the inline SVG D-JOBS brand mark (must be simple, geometric, monochrome/dark slate, 28×28px).
- Exact implementation of the mobile filter collapse transition and password show/hide button markup.
