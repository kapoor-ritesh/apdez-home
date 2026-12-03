import type { ReactElement, ReactNode } from "react";

/* Apdez Privacy Policy — same dark AI / liquid-glass theme as ApdezLanding.
   Plain elements only (no hooks, no shadcn), so it works as a server or client component.
   Usage (Next.js App Router): app/privacy/page.jsx
     import PrivacyPolicy from "@/components/PrivacyPolicy";
     export default function Page() { return <PrivacyPolicy />; }            */

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&family=DM+Sans:wght@400;500&display=swap');
.apz{--bg:#04050d;--ink:#eef0ff;--mute:#9aa0c3;--v:#8b6bff;--c:#37d6f5;--p:#ff6fb5;
  font-family:'DM Sans',system-ui,sans-serif;background:var(--bg);color:var(--ink);min-height:100vh;position:relative;overflow-x:hidden}
.apz h1,.apz h2,.apz h3,.apz h4,.apz .disp{font-family:'Bricolage Grotesque',system-ui,sans-serif;letter-spacing:-.02em}
.apz .bgfx{position:fixed;inset:0;z-index:0;pointer-events:none;
  background:radial-gradient(1200px 600px at 80% -10%,#1a1450 0%,transparent 60%),radial-gradient(900px 500px at -10% 40%,#0b2a3d 0%,transparent 60%)}
.apz .blob{position:absolute;border-radius:50%;filter:blur(70px);opacity:.5;animation:drift 22s ease-in-out infinite alternate}
.apz .b1{width:420px;height:420px;background:var(--v);top:4%;left:60%}
.apz .b2{width:340px;height:340px;background:var(--c);top:50%;left:-6%;animation-delay:-8s;opacity:.3}
@keyframes drift{to{transform:translate(60px,-50px) scale(1.15)}}
.apz .glass{position:relative;background:linear-gradient(135deg,rgba(255,255,255,.10),rgba(255,255,255,.03));
  border:1px solid rgba(255,255,255,.14);border-radius:28px;color:var(--ink);
  backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.35),inset 0 -1px 0 rgba(255,255,255,.05),0 20px 50px -20px rgba(0,0,0,.7)}
.apz .mute{color:var(--mute)}
.apz .grad{background:linear-gradient(100deg,#fff 10%,#c9b8ff 45%,var(--c) 90%);-webkit-background-clip:text;background-clip:text;color:transparent}
.apz .pp p{margin:.9rem 0;line-height:1.75;color:#d2d6f0}
.apz .pp ul{list-style:disc;padding-left:1.4rem;margin:.9rem 0}
.apz .pp ul ul{list-style:circle;margin:.4rem 0}
.apz .pp li{margin:.45rem 0;line-height:1.7;color:#d2d6f0;padding-left:.2rem}
.apz .pp li>p{margin:.3rem 0}
.apz .pp a{color:var(--c);text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}
.apz .pp strong{color:#fff;font-weight:600}
.apz .pp h2{font-size:1.9rem;font-weight:600;margin:3.2rem 0 .6rem;scroll-margin-top:6rem;color:#fff}
.apz .pp h3{font-size:1.35rem;font-weight:600;margin:2.2rem 0 .4rem;scroll-margin-top:6rem;color:#fff}
.apz .pp h4{font-size:1.1rem;font-weight:600;margin:1.6rem 0 .3rem;scroll-margin-top:6rem;color:#fff}
.apz .pp .anchor{margin-left:.5rem;color:var(--mute);text-decoration:none;opacity:0;transition:opacity .2s}
.apz .pp :is(h2,h3,h4):hover .anchor,.apz .pp .anchor:focus-visible{opacity:1}
.apz .toc ul{list-style:none;padding-left:.9rem;margin:0}
.apz .toc>ul{padding-left:0}
.apz .toc a{display:block;padding:.28rem 0;font-size:.875rem;color:var(--mute);text-decoration:none}
.apz .toc a:hover{color:#fff}
.apz a:focus-visible{outline:2px solid var(--c);outline-offset:2px;border-radius:4px}
@media (prefers-reduced-motion:reduce){.apz .blob{animation:none}}
`;

/* table of contents: [id, label, children?] */
type TocItem = [string, string, TocItem[]?];

const toc: TocItem[] = [
  ["interpretation-and-definitions", "1. Interpretation and Definitions"],
  ["collecting-and-using-your-personal-information", "2. Collecting and Using Your Personal Information", [
    ["types-of-data-collected", "2.1 Types of Data Collected", [
      ["personal-data", "2.1.1 Personal Data"],
      ["usage-data", "2.1.2 Usage Data"],
      ["tracking-technologies-and-cookies", "2.1.3 Tracking Technologies and Cookies"],
    ]],
    ["use-of-your-personal-data", "2.2 Use of Your Personal Data"],
    ["retention-of-your-personal-data", "2.3 Retention of Your Personal Data"],
    ["transfer-of-your-personal-data", "2.4 Transfer of Your Personal Data"],
    ["delete-your-personal-data", "2.5 Delete Your Personal Data"],
    ["disclosure-of-your-personal-data", "2.6 Disclosure of Your Personal Data", [
      ["business-transactions", "2.6.1 Business Transactions"],
      ["law-enforcement", "2.6.2 Law Enforcement"],
      ["other-legal-requirements", "2.6.3 Other Legal Requirements"],
    ]],
    ["security-of-your-personal-data", "2.7 Security of Your Personal Data"],
  ]],
  ["your-us-state-privacy-rights", "3. Your US State Privacy Rights", [
    ["personal-data-we-process-and-share", "3.1 Personal Data We Process and Share"],
    ["your-rights-under-the-us-state-privacy-laws", "3.2 Your Rights under the US State Privacy Laws"],
    ["sale-of-personal-data-and-targeted-advertising", "3.3 Sale of Personal Data and Targeted Advertising"],
    ["exercising-your-rights", "3.4 Exercising Your Rights"],
    ["appeals", "3.5 Appeals"],
  ]],
  ["do-not-track-policy-as-required-by-california-online-privacy-protection-act-caloppa", "4. “Do Not Track” Policy as Required by California Online Privacy Protection Act (CalOPPA)"],
  ["children-s-and-minors-privacy", "5. Children’s and Minors’ Privacy"],
  ["links-to-other-websites", "6. Links to Other Websites"],
  ["changes-to-this-privacy-policy", "7. Changes to this Privacy Policy"],
  ["contact-us", "8. Contact Us"],
];

const Toc = ({ items }: { items: TocItem[] }): ReactElement => (
  <ul>
    {items.map(([id, label, kids]) => (
      <li key={id}>
        <a href={`#${id}`}>{label}</a>
        {kids && <Toc items={kids} />}
      </li>
    ))}
  </ul>
);

const Anchor = ({ id }: { id: string }) => <a className="anchor" href={`#${id}`} aria-label="Link to this section">#</a>;
const H2 = ({ id, children }: { id: string; children: ReactNode }) => <h2 id={id}>{children}<Anchor id={id} /></h2>;
const H3 = ({ id, children }: { id: string; children: ReactNode }) => <h3 id={id}>{children}<Anchor id={id} /></h3>;
const H4 = ({ id, children }: { id: string; children: ReactNode }) => <h4 id={id}>{children}<Anchor id={id} /></h4>;

const definitions: string[][] = [
  ["Account", "means a unique account created for You to access Our Service or parts of Our Service."],
  ["Affiliate", "means an entity that controls, is controlled by, or is under common control with a party, where “control” means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority."],
  ["Company", "(referred to as either “the Company”, “We”, “Us” or “Our” in this Privacy Policy) refers to Apdez, India."],
  ["Cookies", "are small files that are placed on Your computer, mobile device or any other device by a website, containing the details of Your browsing history on that website, among its many uses."],
  ["Country/State", "refers to: Delhi, India."],
  ["Device", "means any device that can access the Service, such as a computer, a cell phone or a digital tablet."],
  ["Do Not Track", "(DNT) is a concept that has been promoted by U.S. regulatory authorities, in particular the U.S. Federal Trade Commission (FTC), for the Internet industry to develop and implement a mechanism for allowing Internet users to control the tracking of their online activities across websites."],
  ["Personal Data", "(or “Personal Information”) is any information that relates to an identified or identifiable individual.", "We use “Personal Data” and “Personal Information” interchangeably unless a law uses a specific term."],
  ["Service", "refers to the Website."],
  ["Service Provider", "means any natural or legal person who processes the data on behalf of the Company. It refers to third-party companies or individuals employed by the Company to facilitate the Service, to provide the Service on behalf of the Company, to perform services related to the Service or to assist the Company in analysing how the Service is used."],
  ["US State Privacy Laws", "refers to the comprehensive consumer privacy laws of US states other than California, such as the Virginia Consumer Data Protection Act, the Colorado Privacy Act and the Texas Data Privacy and Security Act."],
  ["Usage Data", "refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself (for example, the duration of a page visit)."],
  ["User", "means any individual who accesses or uses the Service."],
];

const cookies: [string, string, string][] = [
  ["Necessary / Essential Cookies", "Session Cookies", "These Cookies are essential to provide You with services available through the Website and to enable You to use some of its features. They help to authenticate users and prevent fraudulent use of user accounts. Without these Cookies, the services that You have asked for cannot be provided, and We only use these Cookies to provide You with those services."],
  ["Cookies Policy / Notice Acceptance Cookies", "Persistent Cookies", "These Cookies identify whether users have accepted the use of cookies on the Website and record the consent choices You have made, so that We can honour those choices on future visits."],
  ["Functionality Cookies", "Persistent Cookies", "These Cookies allow Us to remember choices You make when You use the Website, such as remembering Your Account login details or language preference. The purpose of these Cookies is to provide You with a more personal experience and to avoid You having to re-enter Your preferences every time You use the Website."],
];

export default function PrivacyPolicy() {
  return (
    <div className="apz dark">
      <style>{css}</style>
      <div className="bgfx" aria-hidden="true"><i className="blob b1" /><i className="blob b2" /></div>

      {/* nav */}
      <header className="sticky top-3 z-50 mx-auto mt-3 max-w-6xl px-5">
        <div className="glass flex items-center justify-between px-5 py-3" style={{ borderRadius: 999 }}>
          <a href="/" className="disp text-xl font-extrabold">apdez<span style={{ color: "var(--c)" }}>.</span></a>
          <a href="/" className="mute text-sm hover:text-white">← Back to home</a>
        </div>
      </header>

      <main className="relative z-10 mx-auto grid max-w-6xl gap-10 px-5 pb-20 pt-14 lg:grid-cols-[17rem_1fr]">
        {/* sticky contents (desktop) */}
        <aside className="hidden lg:block">
          <nav className="glass toc sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto p-5" aria-label="Contents" style={{ borderRadius: 24 }}>
            <p className="disp mb-3 text-base font-semibold">Contents</p>
            <Toc items={toc} />
          </nav>
        </aside>

        <article className="glass pp p-6 md:p-12" style={{ borderRadius: 36 }}>
          <h1 className="grad text-4xl font-extrabold md:text-6xl">Privacy Policy</h1>
          <p className="mute">Last updated: <time dateTime="2026-12-03">3 December 2026</time></p>
          <p>This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.</p>
          <p>We use Your Personal Data to provide and improve the Service. We collect, use, and disclose Your information as described in this Privacy Policy and, where required by applicable law, only where We have a valid legal basis to do so, including Your consent (where consent is required). This Privacy Policy has been created with the help of the <a href="https://www.termsfeed.com/privacy-policy-generator/" target="_blank" rel="noopener noreferrer">Privacy Policy Generator</a>.</p>

          {/* contents (mobile / inline) */}
          <h2 id="contents">Contents</h2>
          <nav className="toc lg:hidden" aria-label="Contents"><Toc items={toc} /></nav>

          <H2 id="interpretation-and-definitions">1. Interpretation and Definitions</H2>
          <h3>Interpretation</h3>
          <p>The words whose initial letters are capitalised have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.</p>
          <h3>Definitions</h3>
          <p>For the purposes of this Privacy Policy:</p>
          <ul>
            {definitions.map(([term, text, extra]) => (
              <li key={term}>
                <p><strong>{term}</strong> {text}</p>
                {extra && <p>{extra}</p>}
              </li>
            ))}
            <li><p><strong>Website</strong> refers to https://apdez.com, accessible from <a href="https://apdez.com" rel="external nofollow noopener" target="_blank">https://apdez.com</a>.</p></li>
            <li><p><strong>You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.</p></li>
          </ul>

          <H2 id="collecting-and-using-your-personal-information">2. Collecting and Using Your Personal Information</H2>
          <H3 id="types-of-data-collected">2.1 Types of Data Collected</H3>
          <H4 id="personal-data">2.1.1 Personal Data</H4>
          <p>While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to:</p>
          <ul>
            <li>Email address</li>
            <li>First name and last name</li>
            <li>Phone number</li>
            <li>Address, State, Province, ZIP/Postal code, City</li>
            <li>Username</li>
            <li>Approximate location, such as city or region, inferred from Your IP address</li>
          </ul>
          <H4 id="usage-data">2.1.2 Usage Data</H4>
          <p>Usage Data is collected automatically when using the Service.</p>
          <p>Usage Data may include information such as Your Device’s Internet Protocol address (e.g. IP address), browser type, browser version, the pages of Our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.</p>
          <p>When You access the Service by or through a mobile device, We may collect certain information automatically, including, but not limited to, the type of mobile device You use, Your mobile device’s unique ID, the IP address of Your mobile device, Your mobile operating system, the type of mobile Internet browser You use, unique device identifiers and other diagnostic data.</p>
          <p>We may also collect information that Your browser sends whenever You visit Our Service or when You access the Service by or through a mobile device.</p>
          <H4 id="tracking-technologies-and-cookies">2.1.3 Tracking Technologies and Cookies</H4>
          <p>We use tracking technologies (such as cookies) to track the activity and to improve Our Service. The technologies We use may include:</p>
          <ul>
            <li><strong>Cookies or Browser Cookies.</strong> A cookie is a small file placed on Your Device. You can instruct Your browser to refuse all Cookies or to indicate when a Cookie is being sent. However, if You do not accept Cookies, You may not be able to use some parts of Our Service.</li>
            <li><strong>Web Beacons.</strong> Certain sections of Our Service may contain small electronic files known as web beacons (also referred to as clear gifs, pixel tags, and single-pixel gifs) that permit the Company, for example, to count users who have visited those pages and for other related website statistics (for example, recording the popularity of a certain section and verifying system and server integrity).</li>
          </ul>
          <p>Cookies can be “Persistent” or “Session” Cookies. Persistent Cookies remain on Your personal computer or mobile device when You go offline, while Session Cookies are deleted as soon as You close Your web browser.</p>
          <p>Where required by law, We use non-essential cookies (that is, Cookies other than the Necessary / Essential Cookies described below) only with Your consent. You can withdraw or change Your consent at any time using Our cookie preferences tool (if available) or through Your browser/device settings. Withdrawing consent does not affect the lawfulness of processing based on consent before its withdrawal.</p>
          <p>We use both Session and Persistent Cookies for the purposes set out below:</p>
          <ul>
            {cookies.map(([name, type, purpose]) => (
              <li key={name}>
                <p><strong>{name}</strong></p>
                <p>Type: {type}</p>
                <p>Administered by: Us</p>
                <p>Purpose: {purpose}</p>
              </li>
            ))}
          </ul>

          <H3 id="use-of-your-personal-data">2.2 Use of Your Personal Data</H3>
          <p>The Company may use Personal Data for the following purposes:</p>
          <ul>
            <li><p><strong>To provide and maintain Our Service</strong>, including to monitor the usage of Our Service.</p></li>
            <li><p><strong>To manage Your Account:</strong> to manage Your registration as a user of the Service. The Personal Data You provide can give You access to different functionalities of the Service that are available to You as a registered user.</p></li>
            <li><p><strong>For the performance of a contract:</strong> the development, compliance and undertaking of the purchase contract for the products, items or services You have purchased or of any other contract with Us through the Service.</p></li>
            <li><p><strong>To contact You:</strong> To contact You by email, telephone calls, SMS, or other equivalent forms of electronic communication, such as a mobile application’s push notifications regarding updates or informative communications related to the functionalities, products or contracted services, including the security updates, when necessary or reasonable for their implementation.</p></li>
            <li><p><strong>To provide You</strong> with news, special offers, and general information about other goods, services and events which We offer that are similar to those that You have already purchased or enquired about. We send such marketing communications only where permitted by applicable law: where prior consent is required (for example, under the laws applicable in the EEA and the UK), We will send them only with Your consent; otherwise, We may send them until You opt out. You may opt out or withdraw Your consent at any time by using the unsubscribe link in any marketing email We send or by contacting Us.</p></li>
            <li><p><strong>To manage Your requests:</strong> To attend and manage Your requests to Us.</p></li>
            <li><p><strong>For business transfers:</strong> We may use Your Personal Data to evaluate or conduct a merger, divestiture, restructuring, reorganisation, dissolution, or other sale or transfer of some or all of Our assets, whether as a going concern or as part of bankruptcy, liquidation, or similar proceeding, in which Personal Data held by Us about Our Service users is among the assets transferred.</p></li>
            <li><p><strong>For other purposes</strong>: We may use Your information for other purposes, such as data analysis, identifying usage trends, determining the effectiveness of Our promotional campaigns, and evaluating and improving Our Service, products, services, marketing and Your experience.</p></li>
          </ul>
          <p>We may share Your Personal Data in the following situations:</p>
          <ul>
            <li><strong>With Service Providers:</strong> We may share Your Personal Data with Service Providers to monitor and analyse the use of Our Service, and to contact You.</li>
            <li><strong>For business transfers:</strong> We may share or transfer Your Personal Data in connection with, or during negotiations of, any merger, sale of Company assets, financing, or acquisition of all or a portion of Our business to another company.</li>
            <li><strong>With Affiliates:</strong> We may share Your Personal Data with Our affiliates, in which case We will require those affiliates to honour this Privacy Policy. Affiliates include Our parent company and any other subsidiaries, joint venture partners or other companies that We control or that are under common control with Us.</li>
            <li><strong>With other users:</strong> If Our Service offers public areas, when You share Personal Data or otherwise interact in the public areas with other users, such information may be viewed by all users and may be publicly distributed outside the Service.</li>
            <li><strong>With Your consent</strong>: We may disclose Your Personal Data for any other purpose with Your consent.</li>
          </ul>

          <H3 id="retention-of-your-personal-data">2.3 Retention of Your Personal Data</H3>
          <p>The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with Our legal obligations (for example, if We are required to retain Your data to comply with applicable laws), resolve disputes, and enforce Our legal agreements and policies.</p>
          <p>Where possible, We apply shorter retention periods and/or reduce identifiability by deleting, aggregating, or anonymising data. Unless otherwise stated, the retention periods below are maximum periods (“up to”) and We may delete or anonymise data sooner when it is no longer needed for the relevant purpose. We apply different retention periods to different categories of Personal Data based on the purpose of processing and legal obligations:</p>
          <ul>
            <li>
              <p>Account Information</p>
              <ul><li>User Accounts: retained for the duration of Your Account relationship plus up to 24 months after account closure to handle any post-termination issues or resolve disputes.</li></ul>
            </li>
            <li>
              <p>Customer Support Data</p>
              <ul>
                <li>Support tickets and correspondence: up to 24 months from the date of ticket closure to resolve follow-up enquiries, track service quality, and defend against potential legal claims.</li>
                <li>Chat transcripts: up to 24 months for quality assurance and staff training purposes.</li>
              </ul>
            </li>
            <li>
              <p>Usage Data</p>
              <ul>
                <li><p>Website analytics data (cookies, IP addresses, device identifiers): up to 24 months from the date of collection, which allows us to analyse trends while respecting privacy principles.</p></li>
                <li><p>Server logs (IP addresses, access times): up to 24 months for security monitoring and troubleshooting purposes.</p></li>
              </ul>
            </li>
          </ul>
          <p>Usage Data is retained in accordance with the retention periods described above, and may be retained longer only where necessary for security, fraud prevention, or legal compliance.</p>
          <p>We may retain Personal Data beyond the periods stated above for different reasons:</p>
          <ul>
            <li>Legal obligation: We are required by law to retain specific data (e.g., financial records for tax authorities).</li>
            <li>Legal claims: Data is necessary to establish, exercise, or defend legal claims.</li>
            <li>Your explicit request: You ask Us to retain specific information.</li>
            <li>Technical limitations: Data exists in backup systems that are scheduled for routine deletion.</li>
          </ul>
          <p>You may request information about how long We will retain Your Personal Data by contacting Us.</p>
          <p>When retention periods expire, We securely delete or anonymise Personal Data according to the following procedures:</p>
          <ul>
            <li>Deletion: Personal Data is removed from Our systems and no longer actively processed.</li>
            <li>Backup retention: Residual copies may remain in encrypted backups for a limited period consistent with Our backup retention schedule and are not restored except where necessary for security, disaster recovery, or legal compliance.</li>
            <li>Anonymisation: In some cases, We convert Personal Data into anonymous statistical data that cannot be linked back to You. This anonymised data may be retained indefinitely for research and analytics.</li>
          </ul>

          <H3 id="transfer-of-your-personal-data">2.4 Transfer of Your Personal Data</H3>
          <p>Your information, including Personal Data, is processed at the Company’s operating offices and in any other places where the parties involved in the processing are located. This means that this information may be transferred to — and maintained on — computers located outside of Your state, province, country or other governmental jurisdiction where the data protection laws may differ from those of Your jurisdiction.</p>
          <p>Where required by applicable law, We will ensure that international transfers of Your Personal Data are subject to appropriate safeguards and, where relevant, supplementary measures. The Company will take all steps reasonably necessary to ensure that Your data is treated securely and in accordance with this Privacy Policy and no transfer of Your Personal Data will take place to an organisation or a country unless there are adequate controls in place, including the security of Your data and other personal information.</p>

          <H3 id="delete-your-personal-data">2.5 Delete Your Personal Data</H3>
          <p>You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You.</p>
          <p>Our Service may give You the ability to delete certain information about You from within the Service.</p>
          <p>You may update, amend, or delete Your information at any time by signing in to Your Account, if You have one, and visiting the account settings section that allows You to manage Your personal information. You may also contact Us to request access to, correct, or delete any Personal Data that You have provided to Us.</p>
          <p>Please note, however, that We may need to retain certain information when We have a legal obligation or lawful basis to do so.</p>

          <H3 id="disclosure-of-your-personal-data">2.6 Disclosure of Your Personal Data</H3>
          <H4 id="business-transactions">2.6.1 Business Transactions</H4>
          <p>If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy.</p>
          <H4 id="law-enforcement">2.6.2 Law Enforcement</H4>
          <p>Under certain circumstances, the Company may disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities (e.g. a court or a government agency).</p>
          <H4 id="other-legal-requirements">2.6.3 Other Legal Requirements</H4>
          <p>The Company may disclose Your Personal Data in the good-faith belief that such action is necessary to:</p>
          <ul>
            <li>Comply with a legal obligation</li>
            <li>Protect and defend the rights or property of the Company</li>
            <li>Prevent or investigate possible wrongdoing in connection with the Service</li>
            <li>Protect the personal safety of Users of the Service or the public</li>
            <li>Protect against legal liability</li>
          </ul>

          <H3 id="security-of-your-personal-data">2.7 Security of Your Personal Data</H3>
          <p>The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage, is 100% secure. While We strive to use commercially reasonable means to protect Your Personal Data, We cannot guarantee its absolute security.</p>

          <H2 id="your-us-state-privacy-rights">3. Your US State Privacy Rights</H2>
          <p>This section applies to residents of US states whose comprehensive consumer privacy laws apply to Our processing of their Personal Data, including Colorado, Connecticut, Delaware, Indiana, Iowa, Kentucky, Maryland, Minnesota, Montana, Nebraska, New Hampshire, New Jersey, Oregon, Rhode Island, Tennessee, Texas, Utah and Virginia, and other US states whose privacy laws give the rights described below.</p>
          <H3 id="personal-data-we-process-and-share">3.1 Personal Data We Process and Share</H3>
          <p>The categories of Personal Data We process, and the purposes for which We process them, are described in the “Collecting and Using Your Personal Information” section. The categories of third parties with whom We share Personal Data, and the categories of Personal Data We share with them, are described in the “Use of Your Personal Data” section.</p>
          <p>We process sensitive Personal Data, such as precise geolocation or data revealing racial or ethnic origin, religious beliefs, health or sexual orientation, only with Your consent, or as the US State Privacy Laws otherwise allow.</p>
          <H3 id="your-rights-under-the-us-state-privacy-laws">3.2 Your Rights under the US State Privacy Laws</H3>
          <p>Depending on the state where You live, You have the right to:</p>
          <ul>
            <li>Confirm whether We process Your Personal Data, and access it.</li>
            <li>Correct inaccuracies in Your Personal Data.</li>
            <li>Delete Your Personal Data.</li>
            <li>Obtain a copy of Your Personal Data in a portable and, where technically feasible, readily usable format.</li>
            <li>Opt out of the processing of Your Personal Data for targeted advertising, of the sale of Your Personal Data, and of profiling in furtherance of decisions that produce legal or similarly significant effects concerning You.</li>
            <li>Obtain a list of the specific third parties to which We have disclosed Personal Data, where the law of Your state gives this right.</li>
          </ul>
          <H3 id="sale-of-personal-data-and-targeted-advertising">3.3 Sale of Personal Data and Targeted Advertising</H3>
          <p>We do not sell Personal Data, and We do not process Personal Data for targeted advertising.</p>
          <H3 id="exercising-your-rights">3.4 Exercising Your Rights</H3>
          <p>You, or an authorized agent where the law of Your state allows it, can exercise these rights by contacting Us using the details in the “Contact Us” section. We may need to verify Your identity before We act on a request. We respond within 45 days of receiving Your request. Where reasonably necessary, We may extend this period once by 45 more days, and We will tell You so within the first 45 days. Requests are free of charge up to twice a year. We will not discriminate against You for exercising Your rights.</p>
          <H3 id="appeals">3.5 Appeals</H3>
          <p>If We decline to take action on Your request, You may appeal Our decision by contacting Us using the details in the “Contact Us” section within a reasonable period after You receive Our response. We will respond to Your appeal in writing within 60 days, or within the shorter period the law of Your state requires, and explain the reasons for Our decision. If We deny Your appeal, You may contact the Attorney General of Your state.</p>

          <H2 id="do-not-track-policy-as-required-by-california-online-privacy-protection-act-caloppa">4. “Do Not Track” Policy as Required by California Online Privacy Protection Act (CalOPPA)</H2>
          <p>Our Service does not respond to Do Not Track signals.</p>
          <p>However, some third-party websites do keep track of Your browsing activities. If You are visiting such websites, You can set Your preferences in Your web browser to inform websites that You do not want to be tracked. You can enable or disable DNT by visiting the preferences or settings page of Your web browser.</p>

          <H2 id="children-s-and-minors-privacy">5. Children’s and Minors’ Privacy</H2>
          <p>The Service is not directed to, and We do not knowingly collect Personal Information from, anyone under the age of 16.</p>
          <p>If You are a parent or guardian and You believe Your child has provided Us with Personal Information, please contact Us. If We become aware that We have collected Personal Information from anyone under the age of 16, We will take steps to remove that information from Our servers as soon as reasonably possible.</p>
          <p>Some countries and states set a higher age at which an individual can consent to the processing of their own Personal Information. Where We rely on consent as a legal basis and the law applicable to a User sets an age higher than 16, We may require the consent of that User’s parent or guardian before We collect and use their Personal Information.</p>

          <H2 id="links-to-other-websites">6. Links to Other Websites</H2>
          <p>Our Service may contain links to other websites that are not operated by Us. If You click on a third-party link, You will be directed to that third party’s site. We strongly advise You to review the Privacy Policy of every site You visit.</p>
          <p>We have no control over and assume no responsibility for the content, privacy policies or practices of any third-party sites or services.</p>

          <H2 id="changes-to-this-privacy-policy">7. Changes to this Privacy Policy</H2>
          <p>We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.</p>
          <p>We will let You know via email and/or a prominent notice on Our Service, prior to the change becoming effective and update the “Last updated” date at the top of this Privacy Policy.</p>
          <p>You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.</p>

          <H2 id="contact-us">8. Contact Us</H2>
          <p>If You have any questions about this Privacy Policy, You can contact Us:</p>
          <ul>
            <li>By email: <a href="mailto:ccoder4u@yahoo.co.in" target="_blank" rel="noopener noreferrer">ccoder4u@yahoo.co.in</a></li>
          </ul>
        </article>
      </main>

      <footer className="relative z-10 mx-auto max-w-6xl px-5 pb-10">
        <div className="mute flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm">
          <span className="disp font-extrabold text-white">apdez<span style={{ color: "var(--c)" }}>.</span></span>
          <span>© 2026 Apdez. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}