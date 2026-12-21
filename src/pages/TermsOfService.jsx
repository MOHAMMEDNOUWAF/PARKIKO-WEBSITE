import React from "react";
import LegalLayout from "../components/LegalLayout";
import { siteConfig } from "../config/siteConfig";
import { navigateTo } from "../utils/router";

export default function TermsOfService() {
  const { legal, contact } = siteConfig;

  return (
    <LegalLayout
      currentPath="/terms"
      badge="Legal Agreement"
      title="Terms of Service"
      subtitle={`Plain-English terms governing your use of the ${legal.appName} mobile app (${legal.packageName}) and website operated by ${legal.developerName}.`}
    >
      {/* 1. Acceptance */}
      <section className="space-y-2">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          1. Acceptance of Terms
        </h2>
        <p className="text-[#64748B]">
          By accessing the <strong className="text-[#101820]">{legal.appName}</strong> mobile
          application or website operated by{" "}
          <strong className="text-[#101820]">{legal.developerName}</strong>, you agree to these
          Terms of Service and our{" "}
          <a
            href="/privacy-policy"
            onClick={(e) => navigateTo("/privacy-policy", e)}
            className="text-[#006B45] font-semibold hover:underline"
          >
            Privacy Policy
          </a>
          . If you do not agree, please discontinue use of the app and website.
        </p>
      </section>

      {/* 2. Acceptable Use */}
      <section className="space-y-2.5">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          2. Acceptable Use
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-[#64748B]">
          <li>
            Staff accounts (Administrators, Managers, Assistant Managers, and Valet Drivers) may
            only be accessed by authorized personnel assigned by {legal.developerName} or a
            partner venue.
          </li>
          <li>
            Users must provide accurate vehicle registration, contact, and operational details and
            must keep login PINs/passwords confidential.
          </li>
          <li>
            You must not tamper with valet ticket identifiers, falsify vehicle condition records
            or audit logs, attempt unauthorized access to another venue&apos;s records, or misuse
            WhatsApp notification links.
          </li>
        </ul>
      </section>

      {/* 3. Intellectual Property */}
      <section className="space-y-2">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          3. Intellectual Property
        </h2>
        <p className="text-[#64748B]">
          The <strong className="text-[#101820]">{legal.appName}</strong> name, P-key emblem
          logo, app interface, source code, and website content are owned by{" "}
          <strong className="text-[#101820]">{legal.developerName}</strong> and protected under
          applicable Indian intellectual property laws. You may not copy, rebrand, reverse
          engineer, or redistribute any part of the software without written permission.
        </p>
      </section>

      {/* 4. "As-Is" Service & Automated Outputs Disclaimer */}
      <section className="space-y-2">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          4. &ldquo;As-Is&rdquo; Software & Operational Output Disclaimer
        </h2>
        <p className="text-[#64748B]">
          The {legal.appName} mobile app, website, digital valet tickets, automated plate
          formatting, status updates, and operational dashboards are provided on an{" "}
          <strong className="text-[#101820]">&ldquo;as-is&rdquo;</strong> and{" "}
          <strong className="text-[#101820]">&ldquo;as-available&rdquo;</strong> basis without
          warranties of uninterrupted network availability. ({legal.appName} does not use
          generative AI; automated outputs are limited to deterministic ticket states,
          timestamps, and operational summaries, which staff should verify against physical key
          tags and vehicle handovers.) Physical vehicle parking at partner hospitals, hotels, and
          malls remains subject to the terms displayed at the respective venue valet desk.
        </p>
      </section>

      {/* 5. Account Termination */}
      <section className="space-y-2">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          5. Account Suspension & Termination
        </h2>
        <p className="text-[#64748B]">
          {legal.developerName} or your venue manager may deactivate, suspend, or remove staff
          access when a shift or employment assignment ends, or immediately upon any breach of
          safety or acceptable-use rules. Users and guests may request deletion of their account
          or personal records at any time through{" "}
          <a
            href="/data-deletion"
            onClick={(e) => navigateTo("/data-deletion", e)}
            className="text-[#006B45] font-semibold hover:underline"
          >
            /data-deletion
          </a>{" "}
          or by emailing{" "}
          <a href={`mailto:${contact.email}`} className="text-[#006B45] font-semibold hover:underline break-all sm:break-normal">
            {contact.email}
          </a>
          .
        </p>
      </section>

      {/* 6. Governing Law */}
      <section className="space-y-2">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          6. Governing Law & Jurisdiction
        </h2>
        <p className="text-[#64748B]">
          These Terms are governed by the laws of <strong className="text-[#101820]">India</strong>.
          Any disputes arising out of or relating to the {legal.appName} app or website shall be
          subject to the exclusive jurisdiction of the competent courts in{" "}
          <strong className="text-[#101820]">{legal.jurisdiction}</strong>.
        </p>
      </section>
    </LegalLayout>
  );
}
