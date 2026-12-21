import React, { useState } from "react";
import { CheckCircle2, Mail, Smartphone, Globe, Send } from "lucide-react";
import LegalLayout from "../components/LegalLayout";
import { siteConfig } from "../config/siteConfig";

const ALLOWED_REQUEST_TYPES = new Set([
  "Staff Account & Profile Deletion",
  "Customer Valet Ticket / Vehicle Record Deletion",
  "All Associated Personal Data",
]);

function cleanSingleLine(value, maxLen) {
  return String(value || "")
    .replace(/\p{Cc}+/gu, " ")
    .trim()
    .slice(0, maxLen);
}

export default function DataDeletion() {
  const { legal, contact } = siteConfig;

  const [requestType, setRequestType] = useState("Staff Account & Profile Deletion");
  const [identifier, setIdentifier] = useState("");
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const deletionRows = [
    {
      category: "Staff Profile & Login Mapping",
      details: "Name, User ID, phone, email, license details, credentials",
      action: "Permanently Deleted",
      actionTone: "text-[#006B45]",
      retention: "Immediate in-app, or within 7–30 days via email request",
    },
    {
      category: "Customer Valet Intakes, Tickets & Condition Photos",
      details: "Guest name, phone, vehicle plate/model, key tag, photo ref",
      action: "Permanently Deleted",
      actionTone: "text-[#006B45]",
      retention: `Auto-purged after ${legal.retentionDays} days, or earlier on request`,
    },
    {
      category: "Security Audit Events & Fee/Attendance Summaries",
      details: "Append-only ticket event timestamps, shift & settlement totals",
      action: "Temporarily Retained (Restricted)",
      actionTone: "text-amber-800",
      retention:
        "Kept only as required for incident disputes, fraud prevention, or Indian tax/accounting compliance, then purged",
    },
  ];

  const handleDeletionSubmit = (e) => {
    e.preventDefault();
    const safeType = ALLOWED_REQUEST_TYPES.has(requestType)
      ? requestType
      : "Staff Account & Profile Deletion";
    const safeIdentifier = cleanSingleLine(identifier, 80);
    const safeName = cleanSingleLine(name, 80);
    const safeNotes = cleanSingleLine(notes, 250);
    if (!safeIdentifier) return;

    const subject = encodeURIComponent(
      `[${legal.appName}] Data Deletion Request – ${safeType}`
    );
    const body = encodeURIComponent(
      `Hello ${legal.developerName} Privacy Team,\n\nPlease delete my data associated with the ${legal.appName} app (${legal.packageName}).\n\n• Request Type: ${safeType}\n• Full Name: ${safeName || "Not provided"}\n• Registered Phone / Staff ID / Vehicle Plate: ${safeIdentifier}\n• Additional Details: ${safeNotes || "None"}\n\nThank you.`
    );

    setSubmitted(true);
    window.location.href = `mailto:${legal.grievanceEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <LegalLayout
      currentPath="/data-deletion"
      badge="Account & Data Controls"
      title="Account & Data Deletion"
      subtitle={`Request deletion of your account or personal valet records for ${legal.appName} (${legal.packageName}), published by ${legal.developerName}.`}
    >
      {/* Google Play Mandatory App & Developer Identity Box */}
      <section className="p-4 sm:p-5 rounded-xl bg-[#EAF5EF]/80 border border-[#006B45]/25 text-sm text-[#00452F] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="min-w-0 break-words">
          <span className="font-bold">App Name:</span> {legal.appName} ({legal.packageName})
        </div>
        <div className="min-w-0 break-words">
          <span className="font-bold">Developer Name:</span> {legal.developerName}
        </div>
        <div className="min-w-0 break-words">
          <span className="font-bold">Deletion Contact:</span>{" "}
          <a
            href={`mailto:${legal.grievanceEmail}`}
            className="inline-flex items-center min-h-11 underline font-semibold break-all sm:break-normal"
          >
            {legal.grievanceEmail}
          </a>
        </div>
        <div className="min-w-0 break-words">
          <span className="font-bold">Processing Time:</span> Target 7 business days (max 30 days; within 90-day DPDP Act limit)
        </div>
      </section>

      {/* 1. How to Delete Your Account or Data */}
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          1. How to Delete Your Account or Data
        </h2>
        <p className="text-[#475569] max-w-[68ch]">
          You can delete your {legal.appName} account or valet records either directly inside the
          app (for authorized administrators/staff) or from this public web page with no login
          required:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Option A: In-App */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAF9] border border-slate-200/90 space-y-2 min-w-0">
            <div className="flex items-center gap-2 font-bold text-[#101820]">
              <Smartphone className="w-4 h-4 text-[#006B45] shrink-0" />
              <span>Option A: In-App Deletion</span>
            </div>
            <ol className="list-decimal pl-5 space-y-1.5 text-sm text-[#475569]">
              <li>
                <strong>Staff / Operator Account:</strong> Open{" "}
                <strong className="text-[#101820]">{legal.appName}</strong> as an Administrator,
                go to <strong className="text-[#101820]">Staff Management</strong>, select the
                staff member, and tap <strong className="text-[#101820]">Delete</strong>. This
                immediately deletes the profile from Cloud Firestore.
              </li>
              <li>
                <strong>Valet Intake / Ticket:</strong> Open{" "}
                <strong className="text-[#101820]">Key Handover / Intake Details</strong> and tap{" "}
                <strong className="text-[#101820]">Delete Intake</strong> to immediately remove
                the vehicle intake and ticket record.
              </li>
            </ol>
          </div>

          {/* Option B: Web / Email */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAF9] border border-slate-200/90 space-y-2 min-w-0">
            <div className="flex items-center gap-2 font-bold text-[#101820]">
              <Globe className="w-4 h-4 text-[#006B45] shrink-0" />
              <span>Option B: Web or Email Request</span>
            </div>
            <ol className="list-decimal pl-5 space-y-1.5 text-sm text-[#475569]">
              <li>
                Complete the <strong>Deletion Request Form</strong> below (or email{" "}
                <a
                  href={`mailto:${legal.grievanceEmail}`}
                  className="text-[#006B45] font-semibold hover:underline break-all sm:break-normal"
                >
                  {legal.grievanceEmail}
                </a>{" "}
                directly).
              </li>
              <li>
                Include your <strong>Staff User ID</strong>,{" "}
                <strong>registered mobile number</strong>, or{" "}
                <strong>vehicle registration number</strong> so we can locate and verify your
                record.
              </li>
              <li>
                <strong>Identity Verification:</strong> To prevent unauthorized third-party
                deletions, we verify ownership before erasing records—typically via a confirmation
                call or WhatsApp message to the registered mobile number, or venue manager
                confirmation for staff accounts.
              </li>
              <li>
                Once verified, we confirm deletion by email (target{" "}
                <strong>7 business days</strong>, maximum <strong>30 days</strong>, within the
                90-day India DPDP Act statutory timeline).
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* 2. What Data Is Deleted vs. Retained */}
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          2. What Data Is Deleted vs. Retained
        </h2>

        {/* Stacked card layout on small phones (< sm) */}
        <div className="space-y-3 sm:hidden">
          {deletionRows.map((row) => (
            <div
              key={row.category}
              className="p-4 rounded-xl bg-[#F8FAF9] border border-slate-200 space-y-2 text-sm"
            >
              <div>
                <p className="font-bold text-[#101820]">{row.category}</p>
                <p className="text-xs text-[#475569] mt-0.5">{row.details}</p>
              </div>
              <div className="pt-2 border-t border-slate-200/80 flex flex-col gap-1">
                <p className={`text-xs font-bold ${row.actionTone}`}>
                  Status: {row.action}
                </p>
                <p className="text-xs text-[#475569]">
                  <strong className="text-[#101820]">Retention:</strong> {row.retention}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Table layout on sm and up */}
        <div className="hidden sm:block overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAF9] border-b border-slate-200 text-[#101820]">
                <th className="p-3.5 font-bold">Data Category</th>
                <th className="p-3.5 font-bold">Action Taken</th>
                <th className="p-3.5 font-bold">Retention Window</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-[#475569]">
              {deletionRows.map((row) => (
                <tr key={row.category}>
                  <td className="p-3.5 font-medium text-[#101820]">
                    {row.category}
                    <span className="block text-xs text-[#475569] font-normal mt-0.5">
                      {row.details}
                    </span>
                  </td>
                  <td className={`p-3.5 font-semibold ${row.actionTone}`}>
                    {row.action}
                  </td>
                  <td className="p-3.5">{row.retention}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Deletion Request Form */}
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          3. Submit a Data Deletion Request
        </h2>

        {submitted ? (
          <div className="p-6 rounded-xl bg-[#EAF5EF] border border-[#006B45]/25 text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-[#006B45] mx-auto" />
            <h3 className="text-base font-bold text-[#00452F]">
              Deletion Request Prepared in Your Email App
            </h3>
            <p className="text-sm text-[#475569] max-w-lg mx-auto">
              Please click <strong>Send</strong> in your email client to deliver the request to{" "}
              <a
                href={`mailto:${legal.grievanceEmail}`}
                className="font-semibold text-[#006B45] underline break-all sm:break-normal"
              >
                {legal.grievanceEmail}
              </a>
              . If your email app did not open automatically, send your Phone Number or Staff ID
              directly to <strong className="break-all sm:break-normal">{legal.grievanceEmail}</strong>.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="no-print mt-2 inline-flex items-center justify-center min-h-11 px-4 text-sm font-semibold text-[#006B45] hover:underline"
            >
              Submit another request
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleDeletionSubmit}
            className="p-5 sm:p-6 rounded-2xl bg-[#F8FAF9] border border-slate-200/90 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="min-w-0">
                <label
                  htmlFor="del-type"
                  className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1"
                >
                  What would you like to delete? *
                </label>
                <select
                  id="del-type"
                  name="requestType"
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value)}
                  className="w-full min-h-11 px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#006B45]"
                >
                  <option value="Staff Account & Profile Deletion">
                    Staff Account &amp; Profile (Full Account Deletion)
                  </option>
                  <option value="Customer Valet Ticket / Vehicle Record Deletion">
                    Customer Valet Ticket / Vehicle Record (Partial Data)
                  </option>
                  <option value="All Associated Personal Data">
                    All Personal Data Associated With My Phone Number
                  </option>
                </select>
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="del-id"
                  className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1"
                >
                  Phone Number, Staff ID, or Vehicle Plate *
                </label>
                <input
                  id="del-id"
                  name="identifier"
                  type="text"
                  autoComplete="tel"
                  required
                  maxLength={80}
                  placeholder="e.g. +91 98XXX XXXXX or ST-108"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full min-h-11 px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-base sm:text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#006B45]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="min-w-0">
                <label
                  htmlFor="del-name"
                  className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1"
                >
                  Full Name (Optional)
                </label>
                <input
                  id="del-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={80}
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full min-h-11 px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-base sm:text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#006B45]"
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="del-notes"
                  className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1"
                >
                  Venue / Additional Notes (Optional)
                </label>
                <input
                  id="del-notes"
                  name="notes"
                  type="text"
                  maxLength={250}
                  placeholder="Venue name or approx. date"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full min-h-11 px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-base sm:text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#006B45]"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="no-print w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 px-5 py-3 rounded-xl font-bold text-sm sm:text-base text-white bg-[#006B45] hover:bg-[#00452F] shadow-xs transition-all active:scale-[0.98]"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>Request Data Deletion</span>
              </button>

              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent(`[${legal.appName}] Data Deletion Request`)}`}
                className="inline-flex items-center gap-1.5 min-h-11 text-xs sm:text-sm font-semibold text-[#006B45] hover:underline break-all sm:break-normal"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>Or email {contact.email} directly</span>
              </a>
            </div>
          </form>
        )}
      </section>
    </LegalLayout>
  );
}
