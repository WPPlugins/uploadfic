=== Uploadfic - Upload Any Mime Types ===
Contributors: pluginfic
Tags: upload, mime, svg, file upload
Requires at least: 5.2
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.0.2
License: GPLv2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html

Uploadfic lets you enable unfiltered uploads in WordPress SVG, Excel, Docs, and more. Supports all MIME types easily and securely.

== Description ==

Uploadfic lets you enable unfiltered uploads in WordPress SVG, Excel, Docs, and more. Supports all MIME types easily and securely.

= 🔥 Features of Uploadfic =
📁 **Upload Any File Format** - Effortlessly upload all file formats by selecting or adding custom MIME types.
🖼️ **Modern Format Support** – Full compatibility with SVG, EXE, ICO, JSON, HTML, and other popular file types.
🚫 **Bypass Upload Limits** – Override WordPress's default restrictions without touching core files. It's working based on the server configuration.
🧰 **Zero Coding Needed** –  Intuitive interface designed for both beginners and advanced users.
🔐 **Secure Upload Filtering** – Built-in validation to block unsafe or unsupported file uploads.
➕ **Custom MIME Type Control ( New ⚡ )** – Easily define and manage your own MIME types with just a few clicks.

= 🌟 Benefits of Uploadfic =
✅ **Unlock Restricted File Types** – Enable uploads for file formats normally blocked by WordPress, like SVG, DOCX, EXE, and more.
✅ **Save Time & Effort** – No need for manual code edits or plugins for each file type—manage everything from one place.
✅ **Boost Workflow Flexibility** – Perfect for developers, designers, and content creators needing to upload a wide range of assets.
✅ **Enhance Site Functionality** – Expand what your WordPress site can handle by supporting more file types for media, tools, or documents.
✅ **Improve File Management** – Centralized control over all MIME types makes your media library more powerful and versatile.
✅ **Stay Secure** – Upload with confidence thanks to built-in checks that keep malicious files out.

= 📘 How to use ? =
- Navigate WordPress Dashboard to `Uploadfic` Menu.
- Enable Your Preferred Mime Type & Click Save Button on the Header.

= ➕ Custom MIME Types =
Need a file type that isn't in the list? Add your own in a few seconds:

1. Open the `Uploadfic` menu and click **Add custom MIME**.
2. Enter the file extension (for example `woff2`), the MIME type (for example `font/woff2`), an optional description, and pick a category.
3. Click **Add**. The new type is saved automatically and enabled, so you can upload it right away.

You can edit or delete a custom type at any time from its card, and switch it on or off like any built-in type. Custom types are marked with a **Custom** tag.

For your site's safety, the extension and MIME type are validated before saving. Extensions must be 1-10 letters or numbers, duplicates of existing types are rejected, and risky types such as PHP, executable and script files (and `text/html`) are blocked.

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
By default, WordPress only allows <a href="https://codex.wordpress.org/Uploading_Files#About_Uploading_Files_on_Dashboard/" rel="friend" title="certain types of files">cetain types of files</a> to be uploaded to a website for security reasons.
	
= Can I Upload SVG to WordPress? =
WordPress by default doesn't allow uploading SVG files. Using Upload Any MIME Types plugin, you can now upload and use SVG files in WordPress.
	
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
Check that the extension and MIME type are entered correctly and that the type is switched on. Some extensions, such as PHP and other executable or script files, are blocked for security. Uploads are also limited by your server configuration, such as the maximum upload file size and any restrictions set by your hosting provider.

= Can I remove a custom MIME type I added? =
Yes. Click the trash icon on the custom MIME type's card in the `Uploadfic` settings page and confirm. It is removed immediately. Files already uploaded stay in your media library.

= Help! I need support or have an issue. =
Support is available for File Upload Types via the WordPress.org support forums.

== Changelog ==

= 1.0.2 =
* Custom MIME type has been added

= 1.0.1 =
* Max file upload limit has been added

= 1.0.0 =
* Initial version