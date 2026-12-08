// Content of the Smart Product Configurator Pro user guide, shown at /products/smart-product-configurator/docs.
// Source: the "Deviser Smart Product Configurator Pro User Guide" Google Doc (version 1.0.0).
//
// Inline text supports **bold** and `code`.

import { CONFIGURATOR_PATH } from "../configurator.data";

export const DOCS_PATH = `${CONFIGURATOR_PATH}/docs`;
export const DOCS_VERSION = "1.0.0";

const img = (name: string) => `/images/configurator-docs/${name}.webp`;

export type DocBlock =
  | { type: "p"; text: string }
  | { type: "h3"; id: string; text: string }
  | { type: "steps"; items: string[] }
  | { type: "list"; items: string[] }
  | { type: "table"; head: [string, string]; rows: [string, string][] }
  | { type: "img"; src: string; alt: string; caption?: string; width: number; height: number }
  | { type: "callout"; tone: "note" | "tip"; text: string }
  | { type: "faq"; items: { q: string; a: string }[] };

export interface DocPage {
  slug: string;
  title: string;
  /** One-line summary, used under the title and in the meta description. */
  summary: string;
  blocks: DocBlock[];
}

export interface DocSection {
  title: string;
  pages: DocPage[];
}

export const docSections: DocSection[] = [
  {
    title: "Getting started",
    pages: [
      {
        slug: "overview",
        title: "Overview",
        summary: "What Smart Product Configurator Pro does and the features it adds.",
        blocks: [
          {
            type: "p",
            text: "Deviser Smart Product Configurator Pro lets your customers design a product themselves on your WordPress site. They pick colors, materials and sizes, add text or a logo, and see the product update live in 2D or 3D. Their choices and the final price are then carried into the WooCommerce cart, a quote request, a wishlist or a downloadable PDF.",
          },
          {
            type: "callout",
            tone: "note",
            text: "Pro is an add-on. It extends the free **Deviser Smart Product Configurator** plugin and adds the features below.",
          },
          { type: "h3", id: "features", text: "Features" },
          {
            type: "table",
            head: ["Feature", "What it does for you"],
            rows: [
              ["3D viewer", "Show `.glb` / `.gltf` models customers can rotate"],
              ["Multi-angle 2D views", "Front, Back, Side and more, each with its own option images"],
              ["Canvas mode", "Customers drag, resize and rotate their own text and uploaded artwork"],
              ["Advanced options", "Range sliders, file uploads, custom text, notes, multi-select checkboxes"],
              ["5 layouts", "Default, Reverse, Equal Split, Popup / Slide, Group Accordion"],
              ["WooCommerce", "Option prices, preview images and selections flow to cart, checkout, orders and emails"],
              ["PDF spec sheet", "One-click download of the customer's configuration"],
              ["Share / Save & Continue", "Permanent links, social sharing, resume later"],
              ["Lead forms", "Contact Form 7, WPForms or the built-in form, with the configuration added to the email"],
              ["Native page builder widgets", "Elementor, WPBakery, Avada, Divi, Gutenberg"],
              ["Wishlist, stock, analytics", "Saved designs, per-option inventory, performance dashboard"],
              ["Templates and transfer", "Demo products, saved templates, export / import"],
            ],
          },
        ],
      },
      {
        slug: "requirements",
        title: "Requirements",
        summary: "What your site needs before you install Pro.",
        blocks: [
          {
            type: "list",
            items: [
              "WordPress 5.0 or higher",
              "PHP 7.4 or higher",
              "The free plugin **Deviser Smart Product Configurator**, installed and active",
              "WooCommerce (only needed for cart, checkout, order and wishlist features)",
              "A modern browser. 3D needs WebGL support.",
            ],
          },
        ],
      },
      {
        slug: "installation",
        title: "Installation",
        summary: "Install and activate the Pro plugin.",
        blocks: [
          {
            type: "steps",
            items: [
              "Install and activate the free **Deviser Smart Product Configurator** plugin.",
              "Go to **Plugins → Add New → Upload Plugin**.",
              "Choose `deviser-smart-product-configurator-pro.zip` and click **Install Now**.",
              "Click **Activate**.",
            ],
          },
          { type: "p", text: "A **Product Configurator** menu appears in your WordPress admin sidebar." },
          {
            type: "callout",
            tone: "note",
            text: "WordPress will not activate the Pro plugin unless the free plugin is active first.",
          },
        ],
      },
      {
        slug: "admin-menu",
        title: "The admin menu at a glance",
        summary: "Every area of the Product Configurator menu and what it's for.",
        blocks: [
          { type: "p", text: "After activation, **Product Configurator** contains these areas:" },
          {
            type: "table",
            head: ["Menu item", "Purpose"],
            rows: [
              ["All Products", "Create and edit configurator products"],
              ["Product Types", "Define what you sell (for example Chair, T-shirt). Set up first"],
              ["Categories", "Organize each product type into parts (for example Frame, Seat)"],
              ["Groups", "Create option groups (for example Color, Size)"],
              ["Options", "Add the choices inside each group, with price and image"],
              ["Settings", "Currency, toolbar buttons, typography, form selection"],
              ["Custom Forms", "Build forms with the built-in lead form"],
              ["Export / Import", "Move configurations between sites"],
              ["Analytics", "See views, selections, cart adds and revenue"],
              ["Saved Templates", "Reuse your own products as blueprints"],
              ["Demo Templates", "Import ready-made sample products"],
            ],
          },
        ],
      },
      {
        slug: "quick-start",
        title: "Quick start",
        summary: "Your first configurator in 10 minutes, starting from a demo.",
        blocks: [
          { type: "p", text: "The fastest way to learn is to start from a demo." },
          {
            type: "steps",
            items: [
              "Go to **Product Configurator → Demo Templates**.",
              "Click **Live Preview** on any template to try it without importing anything.",
              "Click **Import Demo**. This creates a product with categories, groups, options and sample images. Your existing content is not touched.",
              "Click **Edit Product** to open it and see how everything is set up.",
              "Copy the shortcode shown on the product screen and paste it into any page or post.",
              "Open the page and try the configurator.",
            ],
          },
          { type: "h3", id: "demo-templates", text: "The Demo Templates page" },
          {
            type: "img",
            src: img("demo-templates"),
            width: 1417,
            height: 664,
            alt: "Demo Templates page with template cards",
            caption: "Steps 1–3: each card shows the number of groups, options and variations, with Live Preview and Import Demo buttons.",
          },
          { type: "h3", id: "live-preview", text: "Live Preview" },
          {
            type: "img",
            src: img("demo-live-preview"),
            width: 1253,
            height: 706,
            alt: "Live Preview of a demo template",
            caption: "Step 2: choose options to see the image and total price update. Nothing is saved or imported.",
          },
          { type: "h3", id: "after-import", text: "After the import" },
          {
            type: "img",
            src: img("demo-imported"),
            width: 1385,
            height: 683,
            alt: "An imported demo card with Edit Product and the shortcode",
            caption: "Steps 3–5: the card shows Imported, an Edit Product button and the product shortcode with a Copy button.",
          },
          { type: "p", text: "Once you understand the demo, build your own: see [Building your own product](building-a-product)." },
        ],
      },
    ],
  },
  {
    title: "Building configurators",
    pages: [
      {
        slug: "building-a-product",
        title: "Building your own product",
        summary: "Product type, categories, groups, options, then the product itself.",
        blocks: [
          {
            type: "p",
            text: "Build in this order: product type, category, group, options, then the product itself. The product screen can only select items that already exist, so set these up first.",
          },
          { type: "h3", id: "product-type", text: "Step 1: Create a product type" },
          {
            type: "p",
            text: "Go to **Product Configurator → Product Types** and add a type that describes what you sell, such as Chair, T-shirt or Bicycle. The product type decides which categories are offered when you create the product.",
          },
          { type: "img", src: img("product-types"), width: 1425, height: 674, alt: "Product Types screen" },
          { type: "h3", id: "categories", text: "Step 2: Create categories" },
          {
            type: "p",
            text: "Go to **Product Configurator → Categories** and add the categories for that product type, such as Frame, Seat or Wheels. Link each category to its product type.",
          },
          { type: "img", src: img("categories"), width: 1408, height: 700, alt: "Categories screen" },
          { type: "h3", id: "groups", text: "Step 3: Create groups" },
          {
            type: "p",
            text: "Go to **Product Configurator → Groups**. A group is one choice the customer makes, such as Color, Material or Size. Choose how the group behaves: single choice, checkbox, range slider, upload or text (see [Option types](option-types)).",
          },
          { type: "img", src: img("groups"), width: 1408, height: 671, alt: "Groups screen" },
          { type: "img", src: img("group-settings"), width: 1420, height: 406, alt: "Group type settings" },
          { type: "h3", id: "options", text: "Step 4: Add options" },
          {
            type: "p",
            text: "Inside each group, add its options (for example Red, Blue, Green in the Color group). Give each option a name, an optional price and, for 2D products, an image.",
          },
          { type: "img", src: img("options"), width: 1413, height: 668, alt: "Options list" },
          { type: "img", src: img("option-edit"), width: 1407, height: 691, alt: "Editing an option" },
          { type: "h3", id: "product", text: "Step 5: Create the product" },
          { type: "p", text: "Go to **Product Configurator → Products → Add New**, then work down the screen." },
          { type: "p", text: "Fill in **General Information**:" },
          {
            type: "table",
            head: ["Field", "What to enter"],
            rows: [
              ["Base Price", "The starting price before any option is chosen"],
              ["Product Type", "The type you created in Step 1"],
              ["Product Subtitle / Description", "A short tagline shown above the configurator"],
              ["Multi-Step Groups", "Turn on to split the groups into a guided step-by-step flow"],
              ["Frontend Display Layout", "Pick how the configurator looks (see [Layouts](layouts))"],
            ],
          },
          { type: "img", src: img("product-general-information"), width: 1406, height: 697, alt: "Product General Information panel" },
          {
            type: "list",
            items: [
              "In **Category & Taxonomy**, select the categories from Step 2. Set the **Frontend Category Label** if you want a different heading than \"Category\".",
              "In **Configurator Groups & Steps**, select the groups from Step 3. Drag the tags to set the order customers see them (or the step order in multi-step mode). Under **Group Options Display Order**, drag option badges to reorder options inside each group.",
              "Under **Configurator View Mode (2D / 3D)**, choose **2D View** or **3D View**. See [2D configurators](2d-configurators) and [3D configurators](3d-configurators).",
            ],
          },
          { type: "img", src: img("product-categories"), width: 1413, height: 681, alt: "Category & Taxonomy panel" },
          { type: "img", src: img("product-groups"), width: 1393, height: 698, alt: "Configurator Groups & Steps panel" },
          { type: "img", src: img("product-view-mode"), width: 1396, height: 634, alt: "Configurator View Mode panel" },
          { type: "h3", id: "publish", text: "Publish and add it to a page" },
          {
            type: "p",
            text: "Click **Publish**, copy the shortcode from the product screen, and paste it into a page. You can also use a page builder element (see [Page builders](page-builders)).",
          },
          { type: "p", text: "Optional shortcode attributes: `title=\"yes|no\"`, `price=\"yes|no\"`, `description=\"yes|no\"`." },
        ],
      },
      {
        slug: "layouts",
        title: "Layouts",
        summary: "Five ways to arrange the preview and the options.",
        blocks: [
          { type: "p", text: "Choose a layout per product under **Frontend Display Layout**." },
          {
            type: "table",
            head: ["Layout", "Description"],
            rows: [
              ["Default Layout", "Product preview on the left, options on the right"],
              ["Reverse Layout", "Options on the left, preview on the right"],
              ["Equal Split Layout", "Preview and options each take 50% of the width"],
              ["Popup / Slide Layout", "Full preview with a Configure button that opens a slide-in options panel"],
              ["Group Accordion", "Each group sits in a collapsible section"],
            ],
          },
          { type: "h3", id: "default", text: "Default Layout" },
          { type: "img", src: img("layout-default"), width: 1467, height: 692, alt: "Default Layout", caption: "Preview on the left, options on the right." },
          { type: "h3", id: "reverse", text: "Reverse Layout" },
          { type: "img", src: img("layout-reverse"), width: 1381, height: 692, alt: "Reverse Layout", caption: "Options on the left, preview on the right." },
          { type: "h3", id: "equal-split", text: "Equal Split Layout" },
          { type: "img", src: img("layout-equal-split"), width: 1443, height: 693, alt: "Equal Split Layout", caption: "Preview and options share the width equally." },
          { type: "h3", id: "popup-slide", text: "Popup / Slide Layout" },
          { type: "img", src: img("layout-popup-slide"), width: 1521, height: 729, alt: "Popup / Slide Layout", caption: "The options open in a slide-in panel from the right." },
          { type: "h3", id: "group-accordion", text: "Group Accordion" },
          { type: "img", src: img("layout-group-accordion"), width: 1454, height: 693, alt: "Group Accordion layout", caption: "Each group opens and closes as its own section." },
          { type: "callout", tone: "tip", text: "Turn on **Multi-Step Groups** to make customers go through the groups one at a time." },
        ],
      },
      {
        slug: "2d-configurators",
        title: "2D configurators",
        summary: "Image and canvas modes, angles and option images.",
        blocks: [
          { type: "h3", id: "render-modes", text: "Image mode and Canvas mode" },
          { type: "p", text: "Under **2D Render Mode** choose:" },
          {
            type: "list",
            items: [
              "**Image Tag (`<img>`)**: the preview switches between your option images. Simple and fast.",
              "**HTML5 Canvas (`<canvas>`)**: option images are layered together, and customers can add custom text and upload artwork. They can drag, resize and rotate both directly on the product, and use a toolbar for color, font, size, alignment, bold and italic.",
            ],
          },
          { type: "h3", id: "angles", text: "Angles / Views" },
          {
            type: "p",
            text: "Under **Product Angles / Views**, click **Add Angle** and name each view (for example Front, Back, Side). You can reorder or remove angles at any time.",
          },
          { type: "h3", id: "option-images", text: "Option images" },
          {
            type: "p",
            text: "Under **Variation & Option Images**, click **Select / Upload Images**, then map each image to its Category, Sub Group and option. Assign the angle each image belongs to. When the customer switches angle, they see the matching images and any text or artwork placed on that angle.",
          },
          { type: "img", src: img("2d-option-images"), width: 1375, height: 700, alt: "Variation & Option Images panel" },
          {
            type: "callout",
            tone: "tip",
            text: "Use images of the same size, ideally with transparent backgrounds (PNG), so layers line up perfectly.",
          },
        ],
      },
      {
        slug: "3d-configurators",
        title: "3D configurators",
        summary: "Load a GLB / glTF model and map its parts to options.",
        blocks: [
          {
            type: "steps",
            items: [
              "Set **Configurator View Mode** to **3D View**.",
              "Under **Primary 3D Model Asset**, click **Select / Upload 3D Model** and choose a `.glb` or `.gltf` file. Use the preview to check it loads.",
              "Under **3D Model Object Mappings & Default Selections**, click **Detect Objects from 3D Model**.",
              "Click **Add 3D Mapping** for each customizable part.",
            ],
          },
          { type: "img", src: img("3d-model"), width: 1078, height: 688, alt: "Primary 3D Model Asset panel" },
          { type: "h3", id: "mappings", text: "3D mappings" },
          {
            type: "table",
            head: ["Column", "Meaning"],
            rows: [
              ["3D Model Object", "The part of the model to change"],
              ["Modification Type", "Mesh / Visibility, Material / Color, or glTF Variant (Color/Finish)"],
              ["Configurator Group / Option", "The option that triggers the change"],
              ["Default", "Mark the option shown on first load"],
            ],
          },
          { type: "img", src: img("3d-object-mappings"), width: 1048, height: 655, alt: "3D Model Object Mappings panel" },
          { type: "h3", id: "viewer-settings", text: "Viewer & environment settings" },
          {
            type: "table",
            head: ["Setting", "Notes"],
            rows: [
              ["Lighting Environment Preset", "Neutral Studio is recommended"],
              ["Shadow Intensity", "0 to 2"],
              ["Exposure", "0.5 to 2 (scene brightness)"],
              ["Auto-Rotate", "Turntable animation before the customer interacts"],
              ["Poster / Fallback Image", "Shown while a heavy model is still loading"],
            ],
          },
          { type: "img", src: img("3d-viewer-settings"), width: 1065, height: 652, alt: "Viewer & Environment Settings panel" },
          {
            type: "callout",
            tone: "note",
            text: "The plugin automatically takes a snapshot of the customer's 3D design when they add to cart or send a quote request.",
          },
        ],
      },
      {
        slug: "option-types",
        title: "Option types",
        summary: "Single choice, checkboxes, sliders, uploads, text and notes.",
        blocks: [
          { type: "p", text: "When you create a group, you can choose how customers interact with it:" },
          {
            type: "table",
            head: ["Type", "Best for"],
            rows: [
              ["Single choice", "Color, material, style"],
              ["Checkbox (Multiple Selection)", "Add-ons and extras"],
              ["Dynamic Range Slider", "Custom dimensions or weight, priced per unit"],
              ["Custom Upload Image", "Customer logos or artwork, with instant preview"],
              ["Custom Text Field", "Engraving, names, short text"],
              ["Notes / Textarea", "Special instructions"],
            ],
          },
          { type: "h3", id: "range-slider", text: "Range slider settings" },
          {
            type: "table",
            head: ["Field", "Meaning"],
            rows: [
              ["Min Value / Max Value", "The allowed range"],
              ["Step", "How much each move changes the value"],
              ["Default Value", "Starting value"],
              ["Unit Label", "For example cm, in, kg"],
              ["Price per Unit", "The price is calculated automatically as the customer moves the slider"],
            ],
          },
          { type: "h3", id: "custom-text", text: "Custom text settings" },
          { type: "p", text: "Use **Input Placeholder Text** to show a hint such as \"Enter your custom text or note...\"." },
        ],
      },
    ],
  },
  {
    title: "Selling",
    pages: [
      {
        slug: "woocommerce",
        title: "WooCommerce integration",
        summary: "Send prices, selections and previews to the cart and orders.",
        blocks: [
          {
            type: "steps",
            items: [
              "Create or open the WooCommerce product you want to sell.",
              "Open your configurator product and find **Linked WooCommerce Product**.",
              "Select the WooCommerce product and save.",
            ],
          },
          { type: "p", text: "Once linked:" },
          {
            type: "list",
            items: [
              "The base price plus all option prices go into the cart automatically.",
              "The cart, checkout, order confirmation, customer emails and admin order screen show the selections, a price breakdown and the final preview image (all 2D angles included).",
              "Uploaded customer files are attached to the order.",
            ],
          },
          { type: "h3", id: "option-stock", text: "Option stock" },
          { type: "p", text: "Track inventory for individual options (for example, one fabric running low):" },
          {
            type: "steps",
            items: ["Edit the option.", "Tick **Manage Stock** and enter the **Stock Quantity**."],
          },
          {
            type: "p",
            text: "Stock reduces automatically on purchase. Customers cannot add an out-of-stock option to the cart.",
          },
          { type: "img", src: img("option-stock"), width: 937, height: 393, alt: "Manage Stock setting on an option" },
        ],
      },
      {
        slug: "customer-tools",
        title: "Share, PDF, save & wishlist",
        summary: "Toolbar actions customers can use on the configurator.",
        blocks: [
          {
            type: "p",
            text: "Turn these on or off at **Product Configurator → Settings → General Options → Toolbar Actions**:",
          },
          {
            type: "table",
            head: ["Setting", "What customers get"],
            rows: [
              [
                "Enable \"Share Configuration\"",
                "A permanent link to their exact design. Shareable by Email, WhatsApp, Facebook, LinkedIn, Reddit or copy-to-clipboard",
              ],
              ["Enable \"Download PDF\"", "A professional spec sheet with selections, measurements, itemized prices, total and preview images"],
              ["Enable \"Save and Continue\"", "A pop-up to resume the design later"],
              ["Enable Wishlist for WooCommerce Products", "Logged-in customers can save designs and edit them later"],
            ],
          },
          { type: "img", src: img("toolbar-actions"), width: 1386, height: 693, alt: "Toolbar Actions settings" },
          { type: "p", text: "The PDF supports many languages, including Cyrillic, Arabic, Hindi and CJK scripts." },
          { type: "h3", id: "wishlist", text: "Showing the wishlist" },
          {
            type: "p",
            text: "Add the shortcode `[dpcon_wishlist]` to a page (for example a My Wishlist page), or use the **Customer Wishlist** widget or element in your page builder. Customers must be logged in.",
          },
          { type: "h3", id: "currency", text: "Currency" },
          {
            type: "p",
            text: "In **Settings → General Options → Currency Settings**, pick a symbol or enter a custom one. If WooCommerce is active, its store currency is used.",
          },
        ],
      },
      {
        slug: "page-builders",
        title: "Page builders",
        summary: "Native elements for Elementor, WPBakery, Avada, Divi and Gutenberg.",
        blocks: [
          { type: "p", text: "Each builder has a native element. Drag it onto a page, choose the product, and pick a layout." },
          {
            type: "table",
            head: ["Builder", "Available elements"],
            rows: [
              ["Elementor", "WooCommerce Product Configurator widget"],
              ["WPBakery", "WooCommerce Product Configurator element"],
              ["Avada / Fusion Builder", "WooCommerce Product Configurator element"],
              ["Divi", "WooCommerce Product Configurator module (works with Divi Theme Builder)"],
              ["Gutenberg", "WooCommerce Product Configurator block (works with Full Site Editing)"],
            ],
          },
        ],
      },
      {
        slug: "quote-requests",
        title: "Quote requests and lead forms",
        summary: "Let customers send their design to you as an inquiry.",
        blocks: [
          {
            type: "steps",
            items: [
              "Go to **Product Configurator → Form Selection**.",
              "Choose your form plugin: Contact Form 7, WPForms, or the built-in Custom Form.",
              "Select the specific form to use. For the built-in option, create one under **Custom Forms**.",
              "(Optional) On a product, pick an **Assigned Inquiry Form** under **Product Form & Inquiry Integration** to override the default.",
            ],
          },
          {
            type: "p",
            text: "When a customer submits, the notification email automatically includes the product, selected options, prices, total and the preview image. The plugin adds hidden fields to your form for this, so no manual setup is needed.",
          },
          { type: "img", src: img("form-selection"), width: 1369, height: 684, alt: "Form Selection settings" },
        ],
      },
    ],
  },
  {
    title: "Customise & manage",
    pages: [
      {
        slug: "typography",
        title: "Typography and styling",
        summary: "Fonts and button colors for every part of the configurator.",
        blocks: [
          { type: "p", text: "Go to **Settings → Typography** to set the font family, weight, size and style for:" },
          {
            type: "list",
            items: [
              "Product title",
              "Section / group headings",
              "Description text",
              "Option labels and choice buttons",
              "Prices",
              "Summary panel",
              "Action buttons",
              "Form fields",
            ],
          },
          {
            type: "p",
            text: "You can also set button colors (background, text, hover, selected). Google Fonts can be used; they load from Google's servers when selected.",
          },
        ],
      },
      {
        slug: "templates-and-transfer",
        title: "Templates and moving sites",
        summary: "Demo and saved templates, duplicating, export and import.",
        blocks: [
          {
            type: "table",
            head: ["Tool", "How to use it"],
            rows: [
              [
                "Demo Templates",
                "**Product Configurator → Demo Templates → Import Demo**. Use Refresh Images or Apply Option Styles to update an imported demo",
              ],
              [
                "Save as Template",
                "On any product, use **Save as Template** in the sidebar. The template is a snapshot, so later edits to the product do not change it",
              ],
              ["Saved Templates", "Create independent new products from your templates with **Create Product**"],
              ["Duplicate as Draft", "Copy a product directly into a new draft"],
              ["Export / Import", "See below"],
            ],
          },
          { type: "h3", id: "moving-sites", text: "Moving a configuration to another site" },
          {
            type: "steps",
            items: [
              "On the source site, go to **Product Configurator → Export / Import**.",
              "Choose a scope: all products (full backup) or a single product with its groups, options, forms and images.",
              "Click **Download Backup ZIP**.",
              "On the destination site, open **Export / Import**, drag in the ZIP, and choose a strategy.",
            ],
          },
          {
            type: "list",
            items: [
              "**Merge (Recommended)**: updates matches and adds new items, leaving the rest untouched",
              "**Replace**: full backups only; replaces existing configurator data",
            ],
          },
          { type: "img", src: img("export-import"), width: 1372, height: 662, alt: "Export / Import screen" },
          { type: "callout", tone: "tip", text: "Always take a backup before using **Replace**." },
        ],
      },
      {
        slug: "analytics",
        title: "Analytics",
        summary: "Views, selections, cart adds, purchases and revenue.",
        blocks: [
          { type: "p", text: "Go to **Product Configurator → Analytics** to see:" },
          {
            type: "list",
            items: [
              "**Views**: how often the configurator loaded",
              "**Selections**: options chosen by visitors",
              "**Added to cart**: configured items added",
              "**Purchased units**: units sold",
              "**Wishlist saves**: designs saved",
              "**Product revenue** (excludes tax and shipping)",
              "A daily chart over your chosen reporting period",
            ],
          },
          { type: "p", text: "Use **Enable analytics tracking** to pause or resume collection." },
          { type: "img", src: img("analytics"), width: 1401, height: 724, alt: "Analytics dashboard" },
        ],
      },
      {
        slug: "languages",
        title: "Languages",
        summary: "Translations and multilingual sites.",
        blocks: [
          {
            type: "p",
            text: "The plugin includes translations for many languages (Spanish, French, German, Italian, Portuguese, Russian, Dutch, Japanese, Chinese, Korean, Arabic, Hindi, Turkish, Polish and more). It follows your WordPress site language.",
          },
          { type: "p", text: "It also works with GTranslate, and share and wishlist links keep the customer's language." },
        ],
      },
    ],
  },
  {
    title: "Help",
    pages: [
      {
        slug: "troubleshooting",
        title: "Troubleshooting and FAQ",
        summary: "Fixes for the most common problems.",
        blocks: [
          {
            type: "faq",
            items: [
              {
                q: "The Pro plugin won't activate.",
                a: "Install and activate the free **Deviser Smart Product Configurator** plugin first.",
              },
              {
                q: "My 3D model does not show.",
                a: "Use a `.glb` or `.gltf` file, set the product to **3D View**, and confirm the model previews in the admin screen. Very large files may need a **Poster / Fallback Image**.",
              },
              {
                q: "Prices are not reaching the cart.",
                a: "Check that WooCommerce is active and the configurator product is linked under **Linked WooCommerce Product**.",
              },
              {
                q: "The quote email has no configuration details.",
                a: "Confirm a form plugin is selected under **Form Selection** and that the form is displayed on the page with the configurator.",
              },
              {
                q: "The Share, PDF or Wishlist buttons are missing.",
                a: "Enable them in **Settings → General Options → Toolbar Actions**. Wishlist also requires WooCommerce and a logged-in customer.",
              },
              {
                q: "Images do not line up in canvas mode.",
                a: "Use images with identical dimensions and transparent backgrounds.",
              },
              {
                q: "Which 3D formats are supported?",
                a: "`.glb` and `.gltf`. The plugin enables these uploads in the Media Library.",
              },
            ],
          },
        ],
      },
      {
        slug: "privacy",
        title: "Privacy and external services",
        summary: "The only two cases where the plugin contacts outside services.",
        blocks: [
          { type: "p", text: "The plugin only contacts outside services in two cases:" },
          {
            type: "list",
            items: [
              "**Google Fonts**, when you select a Google font in typography settings (sends standard browser request data only)",
              "**Social sharing sites**, only when a customer clicks a share button (sends the public configuration link and product title)",
            ],
          },
          { type: "callout", tone: "note", text: "No personal data or configuration data is sent to Deviser." },
        ],
      },
    ],
  },
];

/** Every page in reading order, with the title of the section it belongs to. */
export const docPages = docSections.flatMap((section) => section.pages.map((page) => ({ ...page, section: section.title })));

export const docPath = (slug: string) => `${DOCS_PATH}/${slug}`;
