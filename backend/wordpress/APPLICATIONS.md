# Save job applications in WordPress

The React job application form posts multipart data to:

```text
/blog/wp-json/careers/v1/applications
```

The separate `careers-applications.php` must-use plugin saves applicant details and CV bytes in the **existing WordPress database**, then emails a notification and the validated CV attachment to `MAIL_TO`. No separate database credentials, PHP proxy endpoint, or changes to the existing jobs API are needed.

## Email configuration

The plugin uses the same private `backend/.env` and `backend/php/vendor` dependencies as the existing contact handler. With WordPress at `/blog`, the default backend directory is the site's `/backend/php`. If the backend lives elsewhere, set the server environment variable `TECNODEVISER_PHP_BACKEND` to that absolute PHP directory, just as for the contact endpoint. The Composer dependencies must be installed there to read `.env`; the environment file stays outside `frontend/dist` and must not be committed.

Configure `MAIL_TO` (one email address or comma-separated addresses), `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `SMTP_PORT` (default 465), and `SMTP_SECURE` (`true`/`ssl` for implicit TLS, `false`/`tls` for STARTTLS). Existing server environment values take precedence over `.env`. These values can also be defined as constants in private `wp-config.php`, which take precedence over both. If `SMTP_HOST` is absent, the plugin uses WordPress's configured mail transport; `MAIL_TO` is still required and never falls back to an unrelated address.

Each new saved application triggers one notification containing the application reference, job title, applicant details, portfolio link, CV attachment, and admin applications URL. Reply-To is the applicant's email; the sender uses the authenticated SMTP account when configured. CVs are attached from memory without creating public files. Notifications use WordPress `wp_mail` with SMTP settings scoped to that message.

**Job Openings -> Applications** shows a Notification column: `Sent`, `Failed`, `Not configured`, or `Pending`. `Sent` means the mail transport accepted the message, not guaranteed inbox delivery. Email failure does not discard an application or ask the visitor to submit again. Check configuration and the saved application in admin if mail fails. Retrying the same request does not resend notifications. Older applications are not emailed retroactively; existing rows receive `Pending` during the automatic schema upgrade. There is no automatic resend mechanism.

## Enable on the live WordPress installation

1. Upload `backend/wordpress/careers-applications.php` directly to `/blog/wp-content/mu-plugins/careers-applications.php`. Keep the existing `careers-api.php` beside it. No plugin activation is required.
2. Log into WordPress as an administrator and open **Job Openings -> Applications**. The plugin creates a new table named `{WordPress table prefix}job_applications`, such as `wp_job_applications`. Existing tables are unchanged. The database account needs permission to create this table.
3. Fileinfo is optional: without it the plugin checks PDF header/end markers and DOC container/Word stream signatures. When Fileinfo is available, its MIME detection is an additional check. Zip is required for DOCX package validation; without Zip, users are asked to upload PDF or DOC. These are basic file checks, not a complete document parser or antivirus scan. Allow a 5 MB file upload: for example, `upload_max_filesize=5M`, `post_max_size=8M`, and a server request-body limit of at least 8 MB. MySQL's `max_allowed_packet` should be at least 16 MB for the CV insert.
4. Restart Vite locally if necessary. Its existing `/blog/wp-json` proxy sends the application to live WordPress. **Testing from local React saves a real application in the live WordPress database after this plugin is installed.** Use clearly identified test applicant details and a test CV.
5. Open an active job locally, enter a valid name, email and full HTTP/HTTPS portfolio URL, attach a PDF/DOC/DOCX document up to 5 MB, and submit. Expect a success message with a reference such as `APP-000001`.
6. Open WordPress **Job Openings -> Applications**, confirm the record and Notification status, and download the CV. Confirm the downloaded file opens correctly and matches the test document. Check each `MAIL_TO` inbox (including spam) for the notification and attached CV. SMTP delivery can only be verified against the deployed site's configuration.
7. Build React with `npm.cmd run build` inside `frontend` and deploy `dist` using the existing process. The plugin must be deployed before the updated form is used. No Node backend changes are needed.

## Stored fields and access

Each row contains an application ID, retry key and payload fingerprint, WordPress job ID, job title at submission time, applicant name, email, portfolio URL, original sanitized CV filename, MIME type, byte length, CV bytes, notification status, and creation time in UTC.

The CV is a database BLOB; no document is written to a public uploads directory. Administrators with `manage_options` can view applications and download CVs using a nonce-protected WordPress admin action. Logged-out users cannot access downloads. There is no public applications list API. Include the new table in database backups; its size increases with stored CVs.

The server verifies that the job is published, active, and not password protected, rather than trusting a title submitted by the browser. It validates field lengths, portfolio URL scheme, CV size, document extension and actual content. Renamed script files are rejected. DOCX packages containing `word/vbaProject.bin` are rejected. Basic IP rate limiting allows five new attempts per 15 minutes; the original IP is not stored with the application. The file checks do not perform antivirus scanning.

The browser disables repeated submits while a request is pending. Retrying the same unchanged form after a network timeout reuses its UUID key, and the database has a unique constraint on that key. Failed database inserts never produce a success response. The form keeps input values on failure and resets them after a confirmed save. A changed form receives a new key. Reloading the page also starts a new key.

The `position` and `career` hidden fields remain for compatibility, but the server derives the saved title from `jobId`. `requestKey` is generated by the browser; CV size and type are also checked independently by the server.

## Verification

Run from the repository root:

```powershell
D:/xampp/php/php.exe -l backend/wordpress/careers-applications.php
D:/xampp/php/php.exe backend/wordpress/tests/careers-applications.test.php
```

The tests exercise field and document validation, inactive jobs, database failure handling, email recipients and attachment content, mail failures, retries without duplicate emails, and rate limits using WordPress/database/mail stand-ins. They do not send real emails or contact or modify the live site. Real WordPress/MySQL table creation and upgrades, multipart upload through the host, SMTP delivery, and administrator CV downloads must be checked after installing the plugin.

If the request returns `rest_no_route` / 404, the new plugin is missing or not loaded. Confirm its destination path and refresh. If the jobs API works but POST requests are blocked with 403, allow this public application POST route through the host's security configuration. A 413/upload error means the host's file/body size limit needs adjustment. A 503 save error may mean database permissions, table setup, or packet size prevents persistence; check PHP/WordPress logs without publishing credentials.

An optional `VITE_CAREERS_APPLICATIONS_URL` build-time setting can replace the default endpoint. Use it only when the WordPress installation path differs.

## Rollback

Revert the React form and remove the new must-use plugin together. Removing the plugin does not delete the table or its saved applications. Keep or remove those records deliberately through an administrator-managed process; there is no automatic destructive cleanup.
