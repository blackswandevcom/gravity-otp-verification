=== Gravity Forms - OTP Verification (SMS/EMAIL) ===
Version: 3.2.1
Stable tag: 3.2.1
Author: BlackSwanDev
Donate link: https://blackswandev.com/#contact
Author URI: https://blackswandev.com/
Plugin URI: https://wordpress.org/plugins/gravity-otp-verification/
Contributors: blackswanlab, amirhpcom
Tags: gravity-forms, sms authentication, phone verification
Tested up to: 7.1
WC requires at least: 5.0
WC tested up to: 10.0
Text Domain: gravity-otp-verification
Domain Path: /languages
Copyright: (c) BlackSwanDev, All rights reserved.
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

A powerful plugin for Gravity Forms that adds OTP verification via SMS/Email to your forms for FREE.

== Description ==
**Gravity Forms - OTP Verification** allows you to add **One-Time Password (OTP) verification** to Gravity Forms, ensuring that users enter a valid mobile number or email address before submitting a form. It helps prevent spam, fake submissions, and ensures real user authentication.

### **Key Features:**
- 🔒 **Secure Mobile Verification** – Ensures users verify their phone numbers before submitting.
- ✅ **Seamless Gravity Forms Integration** – Works with all versions of Gravity Forms without conflicts.
- 🌎 **Supports Persian, Arabic & English Numbers** – Converts and validates all number formats.
- 📡 **Flexible SMS Gateway Support** – Connects to multiple SMS providers via built-in integrations or custom hooks.
- ⚙️ **Easy Setup** – Configure in just a few clicks with user-friendly settings.

== Features ==
- Add an Mobile OTP field to **any Gravity Form**.
- Prevent form submission **until mobile verification is successful**.
- Support for **multiple SMS gateways** including custom integrations.
- Fully compatible with **Gravity Forms’ conditional logic**.
- Users can **resend OTP** with a cooldown limit (e.g., **3 attempts, 90 seconds each**).
- Supports **hooks & filters** to extend functionality.
- Works across **all WordPress and WooCommerce sites**.

== Supported SMS Gateways ==
The plugin supports direct integration with popular SMS gateways as well as widely-used SMS plugins. You can send OTP messages using your preferred SMS provider or through supported SMS plugins for maximum flexibility.

- **Plugin: WSMS (formerly WP SMS) (over 300 gateways)**
- **Plugin: Persian WooCommerce SMS (over 100 gateways)**
- **Iranian Gateway: SMS.ir (v1/v2)**
- **Iranian Gateway: FarazSMS**
- **Iranian Gateway: IPPanel**

== Supported Email Gateways ==
The plugin uses the default WordPress email sending function (`wp_mail`). This means you are free to use **any email service** you want—whether it’s your web host’s built-in mail, your WordPress site’s configured SMTP settings, or a third-party SMTP plugin. Just configure your preferred email service, and OTP emails will be sent using that method.

You can also fully customize the OTP email: set a custom sender name, sender address, subject, and modify the email template as HTML directly from the plugin settings.

Additionally, you can add **any other SMS gateway** via **WordPress hooks and filters**.

== How to Setup the Plugin ==
1. **Install & Activate** the plugin.
2. **Go to Gravity Forms** and create a form.
3. **Add the OTP Field** from the field settings.
4. **Configure your SMS Gateway** in plugin settings.
5. **Save your form**, and OTP verification will be active.

== Third-Party & External Resources Used ==
This plugin utilizes the following third-party libraries to enhance functionality:

- **Tippy.js**
- **Select2.js**
- **Datatables**
- **jQuery Confirm**
- **jQuery Repeater**
- **Font Awesome v.7** (Used only for icons in the settings panel)

== Screenshots ==
1. Gravity Form > newly added **OTP Field**
2. Gravity Form > **OTP Field** Settings
3. Sample OTP Email preview in Gmail
4. Sample Form with Mobile OTP Field
5. Mobile OTP Field (Waiting for User to enter code)
6. Settings > General
7. Settings > Mobile > Sample Gateway Setting
8. Settings > Mobile > WP-SMS Gateway Setting
9. Settings > Email Setting
10. Settings > Translation Panel
11. Settings > String Replace Panel
12. Sent OTPs Log


== Installation ==
1. Upload the plugin files to the `/wp-content/plugins/` directory, or install the plugin through the **WordPress plugins** screen directly.
2. Activate the plugin through the **Plugins** screen in WordPress.
3. Go to **Gravity Forms > Your Form > Add OTP Field**.
4. Configure your **SMS Gateway** in the plugin settings.
5. Save your form, and you're good to go!

== Frequently Asked Questions ==

= How does OTP Verification work? =
Once a user enters their mobile number or email address, they receive an **OTP Code**. They must **enter the correct OTP** before submitting the form.

= Can I use my own SMS provider? =
Yes! The plugin supports **multiple SMS gateways**, and you can **add your own** via hooks.

= Does this plugin support Persian & Arabic numbers? =
Yes! The plugin **automatically converts** Persian and Arabic numerals to English before validation.

= Does it work with all Gravity Forms versions? =
Yes! It is tested and compatible with **all recent Gravity Forms versions**.

= How can I contribute to this plugin? =
You can help us improve our works by committing your changes to [blackswandevcom/gravity-otp-verification](https://github.com/blackswandevcom/gravity-otp-verification)

= How can I report security bugs? =
You can report security bugs through the Patchstack Vulnerability Disclosure Program. The Patchstack team helps validate, triage and handle any security vulnerabilities. [Report a security vulnerability.](https://patchstack.com/database/vdp/db127ab7-a400-46ce-8355-be4d075e7ff8)

== Disclaimer and Warranty ==
This plugin is provided **"as is"** without any warranties, express or implied. While every effort has been made to ensure reliability and security, the developers are not responsible for any issues arising from its use. Always test in a **staging environment** before deploying to production.

== Contribution and Support ==
We welcome contributions to improve the plugin! If you have feature requests, bug reports, or suggestions, please create a GitHub issue or pull request.

Github Repository: [https://github.com/blackswandevcom/gravity-otp-verification](https://github.com/blackswandevcom/gravity-otp-verification)

For support, contact us at **[support (at) blackswandev (dot) com](mailto:support@blackswandev.com)**.


== Upgrade Notice ==
Upgrade to enjoy the latest features and security improvements.

= v3.2.1 | 2026-12-27 | 1405-10-06 =
- Fixed the submit button staying disabled on multi-page AJAX forms that have no OTP field on the last page.
- Fixed the OTP field and submit button when the OTP field is hidden by conditional logic.
- Fixed the OTP field staying hidden when the receiver field and the OTP field are on different pages.
- Fixed the Receiver Field list staying on "Loading..." when Gravity Forms no-conflict mode is on.
- Fixed expired email codes being re-sent by SMS instead of email.
- The plugin is now published by BlackSwanDev.

= v3.2.0 | 2026-03-12 | 1404-12-21 =
- Fixed WP-SMS gateway integration for better compatibility with the latest version of the plugin.
- Fixed Critical error regarding WooCommerce SMS gateway integration.
- Fixed Unexpected Error on Sending Ajax form (if Debug enabled)
- Fixed Not Verifying OTPs correctly in some cases due to type mismatch
- Enhanced Error handling with use of Query Monitor plugin.

= v3.0.1 | 2025-09-03 | 1404-06-12 =
- Updated Readme to added patchstack vdp link for reporting security bugs.

= v3.0.0 | 2025-08-04 | 1404-05-13 =
- Added **WP-SMS** plugin as an OTP SMS gateway option.
- Added **Email OTP verification** alongside Mobile OTP verification.
- Added option to customize the email sender name and address for OTP emails.
- Introduced an email template (HTML) editor with a default template for OTP messages.
- Added **Persian translation** to WordPress plugin repository.
- Upgraded offloaded **Font Awesome** to version 7.

== Changelog ==

For the full changelog, please view the [Github Repository](https://github.com/blackswandevcom/gravity-otp-verification?tab=readme-ov-file#changelog)

= v3.2.1 | 2026-12-27 | 1405-10-06 =
- Fixed the submit button staying disabled on multi-page AJAX forms that have no OTP field on the last page.
- Fixed the OTP field and submit button when the OTP field is hidden by conditional logic.
- Fixed the OTP field staying hidden when the receiver field and the OTP field are on different pages.
- Fixed the Receiver Field list staying on "Loading..." when Gravity Forms no-conflict mode is on.
- Fixed expired email codes being re-sent by SMS instead of email.
- The plugin is now published by BlackSwanDev.

= v3.2.0 | 2026-03-12 | 1404-12-21 =
- Fixed WP-SMS gateway integration for better compatibility with the latest version of the plugin.
- Fixed Critical error regarding WooCommerce SMS gateway integration.
- Fixed Unexpected Error on Sending Ajax form (if Debug enabled)
- Fixed Not Verifying OTPs correctly in some cases due to type mismatch
- Enhanced Error handling with use of Query Monitor plugin.