import React from "react";
import LegalLayout from "../components/LegalLayout";
import { siteConfig } from "../config/siteConfig";
import { navigateTo } from "../utils/router";

export default function PrivacyPolicy() {
  const { legal, contact } = siteConfig;

  return (
    <LegalLayout
      currentPath="/privacy-policy"
      badge="Privacy & Data Protection"
      title="Privacy Policy"
      subtitle={`How ${legal.developerName} collects, uses, protects, and deletes personal data in the ${legal.appName} mobile app (${legal.packageName}) and website.`}
    >
      {/* 1. Overview */}
      <section className="space-y-2.5">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          1. Who We Are & Scope
        </h2>
        <p className="text-[#64748B]">
          <strong className="text-[#101820]">{legal.appName}</strong> (Android package:{" "}
          <code className="px-1.5 py-0.5 rounded bg-slate-100 text-xs text-[#101820] break-all">
            {legal.packageName}
          </code>
          ) and this website are operated by{" "}
          <strong className="text-[#101820]">{legal.developerName}</strong>, based in{" "}
          {legal.jurisdiction}. This Privacy Policy explains in plain English what data our
          valet operations app and website actually handle, in compliance with India&apos;s{" "}
          <strong className="text-[#101820]">
            Digital Personal Data Protection Act, 2023 (DPDP Act)
          </strong>{" "}
          and Google Play policies.
        </p>
      </section>

      {/* 2. Personal Data We Collect & Purpose */}
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          2. Personal Data We Collect & Why
        </h2>
        <p className="text-[#64748B]">
          We collect only the minimum information needed to run valet parking operations and
          respond to service inquiries:
        </p>

        <div className="grid grid-cols-1 gap-3.5 pt-1">
          <div className="p-4 rounded-xl bg-[#F8FAF9] border border-slate-200/80">
            <h3 className="font-bold text-[#101820] text-sm sm:text-base mb-1">
              A. Valet Staff, Drivers & Managers (Mobile App)
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B]">
              <strong>Data collected:</strong> Full name, Staff/User ID, mobile phone number,
              optional email address, role, assigned site/venue, optional driving license number
              and expiry date, shift check-in/check-out timestamps, and login credentials.
              <br />
              <strong>Purpose:</strong> Authenticate authorized staff, verify driver eligibility,
              enforce site-level access control, and record shift attendance.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F8FAF9] border border-slate-200/80">
            <h3 className="font-bold text-[#101820] text-sm sm:text-base mb-1">
              B. Valet Guests / Vehicle Owners (Mobile App)
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B]">
              <strong>Data collected:</strong> Customer name, mobile phone number, vehicle
              registration number (license plate), vehicle model, vehicle condition photo
              reference, key tag ID, parking/retrieval timestamps, and parking fee status (cash
              or online settlement status and amount).
              <br />
              <strong>Purpose:</strong> Issue valet tickets, document vehicle condition at
              handover, track key custody, notify you on WhatsApp when your vehicle is ready,
              and log fee completion.{" "}
              <em>
                Note: The app does not collect credit/debit card numbers, bank details, or UPI
                PINs.
              </em>
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F8FAF9] border border-slate-200/80">
            <h3 className="font-bold text-[#101820] text-sm sm:text-base mb-1">
              C. Website Visitors (Inquiry Form)
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B]">
              <strong>Data entered:</strong> Name, phone/WhatsApp number, facility type, and
              optional inquiry details.
              <br />
              <strong>Purpose:</strong> Formatted directly in your browser to open a pre-filled
              WhatsApp chat with our operations team. Our public website does not store inquiry
              submissions in a database or set advertising/tracking cookies. Standard web hosting
              (Vercel) and Google Fonts requests process basic network metadata (such as IP
              address and browser User-Agent) required to deliver the page.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Device Permissions */}
      <section className="space-y-2.5">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          3. Device Permissions Used by the App
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-[#64748B]">
          <li>
            <strong className="text-[#101820]">Camera:</strong> Used by valet drivers solely to
            take vehicle condition photos during vehicle intake.
          </li>
          <li>
            <strong className="text-[#101820]">Photo Library / Media Picker:</strong> Used only
            when a valet operator selects a vehicle condition image to attach to an intake record.
          </li>
          <li>
            <strong className="text-[#101820]">Internet & External App Intents:</strong> Used to
            sync valet records securely over HTTPS and open WhatsApp, your phone dialer, or email
            app when you tap a contact button.
          </li>
        </ul>
        <p className="text-xs sm:text-sm text-[#64748B] pt-1">
          <strong>What we do NOT access:</strong> {legal.appName} does <em>not</em> request GPS
          or background location, contacts, microphone, Bluetooth, or advertising IDs.
        </p>
      </section>

      {/* 4. Third-Party SDKs & Services */}
      <section className="space-y-2.5">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          4. Third-Party SDKs & Services
        </h2>
        <p className="text-[#64748B]">
          We do not sell your data or use third-party ad networks. Our codebase integrates only
          the following essential services:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-[#64748B]">
          <li>
            <strong className="text-[#101820]">Google Firebase Authentication:</strong> Verifies
            staff and administrator sign-ins.
          </li>
          <li>
            <strong className="text-[#101820]">Google Cloud Firestore:</strong> Stores staff
            profiles, site configurations, valet tickets, vehicle intakes, key records, and
            attendance logs.
          </li>
          <li>
            <strong className="text-[#101820]">WhatsApp (External Deep Links):</strong> Opens
            WhatsApp on your device when sending a customer retrieval alert or website inquiry.
          </li>
          <li>
            <strong className="text-[#101820]">Google Fonts:</strong> Serves standard web
            typography on our public website.
          </li>
        </ul>
      </section>

      {/* 5. Consent & Withdrawal */}
      <section className="space-y-2.5">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          5. How You Give & Withdraw Consent
        </h2>
        <p className="text-[#64748B]">
          You give consent when you hand over your vehicle and contact number for valet service,
          sign in to an enrolled staff account, approve Android/iOS Camera or Photo prompts, or
          initiate a WhatsApp/email inquiry.
        </p>
        <p className="text-[#64748B]">
          <strong className="text-[#101820]">Withdrawing consent:</strong> You can revoke Camera
          or Photo access anytime in your device settings, and you can withdraw consent for
          personal data processing at any time by emailing{" "}
          <a href={`mailto:${legal.grievanceEmail}`} className="text-[#006B45] font-semibold hover:underline break-all sm:break-normal">
            {legal.grievanceEmail}
          </a>{" "}
          or submitting a request on our{" "}
          <a
            href="/data-deletion"
            onClick={(e) => navigateTo("/data-deletion", e)}
            className="text-[#006B45] font-semibold hover:underline"
          >
            Data Deletion page
          </a>
          . Withdrawing consent does not affect the lawfulness of processing carried out before
          withdrawal.
        </p>
      </section>

      {/* 6. Data Retention & Deletion */}
      <section className="space-y-2.5">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          6. Data Retention & Automatic Purge
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-[#64748B]">
          <li>
            <strong className="text-[#101820]">90-Day Automatic Purge (Valet Guests):</strong>{" "}
            Customer vehicle intakes, valet tickets, and vehicle condition records are
            automatically purged from Cloud Firestore after{" "}
            <strong className="text-[#101820]">{legal.retentionDays} days</strong>.
          </li>
          <li>
            <strong className="text-[#101820]">Staff Accounts:</strong> Retained while the staff
            member is actively assigned to a {legal.appName} venue and deleted when removed by an
            Administrator or upon a verified deletion request.
          </li>
          <li>
            <strong className="text-[#101820]">Early Erasure:</strong> Request deletion anytime at{" "}
            <a
              href="/data-deletion"
              onClick={(e) => navigateTo("/data-deletion", e)}
              className="text-[#006B45] font-semibold hover:underline"
            >
              /data-deletion
            </a>
            .
          </li>
        </ul>
      </section>

      {/* 7. DPDP Act Rights & Grievance Redressal */}
      <section className="space-y-2.5">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          7. Your Rights Under the India DPDP Act, 2023
        </h2>
        <p className="text-[#64748B]">
          As a Data Principal under Indian law, you have the right to:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-[#64748B]">
          <li>
            <strong className="text-[#101820]">Access:</strong> Request a summary of the personal
            data we hold about you and how it is processed.
          </li>
          <li>
            <strong className="text-[#101820]">Correction & Updating:</strong> Correct inaccurate,
            incomplete, or outdated personal details.
          </li>
          <li>
            <strong className="text-[#101820]">Erasure:</strong> Request deletion of your
            personal data via{" "}
            <a
              href="/data-deletion"
              onClick={(e) => navigateTo("/data-deletion", e)}
              className="text-[#006B45] font-semibold hover:underline"
            >
              /data-deletion
            </a>
            .
          </li>
          <li>
            <strong className="text-[#101820]">Nomination:</strong> Nominate another individual to
            exercise your data rights in the event of death or incapacity.
          </li>
        </ul>

        <div className="mt-3 p-4 rounded-xl bg-[#EAF5EF]/70 border border-[#006B45]/20 text-xs sm:text-sm text-[#00452F] space-y-1">
          <p className="font-bold">Grievance Officer & Contact</p>
          <p>
            <strong>Entity:</strong> {legal.developerName}
          </p>
          <p>
            <strong>Address:</strong> {contact.address.full}
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <a href={`mailto:${legal.grievanceEmail}`} className="underline font-semibold break-all sm:break-normal">
              {legal.grievanceEmail}
            </a>{" "}
            | <strong>Phone:</strong> {contact.phone}
          </p>
          <p>
            <strong>Response Timeline:</strong> We aim to complete verified deletion requests
            within <strong>7–30 days</strong>, acknowledge all grievances promptly, and resolve
            every request within <strong>up to {legal.grievanceResponseDays} days</strong> as
            prescribed under the DPDP Act, 2023. If unresolved, you may escalate to the Data
            Protection Board of India.
          </p>
        </div>
      </section>

      {/* 8. Security & Age Rules */}
      <section className="space-y-2.5">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          8. Security Safeguards & Age Eligibility
        </h2>
        <p className="text-[#64748B]">
          <strong className="text-[#101820]">Security:</strong> All network traffic between{" "}
          {legal.appName} and Google Firebase is encrypted in transit via HTTPS/TLS. Database
          access is restricted by role-based Firestore security rules (separating Admin, Manager,
          and site-assigned Valet access) and cryptographic credential derivation.
        </p>
        <p className="text-[#64748B]">
          <strong className="text-[#101820]">Children & Age Rule (18+):</strong> Valet vehicle
          handover and staff operations are strictly intended for licensed adults aged{" "}
          <strong className="text-[#101820]">18 years and above</strong>. We do not knowingly
          collect personal data from children under 18 without verifiable parental or lawful
          guardian consent. If you believe a minor&apos;s data was recorded in error, contact{" "}
          <a href={`mailto:${legal.grievanceEmail}`} className="text-[#006B45] font-semibold hover:underline break-all sm:break-normal">
            {legal.grievanceEmail}
          </a>{" "}
          for immediate deletion.
        </p>
      </section>
    </LegalLayout>
  );
}
