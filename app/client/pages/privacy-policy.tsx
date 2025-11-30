import type {MetaFunction} from "react-router";

export const meta: MetaFunction = () => {
  return [
    { title: "Stlth Towing - Privacy Policy" },
    { name: "description", content: "Privacy Policy" },
  ];
};

const PrivacyPolicy = () => {
  return (
    <div className="bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-lg text-blue-100">
            Last updated: October 29, 2025
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Introduction */}
        <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8">
          <p className="text-lg text-gray-700 leading-relaxed">
            At Stlth Towing Services, we are committed to protecting your
            privacy as a customer and an online visitor to our website. We use
            the information we collect about you to maximize the services that
            we provide to you. We respect the privacy and confidentiality of the
            information provided by you and adhere to the Australian Privacy
            Principles. Please read our privacy policy below carefully.
          </p>
        </div>

        {/* Table of Contents */}
        <div className="bg-blue-50 rounded-2xl p-6 sm:p-8 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Quick Navigation
          </h2>
          <ul className="space-y-2">
            <li>
              <a
                href="#information-collect"
                className="text-blue-600 hover:text-blue-700 hover:underline"
              >
                Information We Collect from You
              </a>
            </li>
            <li>
              <a
                href="#how-we-use"
                className="text-blue-600 hover:text-blue-700 hover:underline"
              >
                How We Use Your Information
              </a>
            </li>
            <li>
              <a
                href="#storage-security"
                className="text-blue-600 hover:text-blue-700 hover:underline"
              >
                Storage and Security of Your Information
              </a>
            </li>
            <li>
              <a
                href="#cookies"
                className="text-blue-600 hover:text-blue-700 hover:underline"
              >
                Cookies and Pixels
              </a>
            </li>
            <li>
              <a
                href="#third-parties"
                className="text-blue-600 hover:text-blue-700 hover:underline"
              >
                Sharing Your Information with Third Parties
              </a>
            </li>
            <li>
              <a
                href="#disclosure"
                className="text-blue-600 hover:text-blue-700 hover:underline"
              >
                Disclosure of Your Information
              </a>
            </li>
            <li>
              <a
                href="#links"
                className="text-blue-600 hover:text-blue-700 hover:underline"
              >
                Links to Other Websites
              </a>
            </li>
            <li>
              <a
                href="#changes"
                className="text-blue-600 hover:text-blue-700 hover:underline"
              >
                Change in Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="text-blue-600 hover:text-blue-700 hover:underline"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Section: Information We Collect */}
        <section
          id="information-collect"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Information We Collect from You
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              In the course of your visits to our website or use of our products
              and services, we may obtain the following information about you:
              name, company name, email address, telephone number, credit card
              details, billing address, geographic location, IP address, survey
              responses, support queries, blog comments, and social media
              handles (together 'Personal Data').
            </p>
            <p>
              Our services are not directed to persons under 18 and we do not
              knowingly collect Personal Data from anyone under 18. If we become
              aware that a child under 18 has provided us with Personal Data, we
              will delete that information as quickly as possible. If you are
              the parent or guardian of a child and you believe they have
              provided us with Personal Data without your consent, then please
              contact us.
            </p>
            <p>
              You can review, correct, update or delete your Personal Data by
              either logging into your account and making the changes yourself
              or contacting us directly to do so.
            </p>
          </div>
        </section>

        {/* Section: How We Use */}
        <section
          id="how-we-use"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            How We Use Your Information
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Personally Identifiable Information
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We use the information we collect to deliver our services to
                you, including: communicating with you, providing technical
                support, notifying you of updates and offers, sharing useful
                content, measuring customer satisfaction, diagnosing problems,
                and providing you with a personalized website experience.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-700 leading-relaxed">
                Marketing communications are only sent to you if you have
                requested or subscribed to them. You can opt out of our
                marketing communications at any time by unsubscribing or
                emailing us and your request will be actioned immediately.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Non-Personally Identifiable Information
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We also use the information we collect in aggregated and
                anonymized forms to improve our services, including:
                administering our website, producing reports and analytics,
                advertising our products and services, identifying user demands,
                and assisting in meeting customer needs generally.
              </p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-gray-700 leading-relaxed">
                Any information you choose to make publicly available, such as
                blog comments and testimonials on our website, will be available
                for others to see. If you subsequently remove this information,
                copies may remain viewable in cached and archived pages on other
                websites or if others have copied or saved the information.
              </p>
            </div>
          </div>
        </section>

        {/* Section: Storage and Security */}
        <section
          id="storage-security"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Storage and Security of Your Information
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              We will use all reasonable means to protect the confidentiality of
              your Personal Data while in our possession or control. All
              information we receive from you is stored and protected on our
              secure servers from unauthorized use or access. Credit card
              information is encrypted before transmission and is not stored by
              us on our servers.
            </p>
            <p>
              To enable us to deliver our services, we may transfer information
              that we collect about you, including Personal Data, across borders
              for storage and processing in countries other than Australia. If
              your Personal Data is transferred and processed outside Australia,
              it will only be transferred to countries that have adequate
              privacy protections.
            </p>
            <p>
              We retain your personal information for as long as needed to
              provide services to you and as otherwise necessary to comply with
              our legal obligations, resolve disputes, and enforce our
              agreements.
            </p>
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
              <p className="font-semibold text-red-900">
                In the event there is a breach of our security and your Personal
                Data is compromised, we will promptly notify you in compliance
                with the applicable law.
              </p>
            </div>
          </div>
        </section>

        {/* Section: Cookies */}
        <section
          id="cookies"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Cookies and Pixels
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              A cookie is a small file placed in your web browser that collects
              information about your web browsing behavior. Use of cookies
              allows a website to tailor its configuration to your needs and
              preferences. Cookies do not access information stored on your
              computer or any Personal Data (e.g., name, address, email address,
              or telephone number). Most web browsers automatically accept
              cookies but you can choose to reject cookies by changing your
              browser settings. This may, however, prevent you from taking full
              advantage of our website.
            </p>
            <p>
              Our website uses cookies to analyze website traffic, provide
              social media sharing and liking functionality, and help us provide
              a better website visitor experience. In addition, cookies and
              pixels may be used to serve relevant ads to website visitors
              through third-party services such as Google Ads and Facebook Ads.
              These ads may appear on this website or other websites you visit.
            </p>
          </div>
        </section>

        {/* Section: Third Parties */}
        <section
          id="third-parties"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Sharing Your Information with Third Parties
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
              <p className="font-semibold text-green-900">
                We do not and will not sell or deal in Personal Data or any
                customer information.
              </p>
            </div>
            <p>
              Our Personal Data details are only disclosed to third-party
              suppliers when it is required by law, for goods or services which
              you have purchased, for payment processing, or to protect our
              copyright, trademarks, and other legal rights. To the extent that
              we do share your Personal Data with a service provider, we would
              only do so if that party has agreed to comply with our privacy
              standards as described in this privacy policy and in accordance
              with applicable law. Our contracts with third parties prohibit
              them from using any of your Personal Data for any purpose other
              than that for which it was shared.
            </p>
          </div>
        </section>

        {/* Section: Disclosure */}
        <section
          id="disclosure"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Disclosure of Your Information
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              We may from time to time need to disclose certain information,
              which may include your Personal Data, to comply with a legal
              requirement, such as a law, regulation, court order, subpoena,
              warrant, in the course of a legal proceeding, or in response to a
              law enforcement agency request. Also, we may use your Personal
              Data to protect the rights, property, or safety of Stlth Towing
              Services, our customers, or third parties.
            </p>
            <p>
              If there is a change of control in one of our businesses (whether
              by merger, sale, transfer of assets, or otherwise) customer
              information, which may include your Personal Data, could be
              transferred to a purchaser under a confidentiality agreement. We
              would only disclose your Personal Data in good faith and where
              required by any of the above circumstances.
            </p>
          </div>
        </section>

        {/* Section: Links */}
        <section
          id="links"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Links to Other Websites
          </h2>
          <p className="text-gray-700 leading-relaxed">
            This website may contain links to other websites. These links are
            meant for your convenience only. Links to third party websites do
            not constitute sponsorship or endorsement or approval of these
            websites. Please be aware that we are not responsible for the
            privacy practices of such other websites. We encourage our users to
            be aware, when they leave our website, to read the privacy
            statements of each and every website that collects personally
            identifiable information. This privacy policy applies solely to
            information collected by this website.
          </p>
        </section>

        {/* Section: Changes */}
        <section
          id="changes"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Change in Privacy Policy
          </h2>
          <p className="text-gray-700 leading-relaxed">
            As we plan to ensure our privacy policy remains current, this policy
            is subject to change. We may modify this policy at any time, in our
            sole discretion and all modifications will be effective immediately
            upon our posting of the modifications on this website. Please return
            periodically to review our privacy policy.
          </p>
        </section>

        {/* Section: Contact */}
        <section
          id="contact"
          className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 sm:p-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Contact Us
          </h2>
          <p className="text-lg text-blue-100 mb-6 leading-relaxed">
            If you have any questions or concerns at any time about our privacy
            policy or the use of your Personal Data, please contact us and we
            will respond as soon as possible.
          </p>
          <a
            href="/contact-us"
            className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-blue-600 bg-white rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-lg"
          >
            Contact Us
          </a>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
