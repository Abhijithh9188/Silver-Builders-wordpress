# Silver Builders — WordPress Elementor Rebuild Guide

This redesign was built specifically to be recreated cleanly in **WordPress + Elementor** (using Hello Elementor or Astra theme) with **zero animations** and **zero React/custom JS dependencies**.

## 1. Global Design Tokens (Elementor → Site Settings)

### Global Colors
| Token | Hex | Usage |
| :--- | :--- | :--- |
| Primary Accent | `#B8292F` | Buttons, eyebrow labels, active states, borders |
| Primary Hover | `#921E23` | Button & link hover state |
| Dark / Secondary | `#1B2128` | Top bar, hero overlay, page banners, footer, headings |
| Body Text | `#3A434D` | Main paragraphs |
| Muted Text | `#5E6975` | Captions, card descriptions |
| Light Surface | `#F4F5F7` | Alternating section backgrounds |
| Border Gray | `#DFE3E8` | Card & divider borders |

### Global Fonts (Native in Elementor)
- **Headings:** `Montserrat` (weights `600`, `700`, `800`)
- **Body:** `Inter` (weights `400`, `500`, `600`, `700`)

### Layout & Breakpoints (Elementor Defaults)
- **Boxed Content Width:** `1140px`
- **Horizontal Padding:** `20px`
- **Tablet Breakpoint:** `1024px`
- **Mobile Breakpoint:** `767px`
- **Motion Effects:** Keep ALL set to `None` (only use standard **Hover** tab colors/border/shadow on buttons & cards).

---

## 2. Section-to-Elementor Widget Mapping

| Site Section | Elementor Structure | Widgets Used |
| :--- | :--- | :--- |
| Top Info Bar | Flexbox Container (Row, space-between) | Icon List + Social Icons |
| Header | Sticky Flexbox Container (`logo-dark.png`) | Site Logo + Nav Menu + Button (`Enquiry`) |
| Hero (`index.html`) | Full-Width Container (Background Image + dark gradient overlay) | Heading + Text Editor + 2 Buttons |
| Highlights Strip | 4-Column Grid/Flex Container | Heading + Text Editor (static — no Counter animation) |
| About Split | 2-Column Container (vertical center) | Image + Caption Strip, Heading, Text Editor, Icon List, Button |
| Services Grid | 3-Column Grid Container | Image + Heading + Text Editor + Button (or Image Box) |
| Featured Projects | 3-Column Grid Container | Image + Badge + Heading + Text Editor + Icon List (specs) + Link |
| 4-Step Process | 4-Column Grid Container | Icon Box |
| Sectors Served | 4-Column Grid Container | Icon Box (Inline icon + title) |
| FAQ | Single Boxed Container (`820px` max) | **Accordion** widget (native Elementor) |
| CTA Band | Full-Width Container (`#B8292F`) | Heading + Text Editor + 2 Buttons |
| Project Filter (`projects.html`) | Tabs / Filterable Gallery (Elementor Pro Gallery or free plugin) | 3-Column Card Grid with categories (`Residential`, `Institutional`, `Commercial`) |
| Contact Form (`contact.html`) | 2-Column Container | Icon Boxes (left) + **Elementor Form / WPForms / CF7** (right) |
| Map (`contact.html`) | Full Boxed Container | **Google Maps** widget (`TMJ Complex, Ramanchira, Thiruvalla 689107`) |
| Footer | 4-Column Container (`#1B2128`) | Site Logo (`logo-light.png`) + Text + Social Icons, Icon List (Quick Links), Icon List (Services), Icon List (Contact) |

---

## 3. Items Fixed from the Old Broken Site (`silverbuilders.co.in`)
- Replaced default `"Hello world!"` homepage post and blank inner pages (`/about/`, `/services/`, `/projects/`, `/contact/`).
- Fixed broken logo & footer `Home` links that pointed to the Zybosys `index.html` placeholder page.
- Fixed relative `.html` footer links and broken JS asset URLs.
- Fixed typos (`"Follw Us On:"` → proper social links, `"skilled personal"` → `"skilled personnel"`, `"Awesome Logo"` alt text → `"Silver Builders"`).
- Removed mismatched template icons (headphone next to `"We have Answers"`, delivery truck next to email).
- Standardized **email** to `sales@silverbuilders.co.in` (old footer had `sales@silverbuilders.in` — please confirm which mailbox is active before launch!).
- Standardized **hours** to `Mon – Sat: 9:00 AM – 6:00 PM` (old footer said `Mon – Friday` — please confirm!).

## 4. Mobile Responsive Settings (Elementor Mobile Tab)
- **Top Bar:** Hide business hours and social icons on Mobile (`Responsive → Hide on Mobile Portrait`) so phone + email sit cleanly on one row.
- **Hero & CTA Buttons:** Set button width to `100%` (Full Width) stacked vertically with `10px` gap and minimum height `46px`.
- **Highlights Strip:** Use `2 Columns` on Mobile (`50%` width each) instead of 1 tall column.
- **Form Fields:** Keep input/select/textarea font size at `16px` on Mobile to prevent iOS Safari auto-zoom.
- **Project Filter Tabs:** Use a `2-Column` grid (`44px+` button height) on phones, switching to `1 Column` only on very narrow screens (`<= 380px`).
- **Map Height:** Reduce Google Maps widget height to `260px` on Mobile.
- **Tap Targets:** Set hamburger toggle and footer social icons to `44×44px` on Mobile, and add vertical padding (`6px`) to footer links.

## 5. Before Going Live on WordPress
1. **Verify Contact Details:** Confirm `sales@silverbuilders.co.in` vs `sales@silverbuilders.in` and Saturday opening hours.
2. **Add Real Social Media Links:** Top bar & footer social icons currently use placeholder `#` links because the live site has no linked social profiles.
3. **Upload Original Project Photos:** Replace the preview architectural photos in `assets/images/` with final high-resolution photography of Silver Nest, Silver Crest, Silver Castle, BCI, BCRS, and Hotel Bansuri Inn.
4. **Connect Contact Form:** Replace the static preview form handler with Elementor Form, WPForms, or Contact Form 7 routed to your sales email.
5. **Security Cleanup:** On the live server, disable Apache directory indexing (`Options -Indexes`) and remove the leftover `index.html` Zybosys hosting placeholder and `/wordpress/` exposed directory.
