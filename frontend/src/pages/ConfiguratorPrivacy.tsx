import "./storeStyles";
import PolicyPage, { Email, List, PageLink, SubHeading, Table, Text, type PolicySection } from "../components/Configurator/policies/PolicyPage";
import PolicyContact from "../components/Configurator/policies/PolicyContact";
import { PRIVACY_PATH } from "../components/Configurator/policies/policyPaths";
import { docPath } from "../components/Configurator/docs/configuratorDocs.data";

// /products/smart-product-configurator/privacy-policy
// The agency website's own privacy policy is separate (pages/PrivacyPolicy.tsx).

const sections: PolicySection[] = [
  {
    id: "scope",
    title: "What This Policy Covers",
    body: (
      <Text>
        This policy explains how Techno Deviser, based in Mohali, Punjab, India, handles personal information for the Smart Product Configurator: when you use the
        plugin, visit its pages on this website, buy a plan or ask for help.
      </Text>
    ),
  },
  {
    id: "plugin",
    title: "Data in the Plugin on Your Website",
    body: (
      <>
        <Text>
          The plugin runs on your own WordPress website. Your product setups, and what shoppers choose, type or upload, stay on your website.{" "}
          <strong>The plugin doesn’t send personal or configuration data to us.</strong>
        </Text>
        <SubHeading>When the Plugin Contacts Outside Services</SubHeading>
        <List
          items={[
            "Google Fonts, if you choose a Google font in the typography settings. This sends standard browser request data.",
            "Social media sites, only when a shopper clicks a share button. This sends the public configuration link and product title.",
          ]}
        />
        <Text>
          Tools you connect yourself, such as WooCommerce, payment gateways and form plugins, handle data under their own policies. The{" "}
          <PageLink to={docPath("privacy")}>plugin’s privacy guide</PageLink> has more detail.
        </Text>
        <SubHeading>What You Need to Tell Your Shoppers</SubHeading>
        <Text>
          You control the information that shoppers give on your website, including inquiry forms, uploaded images and saved designs. Mention it in your own privacy
          policy and delete it when you no longer need it.
        </Text>
      </>
    ),
  },
  {
    id: "collect",
    title: "Information We Collect on This Website",
    body: (
      <>
        <Table
          caption="Information we collect and when"
          head={["When You…", "We Collect"]}
          rows={[
            ["Create an Account", "Name, email, mobile number, business name and email, password, and your GSTIN if you add one"],
            ["Sign in with Google or Facebook", "Basic profile details they share with us, such as your name and email. We never see your Google or Facebook password"],
            ["Buy or Renew a Plan", "The plan, amount, order and payment IDs, invoices, and your licence keys and their status"],
            ["Ask for a Custom Plan Quote", "Name, email, company, website, number of websites, budget and what you need"],
            ["Contact Support", "Name, email, phone number if you give it, and your message"],
          ]}
        />
        <Text>
          Like most websites, ours also receives your IP address and basic browser and device details when you visit. We use your IP address to work out your
          country, so that we can show prices in rupees or dollars.
        </Text>
      </>
    ),
  },
  {
    id: "use",
    title: "How We Use It",
    body: (
      <>
        <List
          items={[
            "To run your account, take payment, and provide your licence, download and invoices",
            "To answer questions, give support and prepare quotes",
            "To tell you about your order, licence or important plugin changes",
            "To prevent fraud and licence misuse, and keep our website secure",
            "To meet tax, accounting and other legal duties",
          ]}
        />
        <Text>We don’t sell your personal information.</Text>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Payments and Who We Share It With",
    body: (
      <>
        <Text>
          Razorpay handles payments, including PayPal payments where offered. You enter your card, UPI or bank details with them, not with us. We receive only the
          result: the payment ID, amount and whether it went through.
        </Text>
        <Table
          caption="Companies that receive information"
          head={["Who", "Why"]}
          rows={[
            ["Razorpay (and PayPal, if you choose it)", "To take payments and make refunds"],
            ["Google and Facebook", "To sign you in, if you choose those buttons"],
            ["IPinfo", "To find the country for your IP address, so we can show the right currency"],
            ["Google Fonts", "To load the fonts on this website, which sends your IP address to Google"],
            ["Hosting and Email Providers", "To run our website, store data and deliver messages"],
          ]}
        />
        <Text>
          We may also share information when the law requires it, to protect our rights or someone’s safety, or with a new owner if our business is sold or merged.
          Some of these companies work outside India, so your information may be handled in other countries.
        </Text>
      </>
    ),
  },
  {
    id: "support-access",
    title: "When We Work on Your Website",
    body: (
      <Text>
        If you ask us to set up or fix the plugin, our team may see information on your website while doing it. We use it only for that work. We recommend giving us
        a separate login, then removing it when the work is done.
      </Text>
    ),
  },
  {
    id: "demo",
    title: "The Live Demo",
    body: <Text>Anyone can use the demo, so please don’t enter real personal information or upload private images in it.</Text>,
  },
  {
    id: "cookies",
    title: "Cookies and Browser Storage",
    body: (
      <>
        <Text>
          This website uses your browser’s storage to keep you signed in and to remember the plan you were adding to your cart while you sign in. It doesn’t use
          advertising cookies or analytics trackers.
        </Text>
        <Text>
          Razorpay, Google and Facebook may set their own cookies when you use their checkout or sign-in buttons. You can block cookies and storage in your browser,
          but signing in and checkout may then stop working.
        </Text>
      </>
    ),
  },
  {
    id: "retention",
    title: "How Long We Keep It",
    body: (
      <List
        items={[
          "Account and licence details: for as long as you have an account or an active licence.",
          "Orders and invoices: for as long as tax and accounting law requires.",
          "Quotes and support requests: for as long as we need them to help you and follow up.",
        ]}
      />
    ),
  },
  {
    id: "security",
    title: "How We Protect It",
    body: (
      <Text>
        Our website uses an encrypted (HTTPS) connection, and we limit access to people who need the information for their work. No system is completely secure, so
        please use a strong password that you don’t use elsewhere. If a breach affects your information, we will tell you and the authorities as the law requires.
      </Text>
    ),
  },
  {
    id: "rights",
    title: "Your Choices and Rights",
    body: (
      <>
        <List
          items={[
            "See the information we hold about you, and get a copy.",
            <>Correct it. You can change some details yourself in <PageLink to="/account/dashboard">your account</PageLink>.</>,
            "Ask us to delete it. We may have to keep some records, such as invoices, and will tell you if so.",
            "Stop marketing emails, withdraw a consent you gave us, or complain about how we handled your information.",
          ]}
        />
        <Text>
          Email <Email address="info@technodeviser.com" /> to use any of these. We may ask you to confirm who you are first. If you aren’t satisfied with our
          answer, you can complain to the data protection authority where you live.
        </Text>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <Text>
        The plugin is a business tool and isn’t meant for children. Accounts and purchases are for people aged 18 or over, or a parent or guardian acting for them.
        If you think a child has given us personal information, tell us and we will delete it.
      </Text>
    ),
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    body: <Text>We will update this page when the way we handle information changes. The date at the top shows the latest version.</Text>,
  },
  { id: "contact", title: "Contact Us", body: <PolicyContact lead="For privacy questions or complaints, contact us:" /> },
];

export default function ConfiguratorPrivacy() {
  return (
    <PolicyPage
      path={PRIVACY_PATH}
      title="Privacy Policy"
      intro="What the Smart Product Configurator and its website do with personal information, and the choices you have."
      updated="22 December 2026"
      keyPoints={[
        { title: "Shopper Data Stays with You", text: "The plugin runs on your website and doesn’t send personal data to us." },
        { title: "We Don’t Sell Your Data", text: "We use it to run your account, plan and support." },
        { title: "We Don’t See Your Card Details", text: "Payments are handled by Razorpay. We only get the result." },
        { title: "No Ad or Analytics Trackers", text: "This website only stores what it needs for sign-in and your cart." },
      ]}
      sections={sections}
    />
  );
}
