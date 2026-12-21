import React, { useState } from "react";
import { CheckCircle2, Mail, Smartphone, Globe, Send } from "lucide-react";
import LegalLayout from "../components/LegalLayout";
import { siteConfig } from "../config/siteConfig";

export default function DataDeletion() {
  const { legal, contact } = siteConfig;

  const [requestType, setRequestType] = useState("Staff Account & Profile Deletion");
  const [identifier, setIdentifier] = useState("");
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleDeletionSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim()) return;

    const subject = encodeURIComponent(
      `[${legal.appName}] Data Deletion Request – ${requestType}`
    );
    const body = encodeURIComponent(
      `Hello ${legal.developerName} Privacy Team,\n\nPlease delete my data associated with the ${legal.appName} app (${legal.packageName}).\n\n• Request Type: ${requestType}\n• Full Name: ${name || "Not provided"}\n• Registered Phone / Staff ID / Vehicle Plate: ${identifier}\n• Additional Details: ${notes || "None"}\n\nThank you.`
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
      <section className="p-4 sm:p-5 rounded-xl bg-[#EAF5EF]/80 border border-[#006B45]/25 text-xs sm:text-sm text-[#00452F] grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div>
          <span className="font-bold">App Name:</span> {legal.appName} ({legal.packageName})
        </div>
        <div>
          <span className="font-bold">Developer Name:</span> {legal.developerName}
        </div>
        <div>
          <span className="font-bold">Deletion Contact:</span>{" "}
          <a href={`mailto:${legal.grievanceEmail}`} className="underline font-semibold">
            {legal.grievanceEmail}
          </a>
        </div>
        <div>
          <span className="font-bold">Processing Time:</span> Within 7 business days (max 30 days)
        </div>
      </section>

      {/* 1. How to Delete Your Account or Data */}
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-[#00452F]">
          1. How to Delete Your Account or Data
        </h2>
        <p className="text-[#64748B]">
          You can delete your {legal.appName} account or valet records either directly inside the
          app (for authorized administrators/staff) or from this public web page with no login
          required:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Option A: In-App */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAF9] border border-slate-200/90 space-y-2">
            <div className="flex items-center gap-2 font-bold text-[#101820]">
              <Smartphone className="w-4 h-4 text-[#006B45]" />
              <span>Option A: In-App Deletion</span>
            </div>
            <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-[#64748B]">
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
          <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAF9] border border-slate-200/90 space-y-2">
            <div className="flex items-center gap-2 font-bold text-[#101820]">
              <Globe className="w-4 h-4 text-[#006B45]" />
              <span>Option B: Web or Email Request</span>
            </div>
            <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-[#64748B]">
              <li>
                Complete the <strong>Deletion Request Form</strong> below (or email{" "}
                <a
                  href={`mailto:${legal.grievanceEmail}`}
                  className="text-[#006B45] font-semibold hover:underline"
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
                We confirm deletion by email once completed (typically within{" "}
                <strong>7 business days</strong>).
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

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#F8FAF9] border-b border-slate-200 text-[#101820]">
                <th className="p-3 sm:p-3.5 font-bold">Data Category</th>
                <th className="p-3 sm:p-3.5 font-bold">Action Taken</th>
                <th className="p-3 sm:p-3.5 font-bold">Retention Window</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-[#64748B]">
              <tr>
                <td className="p-3 sm:p-3.5 font-medium text-[#101820]">
                  Staff Profile & Login Mapping
                  <span className="block text-xs text-[#64748B] font-normal">
                    Name, User ID, phone, email, license details, credentials
                  </span>
                </td>
                <td className="p-3 sm:p-3.5 text-[#006B45] font-semibold">
                  Permanently Deleted
                </td>
                <td className="p-3 sm:p-3.5">
                  Immediate in-app, or within 7–30 days via email request
                </td>
              </tr>
              <tr>
                <td className="p-3 sm:p-3.5 font-medium text-[#101820]">
                  Customer Valet Intakes, Tickets & Condition Photos
                  <span className="block text-xs text-[#64748B] font-normal">
                    Guest name, phone, vehicle plate/model, key tag, photo ref
                  </span>
                </td>
                <td className="p-3 sm:p-3.5 text-[#006B45] font-semibold">
                  Permanently Deleted
                </td>
                <td className="p-3 sm:p-3.5">
                  Auto-purged after <strong>{legal.retentionDays} days</strong>, or earlier on
                  request
                </td>
              </tr>
              <tr>
                <td className="p-3 sm:p-3.5 font-medium text-[#101820]">
                  Security Audit Events & Fee/Attendance Summaries
                  <span className="block text-xs text-[#64748B] font-normal">
                    Append-only ticket event timestamps, shift & settlement totals
                  </span>
                </td>
                <td className="p-3 sm:p-3.5 text-amber-700 font-semibold">
                  Temporarily Retained (Restricted)
                </td>
                <td className="p-3 sm:p-3.5">
                  Kept only as required for incident disputes, fraud prevention, or Indian
                  tax/accounting compliance, then purged
                </td>
              </tr>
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
            <p className="text-xs sm:text-sm text-[#64748B] max-w-lg mx-auto">
              Please click <strong>Send</strong> in your email client to deliver the request to{" "}
              <a
                href={`mailto:${legal.grievanceEmail}`}
                className="font-semibold text-[#006B45] underline"
              >
                {legal.grievanceEmail}
              </a>
              . If your email app did not open automatically, send your Phone Number or Staff ID
              directly to <strong>{legal.grievanceEmail}</strong>.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-2 text-xs font-semibold text-[#006B45] hover:underline"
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
              <div>
                <label
                  htmlFor="del-type"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  What would you like to delete? *
                </label>
                <select
                  id="del-type"
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#006B45]"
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

              <div>
                <label
                  htmlFor="del-id"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Phone Number, Staff ID, or Vehicle Plate *
                </label>
                <input
                  id="del-id"
                  type="text"
                  required
                  placeholder="e.g. +91 98XXX XXXXX or ST-108 or KL 07 AB 1234"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#006B45]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="del-name"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Full Name (Optional)
                </label>
                <input
                  id="del-name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#006B45]"
                />
              </div>

              <div>
                <label
                  htmlFor="del-notes"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Venue / Additional Notes (Optional)
                </label>
                <input
                  id="del-notes"
                  type="text"
                  placeholder="Venue name or approx. date"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#006B45]"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white bg-[#006B45] hover:bg-[#00452F] shadow-xs transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Request Data Deletion</span>
              </button>

              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent(`[${legal.appName}] Data Deletion Request`)}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#006B45] hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Or email {contact.email} directly</span>
              </a>
            </div>
          </form>
        )}
      </section>
    </LegalLayout>
  );
}
