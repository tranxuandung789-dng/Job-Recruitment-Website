# D-JOBS Frontend Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the entire D-JOBS ASP.NET MVC 5 frontend into a Swiss-minimal, neutral-monochrome UI with a single restrained accent (`#2563EB`) and context-aware Adaptive Layout across all 23 active Razor views, shared layout, CSS, JS, and error responses.

**Architecture:** Keep the single shared Razor layout (`_LayoutPageRecruitment.cshtml`) enhanced with a `ViewBag.LayoutMode` switch (`"browse"`, `"workspace"` default, `"auth"`), replace the 3,482-line `StyleLayoutRecruitment.css` with a compact CSS custom-property design system (`Inter`, `#F8FAFC` canvas, `#FFFFFF` surfaces, `#E2E8F0` borders, `#0F172A` primary CTAs, `#2563EB` links/active/focus), refine `recruitment.js` modals and progressive helpers, and rewrite view markup in place across all 23 active `.cshtml` views while preserving 100% of controllers, routes, anti-forgery tokens, validation scripts, and `.csproj` asset registrations.

**Tech Stack:** ASP.NET MVC 5 (.NET Framework 4.8), Razor Views (`.cshtml`), Bootstrap 5.3.2 CDN, Bootstrap Icons 1.11.3 CDN, Google Fonts `Inter`, vanilla CSS3 Custom Properties, vanilla JS, VS 2022 MSBuild (`/p:MvcBuildViews=true`), IIS Express.

**Spec:** [docs/superpowers/specs/2026-12-16-frontend-redesign-design.md](../specs/2026-12-16-frontend-redesign-design.md)

## Global Constraints

- **In-place edits only (`.csproj` integrity):** Do NOT add, delete, or rename `.css`, `.js`, or `.cshtml` files inside `Job_Recruitment_Website/`; modify existing tracked files only. Leave `Content/Images/logo.png` and `Content/Images/banner.jpg` on disk untouched.
- **Zero legacy orange/cream palette leaks:** No `#f7901e`, `#f7931e`, `#e07b0b`, `#fff0dd`, `#fff8ef`, `#fff6e8`, `#fffaf3`, `#f1e4d3`, `#fed7aa`, `rgba(247, 144, 30`, or `.text-orange` in any active view, CSS, JS, or C# error HTML.
- **Exact Design Tokens:** `--bg-canvas: #F8FAFC`, `--bg-surface: #FFFFFF`, `--bg-subtle: #F1F5F9`, `--border-default: #E2E8F0`, `--border-strong: #CBD5E1`, `--text-primary: #0F172A`, `--text-secondary: #475569`, `--text-muted: #64748B`, `--btn-primary-bg: #0F172A`, `--btn-primary-hover: #1E293B`, `--accent: #2563EB`, `--accent-hover: #1D4ED8`, `--accent-soft: #EFF6FF`, `--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`.
- **Strict visual hierarchy & restraint:** Max 1 primary solid CTA (`.btn-dj-primary`) per card/screen; secondary actions use `.btn-dj-secondary` or `.btn-dj-ghost`; no decorative icons inside form `<label>` elements; no rainbow KPI icon boxes; status pills use a colored dot + low-saturation background (`>= 4.5:1` contrast) and never rely on color alone.
- **Backend & JS contract preservation:** Preserve all Razor `@model` directives, `Html.BeginForm` routes/parameters, `@Html.AntiForgeryToken()`, `name`/`id` attributes, client-side validation scripts/error IDs, and `recruitment.js` modal/action selectors.
- **Accessibility & Responsiveness:** WCAG 2.1 AA contrast (`>= 4.5:1`), visible focus rings (`0 0 0 3px rgba(37, 99, 235, 0.16)`), `aria-label` on icon-only controls, `prefers-reduced-motion` media query, `tabular-nums` on numbers/dates/salaries, no horizontal page overflow at `375px`, `768px`, `1024px`, `1440px`.
- **Build tool:** VS 2022 MSBuild at `C:\Program Files\Microsoft Visual Studio\2022\Community\MSBuild\Current\Bin\MSBuild.exe` with `/p:MvcBuildViews=true`.

## Review Focus

1. **Guest `returnUrl` preservation:** Guest clicking `Hồ sơ ứng viên`, `Đơn ứng tuyển` (desktop & mobile nav), or `Ứng tuyển` on any job card must route to `Account/Login?returnUrl=...` and preserve the hidden `returnUrl` input in `#loginForm`. *(Verified in Tasks 2, 3, 4, 9)*
2. **Recruiter/Admin apply guard after header redesign:** Clicking `.btn-apply` or `a[href*="Applications/Apply"]` while logged in as `Recruiter` or `Admin` must still be intercepted by `recruitment.js` via `document.body.dataset.userRole` and open the neutral `#djobsCustomModal` instead of navigating. *(Verified in Tasks 1, 2, 9)*
3. **Long text & wide tables on narrow viewports (375px–768px):** Long Vietnamese job titles, company URLs, and 5–6 column tables (`MyJobs`, `Candidates`, `Admin/Index`) must wrap/truncate cleanly (`min-width: 0`, `overflow-wrap: anywhere` on URLs, `.table-responsive`) with zero horizontal page scroll. *(Verified in Tasks 1, 5, 7, 8, 9)*
4. **Company logo fallback resilience:** Missing logos, `via.placeholder.com` URLs, `http://localhost...` paths, and `onerror` broken images must cleanly show the neutral `.dj-monogram` box without broken-image glyphs across `Jobs/Index`, `Jobs/Details`, and all `COMPANies/*` views. *(Verified in Tasks 3, 5, 9)*
5. **Active filters, empty/error states & custom modals:** Filtered `Jobs/Index` with 0 results shows removable filter chips + empty state; `Apply` PDF validation preserves `#cvDropZone` states; `CATEGORies/Delete` FK guard blocks deletion cleanly; `Candidates` `Xem thư` opens `#djobsCustomModal` without raw `alert()`. *(Verified in Tasks 1, 3, 6, 7, 8, 9)*

---

## File Structure Map

| File | Responsibility | Task |
|---|---|---|
| `Job_Recruitment_Website/Content/StyleLayoutRecruitment.css` | Complete token-driven design system stylesheet (~900–1,200 lines) | Task 1 |
| `Job_Recruitment_Website/Scripts/recruitment.js` | Neutral modal, pager styling, role guard, password toggle, mobile filter toggle, confirmation & upload validators | Task 1 |
| `Job_Recruitment_Website/Views/Shared/_LayoutPageRecruitment.cshtml` | 64px responsive header + SVG brand mark, user dropdown, 3-mode Adaptive Layout (`browse`/`workspace`/`auth`), clean footer | Task 2 |
| `Job_Recruitment_Website/Views/Shared/Error.cshtml` | Minimal neutral error page | Task 2 |
| `Job_Recruitment_Website/Helpers/RoleAuthorizeAttribute.cs` | Align inline 403 HTML colors/font to neutral palette (no logic edits) | Task 2 |
| `Job_Recruitment_Website/Controllers/ApplicationsController.cs` | Align inline 404 CV HTML colors/font to neutral palette (no logic edits) | Task 2 |
| `Job_Recruitment_Website/Views/Jobs/Index.cshtml` | Browse-mode job board: search bar, active filter chips, 2-col `.dj-job-card` grid, neutral pagination | Task 3 |
| `Job_Recruitment_Website/Views/Jobs/Details.cshtml` | Workspace-mode 8/4 asymmetric job detail page + sticky summary sidebar | Task 3 |
| `Job_Recruitment_Website/Views/Account/Login.cshtml` | Auth-mode centered login card + password toggle | Task 4 |
| `Job_Recruitment_Website/Views/Account/Register.cshtml` | Auth-mode centered register card + password toggles | Task 4 |
| `Job_Recruitment_Website/Views/Account/Profile.cshtml` | Workspace narrow-mode clean 2-section user & candidate profile form | Task 4 |
| `Job_Recruitment_Website/Views/COMPANies/Index.cshtml` | Workspace 3-col company directory + live search | Task 5 |
| `Job_Recruitment_Website/Views/COMPANies/Details.cshtml` | Workspace flat company profile header + open `.dj-job-card` grid | Task 5 |
| `Job_Recruitment_Website/Views/COMPANies/MyCompany.cshtml` | Workspace narrow-mode employer company overview + 3 monochrome KPIs | Task 5 |
| `Job_Recruitment_Website/Views/COMPANies/Create.cshtml` | Workspace narrow-mode company creation form + logo preview | Task 5 |
| `Job_Recruitment_Website/Views/COMPANies/Edit.cshtml` | Workspace narrow-mode company edit form + logo preview | Task 5 |
| `Job_Recruitment_Website/Views/CATEGORies/Index.cshtml` | Guest/Candidate 3-col minimal category cards; Admin 3 KPIs + full-width table | Task 6 |
| `Job_Recruitment_Website/Views/CATEGORies/Create.cshtml` | Admin narrow-mode create category form | Task 6 |
| `Job_Recruitment_Website/Views/CATEGORies/Edit.cshtml` | Admin narrow-mode edit category form | Task 6 |
| `Job_Recruitment_Website/Views/CATEGORies/Details.cshtml` | Admin narrow-mode category detail + linked jobs table | Task 6 |
| `Job_Recruitment_Website/Views/CATEGORies/Delete.cshtml` | Admin narrow-mode delete confirmation + FK protection callout | Task 6 |
| `Job_Recruitment_Website/Views/Applications/Apply.cshtml` | Candidate narrow-mode CV PDF dropzone & cover letter form | Task 7 |
| `Job_Recruitment_Website/Views/Applications/MyApplications.cshtml` | Candidate 4 monochrome KPIs + application tracking table | Task 7 |
| `Job_Recruitment_Website/Views/Admin/Index.cshtml` | Admin 4 monochrome KPIs + segmented role filters + user management table | Task 7 |
| `Job_Recruitment_Website/Views/Jobs/MyJobs.cshtml` | Employer 4 monochrome KPIs + full-width job management table | Task 8 |
| `Job_Recruitment_Website/Views/Jobs/Create.cshtml` | Employer narrow-mode create job form | Task 8 |
| `Job_Recruitment_Website/Views/Jobs/Edit.cshtml` | Employer narrow-mode edit job form | Task 8 |
| `Job_Recruitment_Website/Views/Applications/Candidates.cshtml` | Employer 4 funnel KPIs + candidate review workflow table | Task 8 |

---

### Task 1: Design System Stylesheet & Interactive Script Overhaul

**Files:**
- Modify: `Job_Recruitment_Website/Content/StyleLayoutRecruitment.css`
- Modify: `Job_Recruitment_Website/Scripts/recruitment.js`

**Interfaces:**
- Consumes: Bootstrap 5.3.2 utilities/components, Bootstrap Icons 1.11.3, Google Fonts `Inter`.
- Produces (CSS class API consumed by Tasks 2–8):
  - **Layout:** `.dj-header`, `.dj-brand`, `.dj-brand-mark`, `.dj-nav-link`, `.dj-nav-link.is-active`, `.dj-user-trigger`, `.dj-user-avatar`, `.dj-dropdown-menu`, `.dj-main`, `.dj-container`, `.dj-browse-shell`, `.dj-browse-grid`, `.dj-browse-content`, `.dj-sidebar`, `.dj-sidebar-card`, `.dj-filter-group`, `.dj-filter-title`, `.dj-filter-item`, `.dj-filter-item.is-active`, `.dj-filter-count`, `.dj-filter-toggle`, `.dj-workspace`, `.dj-page-narrow` (`max-width: 820px`), `.dj-page-sm` (`max-width: 720px`), `.dj-auth-shell`, `.dj-auth-card` (`max-width: 420px`), `.dj-auth-card-wide` (`max-width: 480px`), `.dj-footer`, `.dj-footer-minimal`.
  - **Typography & Headers:** `.dj-page-header`, `.dj-page-title`, `.dj-page-subtitle`, `.dj-section-title`, `.dj-breadcrumb`, `.dj-tabular`, `.dj-prose`, `.dj-url-wrap`.
  - **Buttons:** `.btn-dj`, `.btn-dj-primary`, `.btn-dj-secondary`, `.btn-dj-ghost`, `.btn-dj-danger`, `.btn-dj-danger-solid`, `.btn-dj-sm`, `.btn-dj-xs`, `.btn-dj-icon`.
  - **Surfaces & Cards:** `.dj-card`, `.dj-card-header`, `.dj-card-body`, `.dj-card-footer`, `.dj-job-grid`, `.dj-job-card`, `.dj-company-grid`, `.dj-company-card`, `.dj-category-grid`, `.dj-category-card`, `.dj-detail-grid` (8/4 split), `.dj-detail-sticky`, `.dj-meta-list`, `.dj-monogram`, `.dj-monogram-dark`, `.dj-logo-frame`.
  - **Metrics & Tables:** `.dj-kpi-grid` (4-col), `.dj-kpi-grid-3` (3-col), `.dj-kpi-card`, `.dj-kpi-label`, `.dj-kpi-value`, `.dj-table-card`, `.dj-table-toolbar`, `.dj-table`, `.dj-segmented`, `.dj-segment-btn`, `.dj-segment-btn.active`, `.dj-search-bar`, `.dj-search-input-wrap`.
  - **Status, Chips & Feedback:** `.dj-badge`, `.dj-badge-dot`, `.dj-badge-success`, `.dj-badge-info`, `.dj-badge-warning`, `.dj-badge-danger`, `.dj-badge-neutral`, `.dj-chip`, `.dj-chip-remove`, `.dj-alert`, `.dj-alert-success`, `.dj-alert-danger`, `.dj-alert-warning`, `.dj-empty`, `.dj-pagination`, `.dj-page-link`, `.dj-pager-bar`, `.dj-pager-btn`.
  - **Forms:** `.dj-label`, `.dj-input`, `.dj-readonly`, `.dj-password-wrap`, `.dj-password-toggle`, `.dj-dropzone`, `.dj-cv-bar`, `.dj-logo-editor`, `.dj-logo-preview`.
  - **JS Contracts (`recruitment.js`):** Reads `document.body.getAttribute('data-user-role')` (with `.auth-buttons span` fallback); handles `#djobsCustomModal`, `[data-aside-pager]` (`.aside-paged-item`, `.dj-pager-btn`), `[data-toggle-password]`, `[data-filter-toggle]` (toggling `#djFilterPanel`), `a[href*="Logout"]`, `.btn-close-job`, `.btn-delete-job[data-title]`, `.btn-delete-company[data-name]`, `form[action*="UpdateStatus"]`, `form[action*="ToggleUserStatus"]`, `button[data-letter]`, `.btn-apply` / `a[href*="Applications/Apply"]` role guard, `input[name="cvFile"]`, `input[name="logoFile"]`, required-field submit validation, auto-dismiss `.alert-dismissible, .dj-alert-auto`, and neutral back-to-top button.

- [ ] **Step 1: Rewrite `Job_Recruitment_Website/Content/StyleLayoutRecruitment.css` from scratch using the tokenized design system**

Implement all tokens from Global Constraints and all CSS classes listed in `Produces` above (~900–1,200 lines, organized into clear sections: Tokens & Reset, Typography, Buttons, Header & Footer, Adaptive Layout Shells, Filter Sidebar & Search/Chips, Job/Company/Category Cards, Detail Layouts, KPI & Data Tables, Badges/Alerts/Empty/Pagination, Forms/Uploads/Auth, Modal & Utilities, Responsive Breakpoints `992px`/`768px`/`576px`, and `@media (prefers-reduced-motion: reduce)`). Ensure `box-sizing: border-box`, `min-width: 0` on flex/grid children, `overflow-wrap: anywhere` on `.dj-url-wrap`, `16px` font size on mobile inputs (`@media (max-width: 768px)`), `44px` minimum interactive tap targets on mobile, and clean Bootstrap overrides (`.form-control:focus`, `.form-select:focus`, `.is-invalid`) using `--accent` (`#2563EB`).

- [ ] **Step 2: Rewrite `Job_Recruitment_Website/Scripts/recruitment.js` to match the neutral design system and add progressive UX helpers**

Preserve all existing modal confirmations and validation behaviors while:
1. Replacing hardcoded `#f7901e` / `#fff0dd` in `#djobsCustomModal` with clean neutral tokens (`#FFFFFF` card, `12px` radius, `#F1F5F9` / `#0F172A` default icon, `#FEF2F2` / `#DC2626` danger icon & confirm button, `#EFF6FF` / `#2563EB` info icon, `#0F172A` default confirm button, bordered `#FFFFFF` cancel button).
2. Styling `[data-aside-pager]` pagination controls via `.dj-pager-bar` and `.dj-pager-btn` classes (zero inline `#f7901e` styles) and adding `aria-label="Trang trước"` / `aria-label="Trang sau"`.
3. Replacing Back-to-Top button styling with `.dj-back-to-top` (`aria-label="Lên đầu trang"`).
4. **Removing** the `document.body.style.opacity = '0.85'` click flash on nav/filter links and **removing** the `.aside-count` counter-up animation loop.
5. Reading role from `document.body.getAttribute('data-user-role') || ''` first (falling back to `.auth-buttons span` text) for the `Recruiter`/`Employer`/`Admin` apply-button guard.
6. Adding `[data-toggle-password]` click listener toggling `type="password"` / `type="text"`, icon class `bi-eye` / `bi-eye-slash`, and `aria-pressed` / `aria-label`.
7. Adding `[data-filter-toggle]` click listener toggling `.is-open` on `#djFilterPanel` and syncing `aria-expanded`.
8. Updating alert auto-dismiss to only auto-dismiss non-error success confirmations (`.alert-success, .dj-alert-success`), keeping error alerts persistent until dismissed (`persistent-errors` UX rule).

- [ ] **Step 3: Audit CSS and JS for legacy color leaks, syntax balance, and required selectors**

Run:
```powershell
Select-String -Path "Job_Recruitment_Website\Content\StyleLayoutRecruitment.css", "Job_Recruitment_Website\Scripts\recruitment.js" -Pattern "#f7901e|#f7931e|#e07b0b|#fff0dd|#fff8ef|#fff6e8|#fffaf3|#f1e4d3|#fed7aa|rgba\(247|accent-lime|text-orange|opacity\s*=\s*'0\.85'"
```
Expected: 0 matches (empty output).

Also verify CSS brace balance and JS key hooks:
```powershell
$css = Get-Content "Job_Recruitment_Website\Content\StyleLayoutRecruitment.css" -Raw
$open = ([regex]::Matches($css, '\{')).Count; $close = ([regex]::Matches($css, '\}')).Count
"CSS braces: open=$open close=$close match=$($open -eq $close)"
Select-String -Path "Job_Recruitment_Website\Scripts\recruitment.js" -Pattern "data-user-role|data-toggle-password|data-filter-toggle|djobsCustomModal|btn-close-job|btn-delete-job|btn-delete-company|UpdateStatus|ToggleUserStatus|data-letter" | Select-Object LineNumber, Line
```
Expected: `match=True` and all 10 JS hook patterns present.

- [ ] **Step 4: Commit Task 1**

```powershell
git add Job_Recruitment_Website/Content/StyleLayoutRecruitment.css Job_Recruitment_Website/Scripts/recruitment.js
git commit -m "style: replace CSS and JS with neutral monochrome design system"
```

---

### Task 2: Adaptive Shared Layout & Standalone Error Surfaces

**Files:**
- Modify: `Job_Recruitment_Website/Views/Shared/_LayoutPageRecruitment.cshtml`
- Modify: `Job_Recruitment_Website/Views/Shared/Error.cshtml`
- Modify: `Job_Recruitment_Website/Helpers/RoleAuthorizeAttribute.cs:48-72`
- Modify: `Job_Recruitment_Website/Controllers/ApplicationsController.cs:179-192`

**Interfaces:**
- Consumes: CSS classes and JS hooks produced in Task 1.
- Produces:
  - `ViewBag.LayoutMode` contract in `_LayoutPageRecruitment.cshtml`: `"browse"` (2-col with collapsible left filter sidebar), `"workspace"` (default full-width 1-col), `"auth"` (centered auth shell + minimal footer).
  - `<body data-user-role="@currentRole" class="dj-mode-@layoutMode">` attribute consumed by `recruitment.js`.
  - Cache-busted stylesheet/script URLs (`?v=200`).

- [ ] **Step 1: Redesign `Job_Recruitment_Website/Views/Shared/_LayoutPageRecruitment.cshtml`**

Keep all existing server-side DB query logic (categories, locations, city counts, `myAppCount`, `selectedCat`, `selectedLoc`, `currentRole`, `isLoggedIn`, `isRecruiter`, `isAdmin`, `roleDisplay`, `currentController`, `currentAction`) intact, and add `string layoutMode = (ViewBag.LayoutMode as string) ?? "workspace";` and user initial monogram helper.
Update `<head>` to load Google Fonts `Inter` (`400;500;600;700&display=swap`), Bootstrap 5.3.2, Bootstrap Icons 1.11.3, and `~/Content/StyleLayoutRecruitment.css?v=200`.
Implement:
1. `<body data-user-role="@currentRole" class="dj-mode-@layoutMode">` + skip-to-content link (`<a href="#main-content" class="visually-hidden-focusable dj-skip-link">Chuyển đến nội dung chính</a>`).
2. **64px sticky `<header class="dj-header">` using Bootstrap 5 `navbar navbar-expand-lg`:**
   - Brand link (`Url.Action("Index", "Jobs")`): minimal 28×28 inline SVG dark slate mark + `D-JOBS` wordmark (replaces `logo.png` in navbar).
   - Mobile hamburger toggler (`data-bs-toggle="collapse" data-bs-target="#djMainNav" aria-label="Mở menu điều hướng"`).
   - Nav items:
     - `Việc làm` (`Jobs/Index`)
     - `Công ty` (`Companies/Index`)
     - `Ngành nghề` (`CATEGORies/Index`)
     - If Guest: `Hồ sơ ứng viên` (`Account/Login?returnUrl=/Account/Profile`) and `Đơn ứng tuyển` (`Account/Login?returnUrl=/Applications/MyApplications`).
     - If Candidate: `Hồ sơ ứng viên` (`Account/Profile`) and `Đơn ứng tuyển` (`Applications/MyApplications`, showing subtle `@myAppCount` neutral pill when `myAppCount > 0`).
     - If Recruiter: `Quản lý tin đăng` (`Jobs/MyJobs`) and `Công ty của tôi` (`Companies/MyCompany`).
     - If Admin: `Quản trị` (`Admin/Index`).
   - Auth area:
     - Guest: `Đăng nhập` (`.btn-dj .btn-dj-ghost .btn-dj-sm`) + `Đăng ký` (`.btn-dj .btn-dj-primary .btn-dj-sm`).
     - Logged in: Bootstrap dropdown button (`.dj-user-trigger`, `data-bs-toggle="dropdown"`) with neutral initial circle + `Session["FullName"]` + role meta; menu items: header with name & `@roleDisplay`, `Hồ sơ cá nhân` (`Account/Profile`), role shortcut (`Đơn ứng tuyển` / `Quản lý tin đăng` & `Công ty của tôi` / `Quản trị hệ thống`), `<hr class="dropdown-divider">`, `Đăng xuất` (`a[href*="Logout"]` preserving modal confirm).
3. **Adaptive `<main id="main-content" class="dj-main flex-grow-1">`:**
   - Remove `banner.jpg` completely and remove the `LỐI TẮT` sidebar section.
   - If `layoutMode == "browse"`: render `.dj-container .dj-browse-shell` with mobile filter toggle bar (`[data-filter-toggle]` showing active filter indicator) and `.dj-browse-grid`: `<aside id="djFilterPanel" class="dj-sidebar">` (Ngành nghề & Địa điểm groups with `data-aside-pager` and `data-page-size="5"`) + `<div class="dj-browse-content">@RenderBody()</div>`.
   - Else if `layoutMode == "auth"`: render `<div class="dj-auth-shell">@RenderBody()</div>`.
   - Else (`"workspace"`): render `<div class="dj-container dj-workspace">@RenderBody()</div>`.
4. **Footer:**
   - If `layoutMode == "auth"`: compact `.dj-footer-minimal` single-line copyright + `Về trang việc làm` link.
   - Else: clean 4-column `.dj-footer` (Brand + neutral social icons, Dành cho ứng viên, Khám phá việc làm with neutral `@countHCM`/`@countHN`/`@countDN` counts, Liên hệ with neutral icons — zero orange accents).
5. Scripts: Bootstrap 5.3.2 bundle + `~/Scripts/recruitment.js?v=200` + `@RenderSection("scripts", required: false)`.

- [ ] **Step 2: Update `Views/Shared/Error.cshtml`, `Helpers/RoleAuthorizeAttribute.cs` (403 HTML), and `Controllers/ApplicationsController.cs` (404 CV HTML)**

- `Views/Shared/Error.cshtml`: Clean standalone neutral card on `#F8FAFC` with `Inter` font, clear Vietnamese error title/description, and `#0F172A` "Quay về trang chủ" button (`/Jobs/Index`).
- `Helpers/RoleAuthorizeAttribute.cs` (`ForbiddenResult`): Update only inline CSS in the HTML string (`#F8FAFC` background, `#FFFFFF` card, `1px solid #E2E8F0`, `#0F172A` button instead of `#f7901e`, `Inter` font stack, clean SVG/Unicode badge without harsh `#f5c2c7` border). Preserve HTTP 403 status code, `TrySkipIisCustomErrors`, and `message` / `backUrl` parameters identically.
- `Controllers/ApplicationsController.cs` (lines 183–191): Update only inline CSS in the 404 CV HTML string (`Inter` font, `#F8FAFC` bg, `#0F172A` heading, `#475569` text, `12px` radius). Preserve status 404 and logic identically.

- [ ] **Step 3: Compile-verify C# + Razor views and audit modified files**

Run:
```powershell
& "C:\Program Files\Microsoft Visual Studio\2022\Community\MSBuild\Current\Bin\MSBuild.exe" "Job_Recruitment_Website\Job_Recruitment_Website.csproj" /t:Build /p:Configuration=Debug /p:MvcBuildViews=true /v:minimal
```
Expected: `Build succeeded.` with `0 Error(s)`.

Audit for legacy colors and required hooks:
```powershell
Select-String -Path "Job_Recruitment_Website\Views\Shared\_LayoutPageRecruitment.cshtml", "Job_Recruitment_Website\Views\Shared\Error.cshtml", "Job_Recruitment_Website\Helpers\RoleAuthorizeAttribute.cs", "Job_Recruitment_Website\Controllers\ApplicationsController.cs" -Pattern "#f7901e|#f7931e|text-orange|accent-lime|banner\.jpg"
```
Expected: 0 matches.

- [ ] **Step 4: Commit Task 2**

```powershell
git add Job_Recruitment_Website/Views/Shared/_LayoutPageRecruitment.cshtml Job_Recruitment_Website/Views/Shared/Error.cshtml Job_Recruitment_Website/Helpers/RoleAuthorizeAttribute.cs Job_Recruitment_Website/Controllers/ApplicationsController.cs
git commit -m "feat: implement adaptive 3-mode layout and align error responses"
```

---

### Task 3: Job Listing & Job Details Views

**Files:**
- Modify: `Job_Recruitment_Website/Views/Jobs/Index.cshtml`
- Modify: `Job_Recruitment_Website/Views/Jobs/Details.cshtml`

**Interfaces:**
- Consumes: `ViewBag.LayoutMode` from Task 2; `.dj-job-grid`, `.dj-job-card`, `.dj-search-bar`, `.dj-chip`, `.dj-pagination`, `.dj-detail-grid`, `.dj-detail-sticky`, `.dj-monogram`, `.dj-badge-*`, `.btn-dj-*` from Task 1.
- Produces: Reusable `.dj-job-card` markup pattern also followed in `COMPANies/Details.cshtml` (Task 5).

- [ ] **Step 1: Redesign `Job_Recruitment_Website/Views/Jobs/Index.cshtml`**

Set `ViewBag.LayoutMode = "browse";`. Preserve DB categories dropdown fetch, query parameter parsing (`search`, `categoryId`, `location`), and `ViewBag.CurrentPage`/`TotalPages`/`TotalItems`. Add small `@functions` helper `GetInitials(string name)` and safe `hasRealLogo` check (handling `http://localhost` normalization and `via.placeholder.com` exclusion) so company logos render crisp 36×36 frames or `.dj-monogram`.
Implement:
1. Clean `.dj-alert` feedback banners (`TempData["Error"]` / `TempData["Success"]`, using Bootstrap icons instead of raw `⚠`/`✔`).
2. Clean `.dj-page-header`: `<h1 class="dj-page-title">Việc làm đang tuyển</h1>` + tabular summary count (`Hiển thị X / Y việc làm`).
3. Unified `.dj-search-bar` `<form method="get" action="@Url.Action("Index", "Jobs")">` preserving hidden `location` input, `name="search"` input with leading search icon, `name="categoryId"` select (`onchange="this.form.submit()"`), and `.btn-dj .btn-dj-primary` `Tìm kiếm` submit button (zero inline styles).
4. **Active Filter Chips row** (rendered when `!string.IsNullOrEmpty(searchKeyword) || selectedCat != null || !string.IsNullOrEmpty(selectedLoc)`): each active filter shown as a `.dj-chip` with a removal `<a>` clearing that single parameter, plus a `"Xóa bộ lọc"` link back to `Url.Action("Index", "Jobs")`.
5. **2-column `.dj-job-grid` (`#job-list-results`):**
   - Empty state (`.dj-empty`) with clear message and `"Xem tất cả việc làm"` reset link.
   - Each `.dj-job-card`:
     - Top row: 36×36 logo/monogram + Job title (`<h3>` linking to `Jobs/Details`) + subtle dot status pill (`.dj-badge .dj-badge-success` `Đang mở`).
     - Company & location line (muted `#475569`).
     - Salary (`.dj-tabular`, semibold `#0F172A`) + Category neutral tag (`.dj-badge .dj-badge-neutral`) + Deadline (`Hạn nộp: dd/MM/yyyy`).
     - 2-line clamped description excerpt.
     - Action footer with clear hierarchy: Primary `.btn-dj .btn-dj-primary .btn-dj-sm .btn-apply` (`Ứng tuyển`, using `Login?returnUrl=...` when guest or `Applications/Apply` when logged in) + Secondary `.btn-dj .btn-dj-secondary .btn-dj-sm` (`Chi tiết`).
6. Neutral `.dj-pagination` (`<nav aria-label="Phân trang tin tuyển dụng">`) with square-rounded `.dj-page-link` buttons, `aria-label` on prev/next, zero inline styles.

- [ ] **Step 2: Redesign `Job_Recruitment_Website/Views/Jobs/Details.cshtml`**

Use default `workspace` layout mode. Preserve `isExpired`, `daysLeft`, `companyName`, `companyLogo`, `cleanDesc`, and role-based apply CTA logic (`Candidate` vs. Guest vs. `Recruiter`/`Admin`). Add safe logo normalization + `GetInitials` helper.
Implement:
1. Clean `.dj-breadcrumb` (`Việc làm` → `Ngành nghề` [filtered link if available] → `Chi tiết`).
2. Clean `.dj-alert` messages for `TempData["Error"]` / `TempData["Success"]`.
3. **2-column asymmetric `.dj-detail-grid` (main description left ~8 cols + sticky summary sidebar right ~4 cols, stacking on `<992px`):**
   - **Left main `.dj-card`:**
     - Header: 56×56 logo/monogram, `<h1 class="dj-page-title">@Model.Title</h1>`, company link (`Companies/Details`), dot status pill (`Đang mở ứng tuyển` / `Đã hết hạn nộp` / `Đã đóng`).
     - Body: `<h2 class="dj-section-title">Mô tả chi tiết công việc</h2>` + clean readable `.dj-prose` block (`@cleanDesc` with `white-space: pre-line`, `15px`, `line-height: 1.7`).
   - **Right sticky `.dj-card .dj-detail-sticky`:**
     - Heading: `Thông tin chung`.
     - Structured definition rows (`.dj-meta-list`): Mức lương (semibold `.dj-tabular`), Địa điểm làm việc, Ngành nghề, Ngày đăng tin (`.dj-tabular`), Hạn nộp hồ sơ (`.dj-tabular` + muted remaining-days text or danger text if expired).
     - Full-width primary CTA (`.btn-dj .btn-dj-primary .w-100 .btn-apply` for `Ứng tuyển ngay` / `Đăng nhập để ứng tuyển`, or disabled neutral button for expired/closed).
     - Secondary full-width links: `Xem trang công ty` (if `Model.COMPANy != null`) and `Quay lại danh sách việc làm`.

- [ ] **Step 3: Compile-verify with MSBuild and audit both views**

Run:
```powershell
& "C:\Program Files\Microsoft Visual Studio\2022\Community\MSBuild\Current\Bin\MSBuild.exe" "Job_Recruitment_Website\Job_Recruitment_Website.csproj" /t:Build /p:Configuration=Debug /p:MvcBuildViews=true /v:minimal
Select-String -Path "Job_Recruitment_Website\Views\Jobs\Index.cshtml", "Job_Recruitment_Website\Views\Jobs\Details.cshtml" -Pattern "#f79|text-orange|style="
```
Expected: `Build succeeded.` (`0 Error(s)`) and zero `#f79` / `text-orange` hits (only minimal structural/onerror inline attributes if any).

- [ ] **Step 4: Commit Task 3**

```powershell
git add Job_Recruitment_Website/Views/Jobs/Index.cshtml Job_Recruitment_Website/Views/Jobs/Details.cshtml
git commit -m "feat: redesign job listing and job details views"
```

---

### Task 4: Authentication & Account Profile Views

**Files:**
- Modify: `Job_Recruitment_Website/Views/Account/Login.cshtml`
- Modify: `Job_Recruitment_Website/Views/Account/Register.cshtml`
- Modify: `Job_Recruitment_Website/Views/Account/Profile.cshtml`

**Interfaces:**
- Consumes: `ViewBag.LayoutMode = "auth"` / `"workspace"` from Task 2; `.dj-auth-card`, `.dj-page-narrow`, `.dj-label`, `.dj-input`, `.dj-password-wrap`, `.dj-password-toggle`, `[data-toggle-password]` from Task 1.
- Preserves: `#loginForm`, `#registerForm`, `#profileForm`, all field `name`/`id`, `#err-*`, `#FullNameError`/`#EmailError`/`#PhoneError`, `returnUrl`, `@Html.AntiForgeryToken()`, and inline validation `<script>` sections.

- [ ] **Step 1: Redesign `Views/Account/Login.cshtml` and `Views/Account/Register.cshtml`**

Set `ViewBag.LayoutMode = "auth";` on both views.
- `Login.cshtml`: `.dj-auth-card` (`420px`) with clean title (`Đăng nhập`), subtitle (`Chào mừng bạn quay trở lại với D-JOBS`), `.dj-alert-danger` for `ViewBag.Error`, visible `<label class="dj-label" for="...">` without icons, 44px `.form-control .dj-input` with `autocomplete="email"` / `autocomplete="current-password"`, password field wrapped in `.dj-password-wrap` with `[data-toggle-password]` eye button (`aria-label="Hiện mật khẩu"`), full-width `.btn-dj .btn-dj-primary` submit, and clean footer link to `Register`. Keep `#loginForm`, `returnUrl`, `@Html.AntiForgeryToken()`, `#email`, `#password`, `#err-Email`, `#err-Password`, and validation script intact.
- `Register.cshtml`: `.dj-auth-card .dj-auth-card-wide` (`480px`) with clean title (`Tạo tài khoản`), visible labels, `FullName`, `Email`, `Phone`, `password` + `confirmPassword` (each with `[data-toggle-password]`), `role` select (`Candidate` / `Recruiter`), full-width `.btn-dj .btn-dj-primary` submit, and footer link to `Login`. Keep `#registerForm`, `@Html.AntiForgeryToken()`, `@Html.EditorFor` / `ValidationMessageFor`, `#err-*`, and validation script intact.

- [ ] **Step 2: Redesign `Views/Account/Profile.cshtml`**

Use `workspace` layout inside `.dj-page-narrow`. Preserve all Razor role/model/error/candidateProfile variables and `#profileForm` validation script.
Implement:
1. Clean `.dj-page-header` (`Hồ sơ ứng viên` / `Hồ sơ cá nhân`).
2. Clean `.dj-alert-success` / `.dj-alert-danger` for `ViewBag.Success` / `ViewBag.Error`.
3. Flat `.dj-card`:
   - `.dj-card-header` with neutral 56px dark monogram `.dj-monogram-dark` (`#0F172A` bg, white text — replaces orange gradient circle), full name, subtle neutral `@roleDisplay` badge, `Mã TK: #@Model.UserId`, and subtle green-dot `Đang hoạt động` badge.
   - `.dj-card-body` with clean sectioned form:
     - Section 1 (`Thông tin tài khoản`): 2-col grid (`FullName`, `Phone`, `Email`, readonly `CreatedAt` with `.dj-readonly`), clean typography `<label class="dj-label">` (no per-label icons).
     - Section 2 (`Hồ sơ năng lực & CV` — Candidate only): 2-col grid (`Education`, `Experience`, full-width `Skills`, full-width `cvFile` upload input + clean neutral bordered `.dj-cv-bar` showing saved CV date and `.btn-dj .btn-dj-secondary .btn-dj-sm` `Xem CV đã lưu` link).
   - `.dj-card-footer`: Primary `Lưu thay đổi` button left + subtle `.btn-dj-secondary` role shortcuts right.

- [ ] **Step 3: Compile-verify with MSBuild and audit all 3 account views**

Run:
```powershell
& "C:\Program Files\Microsoft Visual Studio\2022\Community\MSBuild\Current\Bin\MSBuild.exe" "Job_Recruitment_Website\Job_Recruitment_Website.csproj" /t:Build /p:Configuration=Debug /p:MvcBuildViews=true /v:minimal
Select-String -Path "Job_Recruitment_Website\Views\Account\*.cshtml" -Pattern "#f79|text-orange|btn-submit-job|profile-avatar-circle"
```
Expected: `Build succeeded.` (`0 Error(s)`) and 0 matches.

- [ ] **Step 4: Commit Task 4**

```powershell
git add Job_Recruitment_Website/Views/Account/Login.cshtml Job_Recruitment_Website/Views/Account/Register.cshtml Job_Recruitment_Website/Views/Account/Profile.cshtml
git commit -m "feat: redesign login, register, and account profile views"
```

---

### Task 5: Companies Directory, Details & Employer Company Management Views

**Files:**
- Modify: `Job_Recruitment_Website/Views/COMPANies/Index.cshtml`
- Modify: `Job_Recruitment_Website/Views/COMPANies/Details.cshtml`
- Modify: `Job_Recruitment_Website/Views/COMPANies/MyCompany.cshtml`
- Modify: `Job_Recruitment_Website/Views/COMPANies/Create.cshtml`
- Modify: `Job_Recruitment_Website/Views/COMPANies/Edit.cshtml`

**Interfaces:**
- Consumes: `.dj-company-grid`, `.dj-company-card`, `.dj-job-grid`, `.dj-job-card`, `.dj-kpi-grid-3`, `.dj-logo-editor`, `.dj-monogram`, `.dj-url-wrap`, `.btn-dj-*` from Task 1 & Task 3.
- Preserves: `#companySearchInput`, `#companyGridList`, `[data-search]`, `GetCompanyInitials` helper, `http://localhost` + `via.placeholder.com` logo normalization, `.btn-delete-company[data-name]`, `#createCompanyForm`, `#editCompanyForm`, `#logoFile`, `#logo-preview-img`, `#logo-monogram-box`, and all validation scripts.

- [ ] **Step 1: Redesign `Views/COMPANies/Index.cshtml` and `Views/COMPANies/Details.cshtml`**

- `Index.cshtml`: `workspace` layout. Clean `.dj-page-header` with live `#companySearchInput` search box on the right. 3-column `.dj-company-grid` (`#companyGridList`): flat white `.dj-company-card` (no orange top strip!) with 48×48 crisp logo or neutral `.dj-monogram`, open-jobs badge (`.dj-badge-info` if `> 0` else `.dj-badge-neutral`), company name, muted address, 2-line description, and clean bordered footer link `Xem chi tiết công ty →`. Preserve client-side search script (add empty-search-result message toggle if 0 cards match).
- `Details.cshtml`: `workspace` layout. Breadcrumb (`Công ty / @Model.CompanyName`). Flat white `.dj-card` company header (no orange cover strip!) with 64×64 logo/monogram, `<h1 class="dj-page-title">@Model.CompanyName</h1>`, neutral verified partner pill, `@openJobsList.Count vị trí đang mở` pill, clean 2-col metadata row (Address & Website with `.dj-url-wrap` accent link), and `Giới thiệu công ty` `.dj-prose`. Below: open jobs rendered in `.dj-job-grid` reusing the exact Task 3 `.dj-job-card` markup (including `.btn-apply` primary + `Chi tiết` secondary).

- [ ] **Step 2: Redesign `Views/COMPANies/MyCompany.cshtml`, `Create.cshtml`, and `Edit.cshtml`**

- `MyCompany.cshtml`: `workspace` + `.dj-page-narrow`. Clean header + `Xem trang công khai` `.btn-dj-secondary`. Clean alerts. Flat `.dj-card` with logo/monogram + company name, 3 monochrome KPI tiles (`.dj-kpi-grid-3`: `Tổng tin đã đăng`, `Tin đang mở tuyển`, `Hồ sơ ứng tuyển`), 2-col Address/Website metadata, About `.dj-prose`, and `.dj-card-footer` with primary `Chỉnh sửa thông tin`, secondary `Quản lý tin đăng` & `Đăng tin mới`, and right-aligned `.btn-dj-danger .btn-delete-company` (`data-name="@Model.CompanyName"`).
- `Create.cshtml` & `Edit.cshtml`: `workspace` + `.dj-page-narrow`. Flat `.dj-card` header + clean form body: `.dj-logo-editor` preserving `#logo-preview-img`, `#logo-monogram-box`, and `#logoFile` live preview, clean typography labels without decorative icons, 2-col `CompanyName` + `Website`, full-width `Address`, full-width `Description`, and footer buttons (`.btn-dj-primary` submit + `.btn-dj-secondary` back). Preserve all `@Html.AntiForgeryToken()`, hidden fields (`CompanyId`, `UserId`), `#err-*`, and validation scripts.

- [ ] **Step 3: Compile-verify with MSBuild and audit all 5 company views**

Run:
```powershell
& "C:\Program Files\Microsoft Visual Studio\2022\Community\MSBuild\Current\Bin\MSBuild.exe" "Job_Recruitment_Website\Job_Recruitment_Website.csproj" /t:Build /p:Configuration=Debug /p:MvcBuildViews=true /v:minimal
Select-String -Path "Job_Recruitment_Website\Views\COMPANies\*.cshtml" -Pattern "#f79|text-orange|comp-card-top-strip|comp-detail-cover|btn-submit-job"
```
Expected: `Build succeeded.` (`0 Error(s)`) and 0 matches.

- [ ] **Step 4: Commit Task 5**

```powershell
git add Job_Recruitment_Website/Views/COMPANies/Index.cshtml Job_Recruitment_Website/Views/COMPANies/Details.cshtml Job_Recruitment_Website/Views/COMPANies/MyCompany.cshtml Job_Recruitment_Website/Views/COMPANies/Create.cshtml Job_Recruitment_Website/Views/COMPANies/Edit.cshtml
git commit -m "feat: redesign company directory, details, and employer company views"
```

---

### Task 6: Categories Views (Public Directory & Admin CRUD)

**Files:**
- Modify: `Job_Recruitment_Website/Views/CATEGORies/Index.cshtml`
- Modify: `Job_Recruitment_Website/Views/CATEGORies/Create.cshtml`
- Modify: `Job_Recruitment_Website/Views/CATEGORies/Edit.cshtml`
- Modify: `Job_Recruitment_Website/Views/CATEGORies/Details.cshtml`
- Modify: `Job_Recruitment_Website/Views/CATEGORies/Delete.cshtml`

**Interfaces:**
- Consumes: `.dj-category-grid`, `.dj-category-card`, `.dj-kpi-grid-3`, `.dj-table-card`, `.dj-table`, `.dj-page-sm`, `.dj-alert-*`, `.btn-dj-*` from Task 1.
- Preserves: `isAdmin` (`Session["RoleId"] == 1`) dual-mode switch, `GetCategoryIcon` helper, `#createCategoryForm`, `#editCategoryForm`, `#CategoryName`, `#err-CategoryName`, FK `jobCount > 0` delete guard, and `@Html.AntiForgeryToken()`.

- [ ] **Step 1: Redesign `Views/CATEGORies/Index.cshtml`**

Use `workspace` layout. Clean `.dj-page-header` (`Danh mục ngành nghề`) + primary `Thêm ngành nghề mới` button when `isAdmin`.
- **Public / Candidate (`!isAdmin`):** 3-column `.dj-category-grid` of clickable minimal `.dj-category-card` anchors (`href="@Url.Action("Index", "Jobs", new { categoryId = item.CategoryId })"`), each showing a 40×40 monochrome `#F1F5F9` icon square (`#334155`), category name, muted tabular count (`@jobCount việc làm đang tuyển`), and subtle right arrow.
- **Admin (`isAdmin`):** 3 monochrome KPI cards (`.dj-kpi-grid-3`: `Tổng ngành nghề`, `Ngành đang có tin mở`, `Tin tuyển dụng đang mở`) + full-width `.dj-table-card` table (`Mã ngành`, `Tên ngành nghề`, `Số tin tuyển dụng`, `Thao tác`) with subtle outline/ghost actions (`Sửa`, `Chi tiết`, `Xóa` `.btn-dj-danger .btn-dj-xs`).

- [ ] **Step 2: Redesign `Views/CATEGORies/Create.cshtml`, `Edit.cshtml`, `Details.cshtml`, and `Delete.cshtml`**

All 4 use `workspace` + `.dj-page-sm` (`720px`) with clean `.dj-breadcrumb` (`Ngành nghề / ...`) and flat `.dj-card`:
- `Create.cshtml` & `Edit.cshtml`: Flat header (showing neutral `#@Model.CategoryId` badge on Edit), clean label `Tên ngành nghề *`, `.dj-input`, `#err-CategoryName`, primary submit + secondary back button, preserving validation scripts.
- `Details.cshtml`: Flat header, 3 monochrome KPI tiles (`.dj-kpi-grid-3`), clean linked jobs `.dj-table` (or neutral `.dj-empty`), footer with primary `Chỉnh sửa tên ngành` + secondary `Quay lại danh sách`.
- `Delete.cshtml`: Flat header with subtle danger accent icon, 3 monochrome summary tiles, clear bordered `.dj-alert-danger` FK protection box when `jobCount > 0` (with `Xem các tin đang liên kết` + `Quay lại`) OR bordered `.dj-alert-warning` confirmation + solid `.btn-dj-danger-solid` `Xác nhận xóa vĩnh viễn` + `.btn-dj-secondary` `Hủy bỏ` when `jobCount == 0`.

- [ ] **Step 3: Compile-verify with MSBuild and audit all 5 category views**

Run:
```powershell
& "C:\Program Files\Microsoft Visual Studio\2022\Community\MSBuild\Current\Bin\MSBuild.exe" "Job_Recruitment_Website\Job_Recruitment_Website.csproj" /t:Build /p:Configuration=Debug /p:MvcBuildViews=true /v:minimal
Select-String -Path "Job_Recruitment_Website\Views\CATEGORies\*.cshtml" -Pattern "#f79|text-orange|btn-submit-job|mycomp-stat"
```
Expected: `Build succeeded.` (`0 Error(s)`) and 0 matches.

- [ ] **Step 4: Commit Task 6**

```powershell
git add Job_Recruitment_Website/Views/CATEGORies/Index.cshtml Job_Recruitment_Website/Views/CATEGORies/Create.cshtml Job_Recruitment_Website/Views/CATEGORies/Edit.cshtml Job_Recruitment_Website/Views/CATEGORies/Details.cshtml Job_Recruitment_Website/Views/CATEGORies/Delete.cshtml
git commit -m "feat: redesign category directory and admin CRUD views"
```

---

### Task 7: Candidate Application Views & Admin Dashboard

**Files:**
- Modify: `Job_Recruitment_Website/Views/Applications/Apply.cshtml`
- Modify: `Job_Recruitment_Website/Views/Applications/MyApplications.cshtml`
- Modify: `Job_Recruitment_Website/Views/Admin/Index.cshtml`

**Interfaces:**
- Consumes: `.dj-page-narrow`, `.dj-dropzone`, `.dj-kpi-grid`, `.dj-table-card`, `.dj-table`, `.dj-segmented`, `.dj-badge-*`, `.btn-dj-*` from Task 1.
- Preserves: `#applyJobForm`, `#cvFile`, `#cvDropZone`, `#cvUploadIcon`, `#cvFileName`, `#cvFileSub`, `#cvChooseBtnText`, `#cvClientError`, `#coverLetter`, `#adminUserSearch`, `#adminRoleFilters`, `.admin-filter-btn[data-role]`, `#adminUsersTable`, `tr[data-role]`, `form[action*="ToggleUserStatus"]`, and `@Html.AntiForgeryToken()`.

- [ ] **Step 1: Redesign `Views/Applications/Apply.cshtml`**

Use `workspace` + `.dj-page-narrow` (`780px`). Clean `.dj-breadcrumb` (`Việc làm / Chi tiết / Ứng tuyển`). Flat `.dj-card`:
- Header: compact job summary (48×48 company logo/monogram, job title, company name, inline metadata pills for salary, location, deadline).
- Body: clean `.dj-alert-danger` when `!ViewData.ModelState.IsValid`; clean `.dj-dropzone` (`#cvDropZone`) preserving exact drag/drop & file-selected JS script; clean `Thư giới thiệu ngắn` textarea (`#coverLetter`); footer with `.btn-dj-secondary` `Quay lại việc làm` and `.btn-dj-primary` `Gửi hồ sơ ứng tuyển`.

- [ ] **Step 2: Redesign `Views/Applications/MyApplications.cshtml`**

Use `workspace` layout. Clean `.dj-page-header` (`Đơn ứng tuyển của tôi` + `Tìm thêm việc làm` `.btn-dj-primary` button). Clean alerts. 4 monochrome `.dj-kpi-card` tiles (`Tổng đơn đã nộp`, `Đang xem xét`, `Phỏng vấn`, `Đã nhận` — zero colorful icon squares). Full-width `.dj-table-card` with clean empty state or `.dj-table` (`Vị trí công việc`, `Công ty`, `Ngày nộp`, `Hồ sơ CV`, `Trạng thái`) using restrained dot-status `.dj-badge-*` pills (`Applied`, `Review`, `Interview`, `Accepted`, `Rejected`) and `.btn-dj-secondary .btn-dj-xs` `Xem CV`.

- [ ] **Step 3: Redesign `Views/Admin/Index.cshtml`**

Use `workspace` layout. Clean `.dj-page-header` (`Bảng điều khiển Quản trị` + `Quản lý ngành nghề` `.btn-dj-secondary` button). 4 monochrome `.dj-kpi-card` tiles (`Người dùng`, `Công ty`, `Tin tuyển dụng`, `Đơn ứng tuyển`). Full-width `.dj-table-card` with `.dj-table-toolbar` containing clean segmented role filter tabs (`#adminRoleFilters` with `.admin-filter-btn` buttons) and `#adminUserSearch` input. Clean `.dj-table` (`#adminUsersTable`) with tabular `#UserId`, neutral monogram avatar + user name/date, contact info, neutral role pill (subtle accent distinction for Admin/Employer/Candidate), dot status pill (`Hoạt động` / `Đã khóa`), and clean `Khóa` (`.btn-dj-danger .btn-dj-xs`) / `Mở khóa` (`.btn-dj-secondary .btn-dj-xs`) actions inside `ToggleUserStatus` forms. Preserve live filter script (add empty-filter row handling if all rows are hidden).

- [ ] **Step 4: Compile-verify with MSBuild and audit all 3 views**

Run:
```powershell
& "C:\Program Files\Microsoft Visual Studio\2022\Community\MSBuild\Current\Bin\MSBuild.exe" "Job_Recruitment_Website\Job_Recruitment_Website.csproj" /t:Build /p:Configuration=Debug /p:MvcBuildViews=true /v:minimal
Select-String -Path "Job_Recruitment_Website\Views\Applications\Apply.cshtml", "Job_Recruitment_Website\Views\Applications\MyApplications.cshtml", "Job_Recruitment_Website\Views\Admin\Index.cshtml" -Pattern "#f79|text-orange|kpi-users|stat-total|btn-apply-detail"
```
Expected: `Build succeeded.` (`0 Error(s)`) and 0 matches.

- [ ] **Step 5: Commit Task 7**

```powershell
git add Job_Recruitment_Website/Views/Applications/Apply.cshtml Job_Recruitment_Website/Views/Applications/MyApplications.cshtml Job_Recruitment_Website/Views/Admin/Index.cshtml
git commit -m "feat: redesign apply flow, candidate applications, and admin dashboard"
```

---

### Task 8: Recruiter Workspace Views (MyJobs, Job Create/Edit, Candidates Pipeline)

**Files:**
- Modify: `Job_Recruitment_Website/Views/Jobs/MyJobs.cshtml`
- Modify: `Job_Recruitment_Website/Views/Jobs/Create.cshtml`
- Modify: `Job_Recruitment_Website/Views/Jobs/Edit.cshtml`
- Modify: `Job_Recruitment_Website/Views/Applications/Candidates.cshtml`

**Interfaces:**
- Consumes: `.dj-kpi-grid`, `.dj-table-card`, `.dj-table`, `.dj-page-narrow`, `.dj-badge-*`, `.btn-dj-*` from Task 1.
- Preserves: `.btn-close-job`, `.btn-delete-job[data-title]`, `#createJobForm`, `#editJobForm`, `#Title`, `#CategoryId`, `#SalaryRange`, `#Location`, `#Deadline` (`data-posted`, `data-posted-display`), `#Description`, `#err-*`, `form[action*="UpdateStatus"]`, `input[name="newStatus"]`, `button[data-letter]`, `@Html.AntiForgeryToken()`, and all validation scripts.

- [ ] **Step 1: Redesign `Views/Jobs/MyJobs.cshtml`**

Use `workspace` layout. Clean `.dj-page-header` (`Quản lý tin tuyển dụng` + `Đăng tin mới` `.btn-dj-primary`). Clean alerts. 4 monochrome `.dj-kpi-card` tiles (`Tổng tin đã đăng`, `Đang mở tuyển`, `Đã đóng / Hết hạn`, `Tổng đơn ứng tuyển`). Full-width `.dj-table-card` with clean `.dj-empty` or `.dj-table` (`Thông tin công việc`, `Thời hạn`, `Trạng thái`, `Ứng viên`, `Thao tác`):
- Neutral `Ứng viên [N]` pill button linking to `Applications/Candidates`.
- Dot status pills (`Đang mở` / `Quá hạn` / `Đã đóng`).
- Subtle compact action group: `Sửa` (`.btn-dj-secondary .btn-dj-xs`), `Chi tiết` (`.btn-dj-ghost .btn-dj-xs`), `Đóng` (`.btn-dj-secondary .btn-dj-xs .btn-close-job`) or `Mở lại` (`.btn-dj-secondary .btn-dj-xs`), and `Xóa` (`.btn-dj-danger .btn-dj-xs .btn-delete-job`, preserving `data-title="@item.Title"` and `@Html.AntiForgeryToken()`).

- [ ] **Step 2: Redesign `Views/Jobs/Create.cshtml` and `Views/Jobs/Edit.cshtml`**

Both use `workspace` + `.dj-page-narrow` (`820px`) with clean `.dj-breadcrumb` (`Quản lý tin đăng / ...`) and flat `.dj-card`:
- Clean flat `.dj-card-header` (on Edit, include subtle `#@Model.JobId` meta + `Xem tin hiện tại` `.btn-dj-secondary .btn-dj-sm`).
- Clean 2-column form body without per-label icons (`Title`, `CategoryId`, `SalaryRange`, `Location`, `Deadline`, `Description`), preserving all `id`, `name`, `maxlength`, `min`, `data-posted*`, `#err-*`, and client validation scripts.
- Clean footer with `.btn-dj-primary` submit + `.btn-dj-secondary` `Quay lại danh sách`.

- [ ] **Step 3: Redesign `Views/Applications/Candidates.cshtml`**

Use `workspace` layout. Clean `.dj-breadcrumb` (`Quản lý tin đăng / Ứng viên`). `.dj-page-header` showing `Vị trí: @ViewBag.JobTitle` (link to `Jobs/Details`) and `Quay lại danh sách tin` `.btn-dj-secondary`. Clean alerts. 4 monochrome funnel `.dj-kpi-card` tiles (`Tổng hồ sơ nộp`, `Applied / Review`, `Interview`, `Accepted`). Full-width `.dj-table-card` with `.dj-empty` or `.dj-table` (`Ứng viên`, `Liên hệ & Ngày nộp`, `Hồ sơ / Thư`, `Trạng thái`, `Duyệt hồ sơ`):
- Neutral monogram avatar, name, muted skills line.
- `Xem CV` (`.btn-dj-secondary .btn-dj-xs`) and `Xem thư` (`.btn-dj-ghost .btn-dj-xs` with `data-letter="@item.CoverLetter"` — **remove** redundant inline `onclick="alert(...)"` so `recruitment.js` modal handles it cleanly).
- Restrained dot status badge + clean workflow transition buttons (`Review`, `Interview`, `Accept` using `.btn-dj-primary .btn-dj-xs` or `.btn-dj-secondary .btn-dj-xs`; `Reject` using `.btn-dj-danger .btn-dj-xs`; `Xem xét lại` using `.btn-dj-ghost .btn-dj-xs`), preserving all `UpdateStatus` forms, `newStatus` hidden inputs, and `@Html.AntiForgeryToken()`.

- [ ] **Step 4: Compile-verify with MSBuild and audit all 4 recruiter views**

Run:
```powershell
& "C:\Program Files\Microsoft Visual Studio\2022\Community\MSBuild\Current\Bin\MSBuild.exe" "Job_Recruitment_Website\Job_Recruitment_Website.csproj" /t:Build /p:Configuration=Debug /p:MvcBuildViews=true /v:minimal
Select-String -Path "Job_Recruitment_Website\Views\Jobs\MyJobs.cshtml", "Job_Recruitment_Website\Views\Jobs\Create.cshtml", "Job_Recruitment_Website\Views\Jobs\Edit.cshtml", "Job_Recruitment_Website\Views\Applications\Candidates.cshtml" -Pattern "#f79|text-orange|onclick=`"alert|btn-submit-job|myjobs-stat-icon"
```
Expected: `Build succeeded.` (`0 Error(s)`) and 0 matches.

- [ ] **Step 5: Commit Task 8**

```powershell
git add Job_Recruitment_Website/Views/Jobs/MyJobs.cshtml Job_Recruitment_Website/Views/Jobs/Create.cshtml Job_Recruitment_Website/Views/Jobs/Edit.cshtml Job_Recruitment_Website/Views/Applications/Candidates.cshtml
git commit -m "feat: redesign recruiter jobs management and candidate pipeline views"
```

---

### Task 9: Whole-Project Static Audit, Final Clean Build & Real-Browser Visual Verification

**Files:**
- Verify all modified files across `Job_Recruitment_Website/` (no untracked files added inside the repo).

**Interfaces:**
- Verifies all Tasks 1–8 end-to-end against Global Constraints and all 5 Review Focus items.

- [ ] **Step 1: Full-project legacy color, inline style, and `.csproj` integrity audit**

Run:
```powershell
Select-String -Path "Job_Recruitment_Website\Content\StyleLayoutRecruitment.css", "Job_Recruitment_Website\Scripts\recruitment.js", "Job_Recruitment_Website\Views\**\*.cshtml", "Job_Recruitment_Website\Helpers\RoleAuthorizeAttribute.cs", "Job_Recruitment_Website\Controllers\ApplicationsController.cs" -Pattern "#f7901e|#f7931e|#e07b0b|#fff0dd|#fff8ef|#fff6e8|#fffaf3|#f1e4d3|#fed7aa|rgba\(247|text-orange|accent-lime"
git diff --name-status
```
Expected: 0 legacy color matches; `git diff --name-status` shows only `M` (modified) entries inside `Job_Recruitment_Website/` (no unexpected `A`/`D`/`R` files breaking `Job_Recruitment_Website.csproj`).

- [ ] **Step 2: Clean Release/Debug MSBuild compile with full Razor view precompilation**

Run:
```powershell
& "C:\Program Files\Microsoft Visual Studio\2022\Community\MSBuild\Current\Bin\MSBuild.exe" "Job_Recruitment_Website\Job_Recruitment_Website.csproj" /t:Rebuild /p:Configuration=Debug /p:MvcBuildViews=true /v:minimal
```
Expected: `Build succeeded.` with `0 Error(s)`.

- [ ] **Step 3: Live browser visual & responsive verification (desktop 1440px + mobile 375px)**

Start the compiled site on IIS Express (`"C:\Program Files (x86)\IIS Express\iisexpress.exe" /path:"d:\DuAnLapTrinhWebN05\Job-Recruitment-Website\Job_Recruitment_Website" /port:55888`, using `BypassSandbox: true` only if localhost port binding / LocalDB requires it; if LocalDB cannot start in the runtime environment, serve a temporary static verification harness in the scratch directory importing the exact `StyleLayoutRecruitment.css` and `recruitment.js`) and delegate visual inspection to the `browser` subagent across:
1. `Jobs/Index` (`browse` mode): desktop 1440px + mobile 375px — check 64px header, zero orange banner, collapsible mobile filter toggle, active filter chips, 1 primary + 1 secondary button per job card, zero horizontal scroll, zero console errors.
2. `Jobs/Details` (`workspace` mode): desktop 1440px — check 8/4 asymmetric split, sticky summary box, typography & contrast.
3. `COMPANies/Index` (`workspace` mode): desktop 1440px — check 3-col grid, monogram fallback, live search.
4. `Account/Login` (`auth` mode): desktop 1440px + mobile 375px — check centered card, password show/hide toggle, hidden `returnUrl` preservation, minimal footer.
5. `Jobs/MyJobs` & `Admin/Index` (`workspace` mode): check full-width tables, monochrome KPIs, segmented role filter, neutral `#djobsCustomModal` confirmation dialog, and zero horizontal page overflow.

- [ ] **Step 4: Fix any visual or layout issues found during browser inspection, rebuild, and commit**

If Step 3 surfaces any alignment, contrast, overflow, or JS console issue, fix it in the owning file, re-run Step 2 (`MSBuild /p:MvcBuildViews=true`) and re-check in the browser, then commit with a clear message (`fix: polish frontend visual details from browser audit`).
