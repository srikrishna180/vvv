import type {MetaFunction} from "react-router";

export const meta: MetaFunction = () => {
  return [
    { title: "Stlth Towing - Terms of service" },
    { name: "description", content: "Careers Towing company" },
  ];
};

const TermsOfService = () => {
  return (
    <div className="bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
            Terms and Conditions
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
          <p className="text-lg font-semibold text-gray-900 mb-4">
            Please read these Terms and Conditions of use carefully before using
            this website.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Welcome to our website. If you continue to browse and use this
            website you are agreeing to comply with and be bound by the
            following terms and conditions of use, which together with our
            privacy policy and website disclaimer, govern Stlth Towing Services'
            relationship with you in relation to your use of this website.
          </p>
          <p className="text-gray-700 leading-relaxed">
            By using this website, you signify your acceptance of these terms
            and conditions of use. For the purposes of these terms and
            conditions, "Us", "Our" and "We" refers to Stlth Towing Services and
            "You" and "Your" refers to you, the client, visitor, website user,
            or person using our website.
          </p>
        </div>

        {/* Table of Contents */}
        <div className="bg-blue-50 rounded-2xl p-6 sm:p-8 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Quick Navigation
          </h2>
          <div className="grid sm:grid-cols-2 gap-2">
            <a
              href="#amendment"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Amendment of Terms
            </a>
            <a
              href="#limitation"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Limitation of Liability
            </a>
            <a
              href="#competition"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Competition and Consumer Act
            </a>
            <a
              href="#delivery"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Delivery of Goods
            </a>
            <a
              href="#returns"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Returns and Refunds
            </a>
            <a
              href="#links"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Links to Other Websites
            </a>
            <a
              href="#disclaimer"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Disclaimer
            </a>
            <a
              href="#third-parties"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Third Parties
            </a>
            <a
              href="#disclose"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Disclose Your Information
            </a>
            <a
              href="#exclusion-competitors"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Exclusion of Competitors
            </a>
            <a
              href="#copyright"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Copyright and Trademark
            </a>
            <a
              href="#whole-agreement"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Whole Agreement
            </a>
            <a
              href="#unenforceable"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Exclusion of Unenforceable Terms
            </a>
            <a
              href="#jurisdiction"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              Jurisdiction
            </a>
          </div>
        </div>

        {/* Amendment of Terms */}
        <section
          id="amendment"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Amendment of Terms
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We reserve the right to change, modify, add, or remove portions of
            these terms at any time. Please check these terms regularly prior to
            using our website to ensure you are aware of any changes. We will
            endeavour to highlight any significant or substantive changes to you
            where possible. If you choose to use our website, then we will
            regard that use as conclusive evidence of your agreement and
            acceptance that these terms govern your and Stlth Towing Services'
            rights and obligations to each other.
          </p>
        </section>

        {/* Limitation of Liability */}
        <section
          id="limitation"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Limitation of Liability
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              It is an essential pre-condition to you using our website that you
              agree and accept that Stlth Towing Services is not legally
              responsible for any loss or damage you might suffer related to
              your use of the website, whether from errors or from omissions in
              our documents or information, any goods or services we may offer,
              or from any other use of the website. This includes your use or
              reliance on any third-party content, links, comments, or
              advertisements. Your use of, or reliance on, any information or
              materials on this website is entirely at your own risk, for which
              we shall not be liable.
            </p>
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
              <p className="font-semibold text-yellow-900">
                It shall be your own responsibility to ensure that any products,
                services, or information available through this website meet
                your specific, personal requirements. You acknowledge that such
                information and materials may contain inaccuracies or errors and
                we expressly exclude liability for any such inaccuracies or
                errors to the fullest extent permitted by law.
              </p>
            </div>
          </div>
        </section>

        {/* Competition and Consumer Act */}
        <section
          id="competition"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Competition and Consumer Act
          </h2>
          <p className="text-gray-700 leading-relaxed">
            For the purposes of Schedule 2 of the Australian Consumer Law, in
            particular Sections 51 to 53, 64, and 64A of Part 3-2, Division 1,
            Subdivision A of the Competition and Consumer Act 2010 (Cth), Stlth
            Towing Services' liability for any breach of a term of this
            agreement is limited to: the supplying of the goods or services to
            you again; the replacement of the goods; or the payment of the cost
            of having the goods or services supplied to you again. You must be
            over 18 years of age to use this website and to purchase any goods
            or services.
          </p>
        </section>

        {/* Delivery of Goods */}
        <section
          id="delivery"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Delivery of Goods
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Physical goods may be delivered by Australia Post and/or other
              reputable courier companies. Deliveries are processed promptly
              upon receipt of full payment. Delivery may take between 2 and 14
              days, depending on the delivery option. Damaged or lost orders
              should be resolved with Australia Post or the courier company
              directly, and we are not responsible for goods that are damaged in
              transit or not received. Replacement of damaged or lost items is
              made at the discretion of Stlth Towing Services.
            </p>
            <div className="bg-blue-50 rounded-lg p-4">
              <p>
                Digital goods are delivered immediately. Please be aware there
                are inherent risks associated with downloading any software and
                digital goods. Should you have any technical problems
                downloading any of our goods, please contact us so we may try to
                assist you.
              </p>
            </div>
          </div>
        </section>

        {/* Returns and Refunds */}
        <section
          id="returns"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Returns and Refunds
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Stlth Towing Services handles returns and processes refunds in
              accordance with the Australian Consumer Protection legislation.
            </p>
            <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
              <p>
                Should you wish to claim a refund, please notify us within 14
                days of service with a valid reason. If we are unable to resolve
                your complaint or further assist you, we will process a refund
                upon timely receipt of the goods serviced. Refunds will be
                processed promptly and payment made by the same method that you
                made payment. All refunds are made at the discretion of Stlth
                Towing Services.
              </p>
            </div>
          </div>
        </section>

        {/* Links to Other Websites */}
        <section
          id="links"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Links to Other Websites
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Stlth Towing Services may from time to time provide on its website
              links to other websites, advertisements, and information on those
              websites for your convenience. This does not necessarily imply
              sponsorship, endorsement, or approval or arrangement between Stlth
              Towing Services and the owners of those websites. Stlth Towing
              Services takes no responsibility for any of the content found on
              the linked websites.
            </p>
            <p>
              Stlth Towing Services' website may contain information or
              advertisements provided by third parties for which Stlth Towing
              Services accepts no responsibility whatsoever for any information
              or advice provided to you directly by third parties. We are making
              a 'recommendation' only and are not providing any advice nor do we
              take any responsibility for any advice received in this regard.
            </p>
          </div>
        </section>

        {/* Disclaimer */}
        <section
          id="disclaimer"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Disclaimer
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              To the fullest extent permitted by law, Stlth Towing Services
              absolutely disclaims all warranties, expressed or implied,
              including, but not limited to, implied warranties of
              merchantability and fitness for any particular purpose. Stlth
              Towing Services gives no warranty that the documents, goods, or
              services will be free of errors, or that defects will be
              corrected, or that our website or its server is free of viruses or
              any other harmful components.
            </p>
            <p>
              Whilst we, at all times endeavour to have the most accurate,
              reliable and up-to-date information on our website, we do not
              warrant or make any representations regarding the use or the
              result of the use of any document, product, service, link, or
              information on this website or as to their correctness,
              suitability, accuracy, reliability, or otherwise.
            </p>
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
              <p className="font-semibold text-red-900">
                It is your sole responsibility and not the responsibility of
                Stlth Towing Services to bear any and all costs of servicing,
                repairs, or correction. The applicable law in your state or
                territory may not permit these exclusions, particularly the
                exclusions of some implied warranties. Some of the above may not
                apply to you but you must ensure you are aware of any risk you
                may be taking by using this website or any products or services
                that may be offered through it. It is your responsibility to do
                so.
              </p>
            </div>
          </div>
        </section>

        {/* Third Parties */}
        <section
          id="third-parties"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Third Parties
          </h2>
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-gray-700 leading-relaxed">
              Stlth Towing Services does not and will not sell or deal in
              personal or customer information. We may however use, in a general
              sense without any reference to your name, your information to
              create marketing statistics, identify user demands and to assist
              us in meeting customer needs generally. In addition, we may use
              the information that you provide to improve our website and its
              services but not for any other use.
            </p>
          </div>
        </section>

        {/* Disclose Your Information */}
        <section
          id="disclose"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Disclose Your Information
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Stlth Towing Services may be required, in certain circumstances, to
            disclose information in good faith and where Stlth Towing Services
            is required to do so in the following circumstances: by law or by
            any court; to enforce the terms of any of our customer agreements;
            or to protect the rights, property, or safety of our customers or
            third parties.
          </p>
        </section>

        {/* Exclusion of Competitors */}
        <section
          id="exclusion-competitors"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Exclusion of Competitors
          </h2>
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
            <p className="text-gray-700 leading-relaxed">
              If you are in the business of creating similar documents, goods,
              or services for the purpose of providing them for a fee to users,
              whether they be business users or domestic users, then you are a
              competitor of Stlth Towing Services. Stlth Towing Services
              expressly excludes and does not permit you to use or access our
              website, to download any documents or information from its
              website, or obtain any such documents or information through a
              third party. If you breach this term, then Stlth Towing Services
              will hold you fully responsible for any loss that we may sustain
              and further hold you accountable for all profits that you might
              make from such unpermitted and improper use. Stlth Towing Services
              reserves the right to exclude and deny any person access to our
              website, services, or information in our sole discretion.
            </p>
          </div>
        </section>

        {/* Copyright, Trademark and Restrictions of Use */}
        <section
          id="copyright"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Copyright, Trademark and Restrictions of Use
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              This website contains material which is owned by or licensed to
              us. This material includes, but is not limited to, the design,
              layout, look, appearance, trademarks, and graphics. You are not
              permitted to reproduce the documents, information, or materials on
              the website for the purposes of sale or the use by any third
              party. In particular, you are not permitted to republish, upload,
              transmit electronically or otherwise, or distribute any of the
              materials, documents, or products that may be available for
              download from time to time on this website.
            </p>
            <p>
              Stlth Towing Services expressly reserves all copyright and
              trademark in all documents, information, and materials on our
              website and we reserve the right to take action against you if you
              breach any of these terms.
            </p>
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="mb-2">
                Any redistribution or reproduction of part or all of the
                contents in any form is prohibited other than the following:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>
                  You may print or download to a local hard disk extracts for
                  your personal and non-commercial use only
                </li>
                <li>
                  You may copy the content to individual third parties for their
                  personal use, but only if you acknowledge the website as the
                  source of the material
                </li>
              </ul>
            </div>
            <p>
              You may not, except with our express written permission,
              distribute or commercially exploit the content. Nor may you
              transmit it or store it in any other website or other form of
              electronic retrieval system.
            </p>
          </div>
        </section>

        {/* Whole Agreement */}
        <section
          id="whole-agreement"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Whole Agreement
          </h2>
          <p className="text-gray-700 leading-relaxed">
            These terms and conditions represent the whole agreement between you
            and Stlth Towing Services concerning your use and access to Stlth
            Towing Services' website and your use and access to the documents
            and information on it. No other term is to be included in this
            agreement except where it is required to be included by any
            legislation of the Commonwealth or any State or Territory. All
            implied terms except those implied by statute and which cannot be
            expressly excluded are hereby expressly excluded.
          </p>
        </section>

        {/* Exclusion of Unenforceable Terms */}
        <section
          id="unenforceable"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Exclusion of Unenforceable Terms
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Where any clause or term above would by any applicable statute be
            illegal, void, or unenforceable in any State or Territory, then such
            a clause shall not apply in that State or Territory and shall be
            deemed never to have been included in these terms and conditions in
            that State or Territory. Such a clause if legal and enforceable in
            any other State or Territory shall continue to be fully enforceable
            and part of this agreement in those other States and Territories.
            The deemed exclusion of any term pursuant to this paragraph shall
            not affect or modify the full enforceability and construction of the
            other clauses of these terms and conditions.
          </p>
        </section>

        {/* Jurisdiction */}
        <section
          id="jurisdiction"
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-8 scroll-mt-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Jurisdiction
          </h2>
          <p className="text-gray-700 leading-relaxed">
            This agreement and this website are subject to the laws of ACT and
            Australia. If there is a dispute between you and Stlth Towing
            Services that results in litigation, then you must submit to the
            jurisdiction of the courts of ACT.
          </p>
        </section>

        {/* Contact CTA */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            Questions About These Terms?
          </h2>
          <p className="text-lg text-blue-100 mb-6 leading-relaxed">
            If you have any questions or concerns about our terms and
            conditions, please don't hesitate to contact us.
          </p>
          <a
            href="/contact-us"
            className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-blue-600 bg-white rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-lg"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
