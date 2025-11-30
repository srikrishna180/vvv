import type {MetaFunction} from "react-router";
import { Form, useActionData, useNavigation } from "react-router";
import { useEffect, useRef } from "react";
import FormField from "~/client/common/components/form/FormField";
import User from "~/client/common/components/icons/User";
import Mail from "~/client/common/components/icons/Mail";
import PhonePrefix from "~/client/common/components/form/PhonePrefix";
import TextareaField from "~/client/common/components/form/TextareaField";
import Business from "~/client/common/components/icons/Business";
import RightArrow from "~/client/common/components/icons/RightArrow";

export const meta: MetaFunction = () => {
  return [
    { title: "Stlth Towing - Contact us" },
    { name: "description", content: "Contact us" },
  ];
};

const ContactUs = () => {
  const actionData = useActionData<any>();
  let $form = useRef<HTMLFormElement>(null);
  const { state } = useNavigation();

  useEffect(() => {
    if (state === "idle" && (actionData as any)?.result) $form.current?.reset();
  }, [actionData?.result, state]);

  return (
    <div className="bg-gray-50 min-h-screen">


      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Contact Information */}
          {/* Right Column - Contact Form */}
          <div className="order-1 lg:order-2">
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 sticky top-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Send Us a Message
              </h2>

              <Form className="flex flex-col gap-6" method="post" ref={$form}>
                <FormField
                  id="contactFullName"
                  label="Name"
                  name="contactFullName"
                  type="text"
                  placeholder="John Doe"
                  required
                  error={actionData?.errors?.contactFullName}
                  icon={<User />}
                />
                <FormField
                  id="contactEmailAddress"
                  label="Email"
                  name="contactEmailAddress"
                  type="email"
                  placeholder="john@example.com"
                  error={actionData?.errors?.contactEmailAddress}
                  icon={<Mail />}
                />
                <FormField
                  id="contactBusiness"
                  label="Business"
                  name="contactBusiness"
                  type="text"
                  placeholder="e.g., Acme Corporation"
                  error={actionData?.errors?.contactBusiness}
                  icon={<Business />}
                />
                <FormField
                  id="contactPhone"
                  label="Phone"
                  name="contactPhone"
                  type="tel"
                  placeholder="400 000 000"
                  required
                  error={actionData?.errors?.contactPhone}
                  prefix={<PhonePrefix />}
                />

                <TextareaField
                  id="contactNotes"
                  label="Notes / Comments"
                  name="contactNotes"
                  error={actionData?.errors?.contactNotes}
                  placeholder="Tell us about your towing needs..."
                  rows={4}
                />
                <button
                  className="inline-flex justify-center items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  disabled={state === "submitting" || state === "loading"}
                >
                  <span className="text-lg">Submit Enquiry</span>
                  <RightArrow />
                </button>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
