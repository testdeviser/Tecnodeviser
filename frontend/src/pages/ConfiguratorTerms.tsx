import "./storeStyles";
import PolicyPage, { List, PageLink, SubHeading, Table, Text, type PolicySection } from "../components/Configurator/policies/PolicyPage";
import PolicyContact from "../components/Configurator/policies/PolicyContact";
import { PRIVACY_PATH, REFUND_PATH, TERMS_PATH } from "../components/Configurator/policies/policyPaths";
import { DOCS_PATH } from "../components/Configurator/docs/configuratorDocs.data";

// /products/smart-product-configurator/terms-and-conditions
// The agency website's own terms are separate (pages/TermsandConditions.tsx).

const sections: PolicySection[] = [
  {
    id: "about",
    title: "About These Terms",
    body: (
      <>
        <Text>
          These terms are an agreement between you and Techno Deviser, based in Mohali, Punjab, India (“we”, “us”, “our”). They apply when you download, buy or use
          the Smart Product Configurator plugin (“the plugin”). By doing so, you accept these terms along with our{" "}
          <PageLink to={REFUND_PATH}>Refund Policy</PageLink> and <PageLink to={PRIVACY_PATH}>Privacy Policy</PageLink>.
        </Text>
        <Text>
          If you are acting for a business, you confirm that you are allowed to accept these terms for it. If you have a written Custom plan quote from us and it
          says something different, the quote applies.
        </Text>
      </>
    ),
  },
  {
    id: "plugin",
    title: "What the Plugin Does",
    body: (
      <>
        <Text>
          The plugin adds a 2D and 3D product configurator to your WordPress website. Shoppers can choose options such as colours, materials and parts, see the
          price change, and then buy through WooCommerce or send an inquiry.
        </Text>
        <List
          items={[
            "You need your own WordPress website and hosting. Cart and checkout features also need WooCommerce.",
            "The Pro plugin works alongside the Free plugin, so both must be installed and active.",
            <>Features depend on your plan. The pricing section lists what each plan includes, and the <PageLink to={DOCS_PATH}>documentation</PageLink> explains how to use them.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: "licence",
    title: "Your Licence",
    body: (
      <>
        <Text>When you buy a plan you buy a licence to use the plugin. We continue to own the plugin itself. Your plan sets how many websites you can use it on and for how long:</Text>
        <Table
          caption="Licence limits for each Configurator plan"
          head={["Plan", "Websites", "Licence Period", "Updates & Support"]}
          rows={[
            ["Free", "1", "365 days", "Basic updates"],
            ["Pro", "1", "365 days", "1 year"],
            ["Pro Plus", "Up to 3", "365 days", "1 year"],
            ["Pro Max", "Up to 10", "365 days", "1 year"],
            ["Custom", "As agreed in your quote", "As agreed in your quote", "As agreed in your quote"],
          ]}
        />
        <SubHeading>You May</SubHeading>
        <List
          items={[
            "Use the plugin on your own websites or your clients’ websites, up to your plan’s limit",
            "Change its settings and styling to suit each website",
            "Keep a backup, and use a private test copy of your website",
          ]}
        />
        <SubHeading>You May Not</SubHeading>
        <List
          items={[
            "Resell, share, publish or give away the Pro plugin or your licence key",
            "Use the Pro plugin on more websites than your plan allows",
            "Remove or get around the licence checks",
          ]}
        />
        <Text>
          Some parts are covered by open-source licences, including the Free plugin on WordPress.org. Nothing in these terms limits the rights those licences give
          you.
        </Text>
      </>
    ),
  },
  {
    id: "account",
    title: "Your Account and Licence Key",
    body: (
      <List
        items={[
          "You need a Techno Deviser account to buy a paid plan. You must be at least 18, or have a parent or guardian buy for you.",
          "Give us correct details and keep them up to date, including your GSTIN if you want it on your invoice.",
          "Keep your password and licence key private. Tell us straight away if you think someone else has used them.",
        ]}
      />
    ),
  },
  {
    id: "payment",
    title: "Prices and Payment",
    body: (
      <List
        items={[
          "Prices are shown in Indian rupees or US dollars, depending on your location. Any GST that applies is shown at checkout before you pay.",
          "Online payments are processed by Razorpay, under its own terms.",
          "Your licence and download are available in your account once your payment is confirmed.",
          "We may change our prices at any time. A change doesn’t affect a plan you have already paid for.",
          "If a price was clearly shown by mistake, we may cancel the order and refund you in full.",
        ]}
      />
    ),
  },
  {
    id: "renewals",
    title: "Renewals, Updates and Support",
    body: (
      <>
        <List
          items={[
            <>Plans don’t renew automatically. You can renew from <PageLink to="/account/dashboard">your account</PageLink> at the price shown at that time.</>,
            "Pro, Pro Plus and Pro Max include 1 year of updates and support. Renew to keep receiving them.",
            "Please keep the plugin, WordPress and WooCommerce up to date, and back up your website before you update.",
          ]}
        />
        <Text>
          Support covers questions about the plugin and faults in it. It doesn’t cover new features, custom code, or problems caused by your hosting, theme, other
          plugins or your own changes, but we can quote for that work.
        </Text>
      </>
    ),
  },
  {
    id: "custom",
    title: "Custom Plan",
    body: (
      <Text>
        A Custom plan can include more than 10 websites, custom integrations, 3D models, setup and training. Work starts once you accept our written quote. Any
        dates are estimates and depend on you giving us the files and access we need. Anything outside the quote is priced separately.
      </Text>
    ),
  },
  {
    id: "your-responsibilities",
    title: "Your Website and Content",
    body: (
      <>
        <Text>You are responsible for the website you use the plugin on. This includes:</Text>
        <List
          items={[
            "Your product images, 3D models, options and prices, and having the right to use them",
            "Checking that prices, options and stock are set up correctly before you start selling",
            "Your orders, deliveries, refunds and dealings with shoppers",
            "The text, logos and images that shoppers upload through the configurator",
            "Your own terms and privacy policy, and following the laws that apply to you",
          ]}
        />
        <Text>You must not use the plugin for anything illegal, fraudulent or harmful.</Text>
      </>
    ),
  },
  {
    id: "third-parties",
    title: "Other Software and Services",
    body: (
      <Text>
        The plugin works with software made by others, such as WordPress, WooCommerce, Elementor, WPBakery, Avada, Divi, Contact Form 7 and WPForms. Their own
        terms and prices apply, and they may change in ways that affect the plugin. We aren’t responsible for their software.
      </Text>
    ),
  },
  {
    id: "refunds",
    title: "Refunds",
    body: (
      <Text>
        Pro, Pro Plus and Pro Max plans have a 30-day money-back guarantee. The <PageLink to={REFUND_PATH}>Refund Policy</PageLink> has the full rules.
      </Text>
    ),
  },
  {
    id: "liability",
    title: "Warranties and Our Liability",
    body: (
      <>
        <Text>
          We work to keep the plugin reliable and to fix faults that you report. We can’t promise that it will always be free of errors, work with every theme,
          plugin, server or 3D model, or increase your sales. Please try the demo or the Free plan first to check that it suits you.
        </Text>
        <Text>
          As far as the law allows, we aren’t liable for lost profit, lost data or other indirect losses, and our total liability for a claim is limited to what
          you paid us for the plan it concerns. Nothing in these terms limits liability, or takes away consumer rights, where the law doesn’t allow it.
        </Text>
      </>
    ),
  },
  {
    id: "ending",
    title: "Ending Your Licence",
    body: (
      <Text>
        You can stop using the plugin at any time. We may suspend or end your licence if you seriously break these terms, for example by sharing your licence key
        or paying fraudulently. Where we can, we will tell you first and give you a chance to put it right.
      </Text>
    ),
  },
  {
    id: "law",
    title: "Law and Disputes",
    body: (
      <Text>
        Indian law applies to these terms, and the courts in Mohali, Punjab have exclusive jurisdiction, unless the consumer law where you live says otherwise.
        Please contact us first, as most problems can be solved quickly by talking.
      </Text>
    ),
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    body: <Text>We may update these terms as the plugin changes. The date at the top shows the latest version. The version in place when you bought or renewed your plan applies to that plan.</Text>,
  },
  { id: "contact", title: "Contact Us", body: <PolicyContact lead="If you have a question about these terms, get in touch:" /> },
];

export default function ConfiguratorTerms() {
  return (
    <PolicyPage
      path={TERMS_PATH}
      title="Terms & Conditions"
      intro="The rules for buying and using the Smart Product Configurator plugin, including what your licence allows."
      updated="22 December 2026"
      keyPoints={[
        { title: "One Licence, Set Websites", text: "Pro covers 1 website, Pro Plus up to 3 and Pro Max up to 10." },
        { title: "1 Year of Updates and Support", text: "Included with Pro, Pro Plus and Pro Max." },
        { title: "No Automatic Renewals", text: "You decide when to renew, at the price shown at that time." },
        { title: "Don’t Resell or Share It", text: "The Pro plugin and your licence key are for you and your allowed websites only." },
      ]}
      sections={sections}
    />
  );
}
