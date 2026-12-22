import { Email, List, Text } from "./PolicyPage";

/** Contact details at the end of every Configurator policy page. */
export default function PolicyContact({ lead }: { lead: string }) {
  return (
    <>
      <Text>{lead}</Text>
      <List
        items={[
          <>General questions: <Email address="info@technodeviser.com" /></>,
          <>Product support: <Email address="support@technodeviser.com" /></>,
          <>Phone: <a href="tel:+918699449777" className="font-medium text-[#B94E12] underline underline-offset-[3px]">+91 86994 49777</a> (Monday to Friday, 9:30am to 6:30pm IST)</>,
          <>Office: Techno Deviser, Sector 75, Industrial Area Phase 8-A, Sahibzada Ajit Singh Nagar (Mohali), Punjab 140307, India</>,
        ]}
      />
    </>
  );
}
