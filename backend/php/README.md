# PHP contact endpoint

## Course enquiries

Techno School's Explore Course links open the course detail page. Its Reserve Your Seat Today button opens a short form with name, email, and phone, and includes the current course name automatically. The form posts to `/api/course.php`, which uses `backend/php/course.php` and the shared contact mail handler. Emails go to the existing `MAIL_TO` address with subject `Course enquiry: <course name>` and the course name in the body. There is no database storage or automatic seat booking.

Deploy the rebuilt frontend (including `api/course.php`) and both `backend/php/course.php` and the updated `backend/php/contact.php`. Existing SMTP credentials and Composer dependencies are reused.

React posts the existing form payload to `/api/contact.php` (using Vite's base URL). The PHP handler validates it and sends an SMTP email. It does not store submissions. The Node backend and newsletter endpoint remain available.

## Local setup

Requires PHP 8.1+ with OpenSSL and Composer. No database is required for PHP.

1. Run `composer install --no-dev` in `backend/php`.
2. Copy `backend/.env.example` to `backend/.env` and fill in real values, or supply server environment variables. Existing Node environment settings use the same names. Use `SMTP_SECURE=true` for implicit TLS on port 465; use `false` for STARTTLS on port 587.
3. From the project root, run `php -S 127.0.0.1:5001 -t frontend/public`.
4. Run the usual Vite development server. Its contact PHP proxy forwards to port 5001. Run Node separately if you need submissions or other Node-only routes.

## Hosting

Build React normally and deploy `frontend/dist` to the PHP-enabled website's root `public_html/` directory. Vite copies `public/api/contact.php` into `dist/api/contact.php`. Configure PHP execution for this route before any SPA rewrite, so requests reach the endpoint.

Deploy `backend/php` (including Composer's `vendor` directory) and `backend/.env` outside the public document root. Set the server environment variable `TECNODEVISER_PHP_BACKEND` to the absolute path of that private `backend/php` directory. Both wrappers support the repository's local `frontend/public` and `frontend/dist` directories and a sibling `backend/php` folder on the server. For that server layout, place `.env` at `public_html/backend/.env` and upload the included `backend/.htaccess` to block direct HTTP access.

Success is returned only after SMTP accepts the email. If email sending fails, the endpoint returns HTTP 502 so the React form displays an error and retains the entered data for retry. No real credentials are included in this repository.

## Email troubleshooting

Temporarily set `CONTACT_MAIL_DEBUG=true` in `backend/.env` to include the mailer's error in the JSON response as `error`. Submit the form and inspect the request's Response tab in browser DevTools. Set it back to `false` after troubleshooting because diagnostic details are visible to anyone submitting the form. SMTP errors are also written to the PHP error log; full SMTP debug transcripts are not enabled.

## Newsletter email

The shared footer posts `{ "email": "subscriber@example.com" }` to `/api/newsletter.php`. Upload both the built `api/newsletter.php` wrapper and the private `backend/php/newsletter.php` handler. They use the existing Composer dependencies and SMTP settings. The subscriber address is emailed to `MAIL_TO`, with that address set as Reply-To. This does not write to a database or enroll the visitor into a mailing platform; repeated requests send another notification. No confirmation email is sent to the subscriber.

The newsletter wrapper supports the live `public_html/backend/php` layout, the repository layout, and the `TECNODEVISER_PHP_BACKEND` override. If the backend is inside the public document root, deny HTTP access to it using the hosting server's access rules (for Apache, a `backend/.htaccess` containing `Require all denied`). Internal PHP includes still work.

## Root deployment

Vite's base and React Router's basename are `/`. Upload the contents of `frontend/dist` (including the hidden `.htaccess` and the `api` folder) into `public_html`. Upload the PHP handlers and Composer `vendor` folder to `public_html/backend/php`, with `.env` in `public_html/backend`. Upload `backend/.htaccess` as well, or use `TECNODEVISER_PHP_BACKEND` for a private backend outside the document root. Keep the server credentials in `.env`; do not replace them with the example file.

The supplied root `.htaccess` serves `index.html` for the homepage and each inner page's generated `.html` file for its extensionless URL. It redirects alternate page URLs, returns HTTP 404 with `404.html` for unknown pages, and lets `/api` requests reach PHP. Upload all generated HTML files and subdirectories; do not restore a blanket SPA fallback to `index.html`. Merge any existing hosting-specific directives before replacing a live root `.htaccess`. The old `/tecno-new` folder is not moved or deleted automatically.
