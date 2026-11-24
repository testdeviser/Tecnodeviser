# Connect React careers to WordPress

For the job application form, upload the additional `careers-applications.php` plugin. It saves applicant details and private CVs in the existing WordPress database and adds **Job Openings -> Applications** for administrators. Follow [APPLICATIONS.md](APPLICATIONS.md) for installation, host requirements, testing, and deployment.

The Note box uses a fixed `<h3>Note:</h3>` heading on every job detail page. Only the paragraph/body comes from the ACF `note` field. Editors should enter the note body without its title. React removes a matching standalone heading at the start of existing Note content to prevent duplicates; this does not delete or change saved WordPress content. Keep any Note heading out of the Preferred Qualifications field too.

## Job tags (version 1.3.0)

Upload the updated `careers-api.php` to `/blog/wp-content/mu-plugins/careers-api.php`. It attaches the existing WordPress Tags taxonomy (`post_tag`) to Job Openings; tags are shared with normal WordPress posts. Reload Job Openings -> Edit a job. In the right sidebar, open Tags, enter comma-separated terms such as `SEO, Google Analytics, Digital Marketing`, click Add, and then Update. If hidden, enable Tags through Screen Options; also check that the ACF field group's Hide on screen settings do not hide Tags.

The single-job endpoint returns `tags` as an array of `{ id, name, slug }`. React displays those tags above the job title, replacing the previous Careers badge and using its outlined pill styling. They are not repeated below the description. No tags means the entire tags row is hidden. The badges are display labels; no tag archive or filtering is introduced. Deploy the updated frontend for live display. Existing frontend builds tolerate the new API property, and the updated frontend tolerates older API responses without tags during rollout.

## Enable the native WordPress Excerpt (version 1.2.1)

Upload the updated `careers-api.php` to `/blog/wp-content/mu-plugins/careers-api.php`, overwriting the existing plugin. Reload Job Openings -> Edit a job. The plugin adds `excerpt` support to `job_opening` after post type registration. In the classic editor, open Screen Options at the top right and check Excerpt if the box is hidden. If the existing ACF group's presentation settings hide Excerpt, uncheck Excerpt in that group's Hide on screen settings too. Enter a short summary in Excerpt, then click Update.

The API prefers the saved native excerpt for `shortDescription`; it falls back to the post body when the excerpt is empty. Card summaries are plain text, limited to 35 words. Careers cards display `shortDescription`. The job detail banner displays the full sanitized main-editor description from the API's `content` field, with paragraphs and formatting, rather than repeating the excerpt. This is a native WordPress field, not another ACF Content field. The four ACF detail sections stay separate below the banner.

## ACF Job Opening tabs (version 1.2.0)

Use the EXISTING ACF -> Field Groups -> Job Opening group shown in the screenshot. Keep Additional Fields, Location (`location`), Job Type (`job_type`), Experience (`experience`), and the group's existing location rules unchanged. The API plugin does not create a separate editor box or modify this live field group.

After Experience, add the following eight fields in exactly this order:

| Label | Type | Field Name |
| --- | --- | --- |
| Responsibilities | Tab | No data field name needed |
| Content | Wysiwyg Editor | `responsibilities` |
| Requirements | Tab | No data field name needed |
| Content | Wysiwyg Editor | `requirements` |
| Preferred Qualifications | Tab | No data field name needed |
| Content | Wysiwyg Editor | `preferred_qualifications` |
| Note | Tab | No data field name needed |
| Content | Wysiwyg Editor | `note` |

For each Tab, use Top placement to match Additional Fields. For each Wysiwyg field, select Visual & Text tabs and Full toolbar, disable media upload if it is not needed, and leave Required off. Click Save Changes on the field group. No field-group JSON import or change to the existing field group key is needed.

Upload the updated `careers-api.php` to the same live `/blog/wp-content/mu-plugins/` path, overwriting the existing file. Open Job Openings -> Edit a job, enter each section's body in its respective tab, and click Update. Visual mode supports lists, bold text, and links; Text mode accepts HTML. React supplies the section headings, so do not repeat them in the content fields.

The React detail page displays Responsibilities, Requirements, Preferred Qualifications (Optional), and Note exclusively from the corresponding ACF fields. Empty sections are hidden, including an empty Note. Those sections do not fall back to the main-editor body or hardcoded note. The main editor supplies the full description beneath the job title; the excerpt supplies the careers card summary. Copy existing section content into the new fields manually; it is not automatically migrated. The API retains its migration flag for compatibility, but this page does not use it.

The detail API response includes `sectionsEnabled` and `sections`, with API keys `responsibilities`, `requirements`, `preferredQualifications`, and `note`. ACF handles field editing and saves. The plugin checks permission before recording migration and sanitizes HTML before returning it. The API reads ACF's stored post metadata, so it does not depend on ACF REST exposure settings. No calendar/date field was added: the supplied screenshot shows job text.

Deploy the updated React frontend too. Verify that each field survives Update/reload, the API response contains its content, React displays matching headings, empty sections are hidden, and a job without section content shows no section headings or default note. Run `D:/xampp/php/php.exe backend/wordpress/tests/careers-fields.test.php` for isolated mapping/migration checks. These use WordPress stand-ins; live ACF editing and WordPress HTML sanitization still require verification in WordPress.

The plugin file is now `careers-api.php` and the API namespace is `careers/v1`. When updating an existing installation, replace the previous plugin file with this renamed file, then deploy the frontend using the new endpoint. Do not leave the previous PHP file in `mu-plugins`, as WordPress would continue loading it. Update any `VITE_CAREERS_API_URL` override to the new namespace too.

## Current setup: live WordPress, local or live React

No local WordPress installation or database copy is required. Upload the updated API file to LIVE `/blog/wp-content/mu-plugins/careers-api.php`, verify the public live API URL below, then restart local React with `npm.cmd run dev`. The development proxy points to `https://technodeviser.com` and preserves `/blog/wp-json/...`. After verifying active-job filtering and details locally, build React and deploy `dist` (including the generated `.htaccess`) through the existing deployment process. Preserve the live `/blog` installation. Installing this read-only API does not change existing job records.

The local WordPress instructions below are an optional alternative and require changing the Vite proxy target and path mapping; they do not describe the current proxy configuration.

## Fully local development with XAMPP

For this optional alternative, first change the `/blog/wp-json` proxy target to `http://localhost` and add `rewrite: (path) => path.replace(/^\/blog/, "/Tecnodeviser/wordpress")`.

1. Start Apache and MySQL in XAMPP.
2. Copy the full live WordPress installation into `D:\xampp\htdocs\Tecnodeviser\wordpress`. Include WordPress core, the active theme, and plugins. The old `careers.php` file alone is not a WordPress installation. This local directory is ignored by Git.
3. Export the live WordPress database and import it into a NEW local database, for example `technodeviser_wp_local`, using `http://localhost/phpmyadmin`.
4. Before opening the copied site, change its copied `wp-config.php` to use that local database, a local MySQL account, and `DB_HOST` of `localhost`. Preserve its existing table prefix. Do not connect the copy to the production database.
5. Set `WP_HOME` and `WP_SITEURL` in the local `wp-config.php` to `http://localhost/Tecnodeviser/wordpress` before the stop-editing comment. Replace existing definitions if present. These constants establish the local site address; stored absolute URLs in content may still point to live assets. A full migration requires a serialization-aware URL replacement on the LOCAL database only.
6. Copy `backend/wordpress/careers-api.php` to `wordpress/wp-content/mu-plugins/careers-api.php`. Create the `mu-plugins` directory if needed.
7. Open `http://localhost/Tecnodeviser/wordpress/wp-admin/` and confirm Job Openings and its Active toggles are present. If missing, verify that the original theme and plugins providing them are active in the local copy.
8. Under Settings -> Permalinks, save the settings. Open `http://localhost/Tecnodeviser/wordpress/wp-json/careers/v1/jobs` and verify the JSON. Use `http://localhost/Tecnodeviser/wordpress/?rest_route=/careers/v1/jobs` to diagnose missing REST rewrite rules; restore the pretty REST URL before continuing with the default proxy.
9. From `frontend`, run `npm.cmd run dev`, then open `http://localhost:5173/careers`. Restart Vite if already running. The proxy maps `/blog/wp-json/...` to `/Tecnodeviser/wordpress/wp-json/...` on local Apache.
10. Change a LOCAL job's Active toggle, refresh React, and verify the result. The live WordPress site is unaffected by local database edits. Apply Now opens the React `/careers/{slug}` page, which loads the active job's description from this same API.

Remove any `VITE_CAREERS_API_URL` override pointing at the live server from your local frontend environment before testing. React's default API path remains `/blog/wp-json/careers/v1/jobs`; the Vite development proxy handles the local mapping. Production builds do not use the development proxy.

The following sections describe LIVE installation and deployment, separately from this local setup.

The existing downloaded `careers.php` identifies the source as:

- Post type: `job_opening`
- Published posts only, with `_job_active` exactly equal to the string `true`
- Metadata: `location`, `job_type`, `experience`
- Order: `menu_order` ascending, then post date descending

## 1. Install the WordPress API

Using FileZilla, upload `careers-api.php` from this directory to:

```text
/blog/wp-content/mu-plugins/careers-api.php
```

Create the `mu-plugins` directory if needed. Put the PHP file directly inside it, not inside another folder. WordPress automatically loads this file. There is no activation step and no theme file changes are needed.

## 2. Check the API before deploying React

Open this URL in a private/incognito browser window:

```text
https://technodeviser.com/blog/wp-json/careers/v1/jobs
```

Expect a JSON array containing only published, active jobs. Each entry has `id`, `slug`, `title`, `location`, `jobType`, `experience`, `shortDescription`, and `link`. `[]` means there are no matching active jobs.

If the server's WordPress REST rewrite rules are unavailable, try:

```text
https://technodeviser.com/blog/?rest_route=/careers/v1/jobs
```

If only this alternative works, create `frontend/.env.local` containing:

```dotenv
VITE_CAREERS_API_URL=/blog/?rest_route=/careers/v1/jobs
```

For local development with this alternative, also add a Vite proxy for `/blog/` using the same target as the existing `/blog/wp-json` proxy. Restart Vite after config/environment changes. A `rest_no_route` response means the plugin has not loaded at that WordPress installation. A 401/403 response may mean the site's security configuration blocks public REST access; allow this read-only route.

## 3. Run React locally

From `frontend`, run `npm.cmd run dev` after installing the API on live WordPress. The current Vite proxy sends `/blog/wp-json` requests to live WordPress. Visit the local `/careers` page. No database credentials or WordPress login is needed by React.

The cards retain their React styling. Short descriptions use the WordPress excerpt, or the first 35 words of the post content when no excerpt exists. Apply Now opens the React `/careers/{slug}` route. That page requests `/blog/wp-json/careers/v1/jobs?slug={slug}` and renders sanitized WordPress editor content inside the existing React detail layout. Inactive, draft, and password-protected jobs are absent from both list and detail responses. The new ACF sections use the field names specified above, with React providing headings. The detail sections no longer fall back to the main WordPress editor content. Shortcodes are removed rather than executed. The separate careers-applications.php plugin handles application submissions and private CV storage; see APPLICATIONS.md.

Upload the UPDATED version 1.2.0 API file together with these frontend changes; the initial version 1.0.0 returned WordPress links and did not include detail content. The server must use the generated `.htaccess` too: its careers fallback lets newly created job slugs work directly without rebuilding. `career-detail.html` is the generated React entry page for new slugs. Job content is fetched in the browser; WordPress-driven server-rendered SEO and sitemap generation are not part of this connection. The existing sitemap still enumerates the original build-time job paths.

## 4. Build and deploy React

From `frontend`, run `npm run build` and deploy the generated `dist` contents through your existing deployment process. Install and verify the WordPress API first. Preserve the existing live `/blog` directory when uploading React files.

In production, the API request uses the same website origin. Jobs load in the browser when the page opens; changing jobs does not require rebuilding React. Prerendered careers HTML contains a loading state rather than a snapshot of jobs.

## 5. Verify the Active toggle

1. In WordPress Admin → Job Openings, turn one published job's Active toggle on.
2. Refresh the API URL and React careers page; confirm the job appears.
3. Turn that job off and refresh both; confirm it disappears.
4. Confirm a draft job is absent even if its Active value is true.
5. Check a newly published active job, its metadata, description, and Apply Now link.
6. If there are no active jobs, confirm the empty-state message appears.
7. With the API unavailable, confirm the error message and Try again button appear instead of static jobs.
8. Open an inactive job's `/careers/{slug}` URL directly; confirm its content is unavailable.
9. Create an active job with a new slug after the build. Follow its Apply Now link and refresh the detail page directly; both must load the WordPress description. Repeat after switching that job off.

The API sends no-cache headers and React requests fresh data. If a CDN or WordPress cache overrides these headers, exclude `/blog/wp-json/careers/v1/jobs` (or the alternative REST query URL) from caching and purge existing entries. An already-open page updates when refreshed.

## Rollback

Remove the uploaded API file and revert the related React changes together. Removing only the API causes React to display its load-error state.
