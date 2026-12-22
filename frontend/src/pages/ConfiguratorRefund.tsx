import "./storeStyles";
import PolicyPage, { Email, List, PageLink, SubHeading, Table, Text, type PolicySection } from "../components/Configurator/policies/PolicyPage";
import PolicyContact from "../components/Configurator/policies/PolicyContact";
import { REFUND_PATH, TERMS_PATH } from "../components/Configurator/policies/policyPaths";

// /products/smart-product-configurator/refund-policy
// The agency website's own refund policy is separate (pages/RefundPolicy.tsx).

const sections: PolicySection[] = [
  {
    id: "plans",
    title: "Which Plans Are Covered",
    body: (
      <>
        <Text>This policy is for the Smart Product Configurator plugin only.</Text>
        <Table
          caption="Refund rule for each Configurator plan"
          head={["Plan", "Refund Window", "What to Know"]}
          rows={[
            ["Free", "Not applicable", "The Free plan costs nothing"],
            ["Pro, Pro Plus and Pro Max", "30 days of purchase", "Any reason; your licence ends when the refund is made"],
            ["Custom", "As written in your quote", "Priced for your project (see section 3)"],
          ]}
        />
      </>
    ),
  },
  {
    id: "guarantee",
    title: "30-Day Money-Back Guarantee",
    body: (
      <>
        <Text>
          If you buy a Pro, Pro Plus or Pro Max plan and it isn’t right for you, ask for a refund within 30 days of the purchase date and we will refund the price
          you paid for the plan.
        </Text>
        <List
          items={[
            "You don’t have to give a reason, although telling us what went wrong helps us fix it.",
            "If something isn’t working, our support team is happy to help first. This is optional and doesn’t affect your right to a refund.",
            "Once the refund is made, your licence ends. Please deactivate the Pro plugin and remove it from your websites.",
            "You can keep using the Free plugin after a refund.",
          ]}
        />
      </>
    ),
  },
  {
    id: "custom",
    title: "Custom Plan",
    body: (
      <Text>
        A Custom plan can include work made just for you, such as custom integrations, 3D models, setup and training. Your written quote sets the refund terms, so
        please check them before you accept it. If the quote doesn’t mention refunds, we will refund any part of the work that we haven’t started.
      </Text>
    ),
  },
  {
    id: "third-party",
    title: "Costs Paid to Other Companies",
    body: <Text>We can’t refund money you paid to others, such as your hosting company, domain provider, or the makers of other themes and plugins.</Text>,
  },
  {
    id: "our-fault",
    title: "If Something Goes Wrong on Our Side",
    body: (
      <>
        <Text>Contact us, even after 30 days, if:</Text>
        <List
          items={[
            "You were charged twice, or charged the wrong amount: we will refund the extra amount",
            "You paid but didn’t receive your licence or download, and we can’t deliver it: we will refund the order",
          ]}
        />
        <Text>Nothing in this policy takes away rights you have under consumer law.</Text>
      </>
    ),
  },
  {
    id: "how-to-ask",
    title: "How to Ask for a Refund",
    body: (
      <>
        <Text>
          Email <Email address="support@technodeviser.com" /> from the address you used to buy, or use the <PageLink to="/products/support">support form</PageLink>.
          Please include:
        </Text>
        <List
          items={[
            <>Your order ID, which you’ll find in <PageLink to="/account/dashboard">your account</PageLink></>,
            "The plan you bought",
            "The reason, if you’d like to share it",
          ]}
        />
        <Text>The date we receive your email or form is the date we use for the 30 days.</Text>
      </>
    ),
  },
  {
    id: "timing",
    title: "How and When You Are Paid",
    body: (
      <Text>
        We send approved refunds within 14 business days, to the payment method you used to buy, unless we agree something else with you in writing. Your bank or
        card company may need a few more days to show the money in your account.
      </Text>
    ),
  },
  {
    id: "stopping",
    title: "Stopping Your Plan",
    body: (
      <>
        <Text>Plans don’t renew automatically. If you decide to stop, there is nothing to cancel: simply don’t renew.</Text>
        <SubHeading>If You Disagree with a Refund Decision</SubHeading>
        <Text>
          Reply to our email and ask us to look again. Our <PageLink to={TERMS_PATH}>Terms &amp; Conditions</PageLink> explain which law and courts apply.
        </Text>
      </>
    ),
  },
  { id: "contact", title: "Contact Us", body: <PolicyContact lead="If any part of this policy is unclear, please ask us before you buy." /> },
];

export default function ConfiguratorRefund() {
  return (
    <PolicyPage
      path={REFUND_PATH}
      title="Refund Policy"
      intro="When you can get your money back for a Smart Product Configurator plan, how to ask, and how long it takes."
      updated="22 December 2026"
      keyPoints={[
        { title: "30-Day Guarantee", text: "Pro, Pro Plus and Pro Max plans can be refunded within 30 days of purchase." },
        { title: "No Reason Needed", text: "Email us your order ID and we’ll take it from there." },
        { title: "Paid Within 14 Business Days", text: "Refunds go back to the payment method you used." },
        { title: "No Automatic Renewals", text: "Your plan only renews when you choose to renew it." },
      ]}
      sections={sections}
    />
  );
}
