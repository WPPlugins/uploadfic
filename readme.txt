=== Uploadfic - Upload Any Mime Types ===
Contributors: pluginfic
Tags: upload, mime, svg, file upload
Requires at least: 5.2
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.0.4
License: GPLv2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html

Uploadfic lets you enable unfiltered uploads in WordPress SVG, Excel, Docs, and more. Supports all MIME types easily and securely.

== Description ==

Uploadfic lets you enable unfiltered uploads in WordPress SVG, Excel, Docs, and more. Supports all MIME types easily and securely.

= 🔥 Features of Uploadfic =
📁 **Upload Any File Format** - Effortlessly upload all file formats by selecting or adding custom MIME types.
🖼️ **Modern Format Support** – Full compatibility with SVG, EXE, ICO, JSON, HTML, and other popular file types.
📏 **Upload Size Control** – Set a maximum upload file size in MB or GB, and see your server's own limit right next to it. Uploadfic can lower the server limit but not raise it.
👥 **Role-Based Upload Control ( New ⚡ )** – Choose which user roles can upload each file type, and give each role its own maximum file size.
🧰 **Zero Coding Needed** –  Intuitive interface designed for both beginners and advanced users.
🔐 **Secure Upload Filtering** – Built-in validation to block unsafe or unsupported file uploads.
➕ **Custom MIME Type Control** – Easily define and manage your own MIME types with just a few clicks.

= 🌟 Benefits of Uploadfic =
✅ **Unlock Restricted File Types** – Enable uploads for file formats normally blocked by WordPress, like SVG, DOCX, EXE, and more.
✅ **Save Time & Effort** – No need for manual code edits or plugins for each file type—manage everything from one place.
✅ **Boost Workflow Flexibility** – Perfect for developers, designers, and content creators needing to upload a wide range of assets.
✅ **Enhance Site Functionality** – Expand what your WordPress site can handle by supporting more file types for media, tools, or documents.
✅ **Improve File Management** – Centralized control over all MIME types makes your media library more powerful and versatile.
✅ **Stay Secure** – Upload with confidence thanks to built-in checks that keep malicious files out.

= 📘 How to use ? =
- New to Uploadfic? Open `Uploadfic` → **Getting Started** for a quick tour and a summary of your setup.
- Navigate WordPress Dashboard to `Uploadfic` Menu.
- Enable Your Preferred Mime Type & Click Save Button on the Header.

= ➕ Custom MIME Types =
Need a file type that isn't in the list? Add your own in a few seconds:

1. Open the `Uploadfic` menu and click **Add custom MIME**.
2. Enter the file extension (for example `woff2`), the MIME type (for example `font/woff2`), an optional description, and pick a category.
3. Click **Add**. The new type is saved automatically and enabled, so you can upload it right away.

You can edit or delete a custom type at any time from its card, and switch it on or off like any built-in type. Custom types are marked with a **Custom** tag.

For your site's safety, the extension and MIME type are validated before saving. Extensions must be 1-10 letters or numbers, duplicates of existing types are rejected, and risky types such as PHP, executable and script files (and `text/html`) are blocked.

= 👥 Who Can Upload Each File Type =
By default, every enabled file type can be uploaded by anyone WordPress already allows to upload files. To limit a type to certain user roles:

1. Open the `Uploadfic` menu and find the file type's card.
2. Click the people icon (**Who can upload**) and check the roles that may upload this type.
3. Click **Save**. The card now shows the allowed roles under **Who can upload**.

Leave every role unchecked to remove the restriction. Users without a checked role can't upload that type, even if WordPress allows it by default. This also applies to visitors using form plugins that rely on WordPress's list of allowed file types.

= 📏 Upload Size Limits by Role =
1. Open `Uploadfic` → **Upload Max Size** and turn on **Enable/Disable Max File Size**.
2. Enter the general limit and choose **MB** or **GB**. The **Server limit** badge shows the largest file your server accepts.
3. Turn on **Limit By User Role** and enter a size for any role that needs its own limit. Roles left empty use the general limit.
4. Click **Save** in the header.

The **Users can upload** column shows the limit each role actually gets, and warns you when a size is higher than your server allows. A user with several roles gets the largest of their limits. Roles without Media Library access are hidden; click **Show more roles** to set limits for them too.

Size limits are checked on the server as well, so they also apply to uploads made through the REST API and other plugins that use WordPress's upload handling, not only the Media Library uploader.

== Installation ==

1. Install Uploadfic by uploading the `uploadfic` zip file to the `/wp-content/plugins/` directory. 
2. Activate `Uploadfic` through the `Plugins` menu in WordPress.

== Screenshots ==
1. Mimes Settings
4. Tools


== Frequently Asked Questions ==

= Can I upload svg? =

Yes.

= I need more help please! =

Please use the support forum.

= What file types can I upload to WordPress by default? =
By default, WordPress only allows <a href="https://codex.wordpress.org/Uploading_Files#About_Uploading_Files_on_Dashboard/" rel="friend" title="certain types of files">certain types of files</a> to be uploaded to a website for security reasons.
	
= Can I Upload SVG to WordPress? =
WordPress by default doesn't allow uploading SVG files. Using Uploadfic, you can now upload and use SVG files in WordPress.
	
= Can I Upload HEIC to WordPress? =
WordPress by default doesn't allow uploading HEIC image files. This plugin unlocks compatibility so you can upload and display stunning HEIC photos with ease.
	
= Will This Plugin Allow Custom Font Files Upload? =
WordPress by default doesn't allow uploading some font files like TTF, OTF, WOFF, EOT, and others. This plugin opens the gate to easy custom font upload.
	
= Can I Upload APK Files to WordPress? =
WordPress by default doesn't allow uploading APK files. This plugin removes that barrier, letting you share Android app packages directly from your site.
	
= Can I Upload Figma Files to WordPress? =
WordPress by default doesn't allow uploading Figma (.fig) files. With this plugin, you can upload design files just like images or documents.
	
= Can I Upload GPX Files to WordPress? =
WordPress by default doesn't allow uploading GPX files. This plugin enables GPS file uploads so you can share maps, routes, and location data instantly.
	
= Can I Upload EPUB Files to WordPress? =
WordPress by default doesn't allow uploading EPUB files. This plugin makes it simple to upload eBooks and digital publications in just a few clicks.
	
= Can I add my own custom MIME type? =
Yes. Go to the `Uploadfic` menu, add your file extension and its MIME type (for example, `webp` and `image/webp`), then click Add. The new file type is saved automatically and is available for upload right away.

= How do I find the correct MIME type for a file extension? =
You can look up the MIME type in the <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types" rel="friend" title="Common MIME types">MDN list of common MIME types</a>. Using the exact MIME type helps WordPress validate the file correctly.

= I added a custom MIME type but the upload still fails. What should I do? =
Check that the extension and MIME type are entered correctly, that the type is switched on, and that the type isn't limited to roles the uploading user doesn't have (see **Who can upload** on its card). Some extensions, such as PHP and other executable or script files, are blocked for security. Uploads are also limited by your server configuration, such as the maximum upload file size and any restrictions set by your hosting provider.

= Can I remove a custom MIME type I added? =
Yes. Click the trash icon on the custom MIME type's card in the `Uploadfic` settings page and confirm. It is removed immediately. Files already uploaded stay in your media library.

= Can I allow only some user roles to upload a file type? =
Yes. Click the people icon (**Who can upload**) on the file type's card, check the roles that may upload it, and click Save. Leave every role unchecked to let anyone who can upload files use it.

= Can I set a different maximum upload size for each user role? =
Yes. Go to `Uploadfic` → **Upload Max Size**, turn on **Enable/Disable Max File Size** and **Limit By User Role**, then enter a size for each role that needs one. Roles left empty use the general limit, and a user with several roles gets the largest of their limits.

= Can Uploadfic increase my server's upload limit? =
No. Uploadfic can only set a limit lower than or equal to what your server accepts. The **Server limit** badge on the Upload Max Size tab shows your server's limit. To raise it, ask your hosting provider to increase `upload_max_filesize` and `post_max_size` in PHP, and any web server body-size limit.

= Help! I need support or have an issue. =
Support is available for Uploadfic via the WordPress.org support forums.

== Changelog ==

= 1.0.4 =
* New: Upload checker on the Tools tab. Drop in a file to see why WordPress refuses it, which roles can upload it, and fix it in one click.
* New: "Also accept" other MIME types for any file type, for files that WordPress reads as a different type (for example a ZIP-based APK). Built-in types accept their common variants out of the box.
* Fix: Built-in Office (macro and template), RAR, Access, Project and TSV types now use WordPress's correct MIME types.
* Fix: "Who can upload" now also applies to types that are switched off in Uploadfic, and to types WordPress lists together (such as .mov and .qt).
* Removed: The DTS and Flash (SWF) types, which were mapped to the wrong or an obsolete MIME type.
* Removed: An attempt to change the server's upload limit, which had no effect. Uploadfic can lower the limit, not raise it.

= 1.0.3 =
* New: Choose which user roles can upload each file type.
* New: Set a different maximum upload size for each user role.
* New: Getting Started page with a summary of your setup, step-by-step tutorials and answers to common upload problems.
* New: Upload size limits are also checked on the server, so they apply to uploads made through the REST API and other plugins.
* Improved: Redesigned Upload Max Size tab with MB/GB unit selection, a server limit badge, and a live preview of each role's limit.
* Improved: Reset now asks for confirmation and resets your settings on the server.
* Improved: Uploadfic's styles and scripts now load only on its own settings page.
* Fix: The upload size limit no longer applies when its toggle is switched off. Before, uploads were capped at 2 MB even with the limit disabled.
* Fix: Settings always load from the server, so the settings screen no longer shows outdated values.
* Fix: Settings screen text can now be translated.

= 1.0.2 =
* Custom MIME type has been added

= 1.0.1 =
* Max file upload limit has been added

= 1.0.0 =
* Initial version