/* ============================================================
   🗂 Castellanos v. Hollis: the Med Sum & Demand practice case
   The same fictional file, answer key and rubric as the Case Workspace on medsumanddemandtraining
   (build/workspace/answer_key.json), written out here so the Demand Desk can run it inside the page:
   every document the trainee opens, every email, fax and call that arrives, and every expected result.
   Sets window.MDCASE.
   ============================================================ */
(function (g) {
  "use strict";

  const FOLDERS = [
    ["01", "01 Intake & Retainer"],
    ["02", "02 Police & Liability"],
    ["03", "03 Insurance & Payers"],
    ["04", "04 Medical Records"],
    ["05", "05 Medical Bills"],
    ["06", "06 Wages & Damages"],
    ["07", "07 Demand Packet"],
    ["08", "08 Correspondence"],
    ["09", "09 Duplicates & not used"],
  ];

  const PEOPLE = {
    bennett: { name: "Attorney Bennett", role: "Supervising attorney", ic: "⚖️", ext: "x201" },
    webb: { name: "Marcus Webb", role: "Case Manager (treatment phase)", ic: "🗂", ext: "x214" },
    kemper: { name: "Paul Kemper", role: "Adjuster, Pinecrest Mutual Insurance Co.", ic: "🏢", ext: "(555) 410-8834" },
    nora: { name: "Nora Castellanos", role: "Client", ic: "🙋", ext: "(555) 731-0448" },
    seacliff: { name: "Rosa, Billing", role: "Seacliff Pain Management", ic: "🏥", ext: "(555) 309-5521" },
    northwind: { name: "Recovery Unit", role: "Northwind Health", ic: "🩺", ext: "recovery@northwind.example" },
    records: { name: "Records Desk", role: "Fax line", ic: "📠", ext: "Fax 1" },
    lead: { name: "Team Lead", role: "Demand Team", ic: "🧭", ext: "x200" },
  };

  // ---------- documents: what each file says, page by page (p = Bates page or page label, t = text) ----------
  const DOCS = [
    { id: "DW01", arrived: "Handoff memo - Castellanos (M. Webb).pdf", in: "incoming", dates: ["2026-10-19"], source: "Marcus Webb", doc: "Handoff Memo", belongs: "01", is: "Case handoff memo from Marcus Webb, 10/19/2026",
      pages: [{ p: "1 of 1", t: `INTERNAL MEMO, CASE HANDOFF
To: Demand Specialist      From: Marcus Webb, Case Manager      Date: 10/19/2026
Re: Nora Castellanos v. Derek Hollis · Pinecrest claim PM-26-0527741

Treatment phase is closed. Dr. Okafor (Westridge Orthopedic) placed Nora at MMI on 09/04/2026. She signed her impact statement 10/14. Everything I have is in 01 Incoming, unsorted, as it came off the fax and the portal.

Providers: Fairhaven General Hospital ED, Fairhaven Emergency Physicians, Cornerstone Spine & Chiropractic (LOP), Brightline Imaging (MRI), Westridge Orthopedic Associates, Seacliff Pain Management (LOP, ESI 07/24).
Payers: Granite Ridge PIP ($2,750, exhausted), Northwind Health (sent a reimbursement notice).
Liability: Pinecrest accepted 04/16. Limits letter came 07/29.

Attorney Bennett wants the demand out this week. She'll tell you the number.
I'm on the treatment-phase desk all week. Ping me with anything about how treatment went. Legal questions and corrections go to Attorney Bennett.
— MW` }] },
    { id: "DW02", arrived: "Intake_Castellanos_Nora.pdf", in: "incoming", dates: ["2026-04-01"], source: "Client Intake", doc: "Intake Summary", belongs: "01", is: "Client intake summary, 04/01/2026",
      pages: [{ p: "1 of 2", t: `CLIENT INTAKE SUMMARY          Taken: 04/01/2026 by M. Webb (phone)

Client: Nora Castellanos     DOB: 06/11/1991     Phone: (555) 731-0448
Address: 2207 Willowbrook Drive, Fairhaven
Employer: Fairhaven Unified School District, instructional aide, $30.80/hr, 8 hrs/day

Date of incident: 03/29/2026
Type: Motor vehicle, rear-end. Client was stopped at a red light at Cedar St & 3rd Ave.
Other driver: Derek Hollis (Pinecrest Mutual)
Police: Fairhaven PD responded. Report number to follow.

Injuries reported: neck pain, pain into right arm, headaches
Treatment so far: Fairhaven General Hospital ER same day; starting chiropractic at Cornerstone Spine 03/31
Health insurance: Northwind Health    PIP: Granite Ridge Insurance ($2,750)` },
        { p: "2 of 2", t: `Prior injuries / prior claims: "None really, maybe a strain a while back."
Prior accidents: none
Household: married, one son (age 3)
Missed work: yes, out since the accident

Notes: Client very anxious about bills. Explained LOP for chiro. Retainer and HIPAA signed today.` }] },
    { id: "DW03", arrived: "Retainer+HIPAA signed.pdf", in: "incoming", dates: ["2026-04-01"], source: "Client", doc: "Retainer and HIPAA Authorization", belongs: "01", is: "Retainer and HIPAA authorization, signed 04/01/2026",
      pages: [{ p: "1 of 3", t: `CONTINGENCY FEE AGREEMENT
Client: Nora Castellanos     Matter: Motor vehicle collision
The client retains the firm to pursue all claims arising from the collision… [standard terms]
Signed: Nora Castellanos, 04/01/2026      Accepted: Attorney Bennett` }, { p: "2–3 of 3", t: `AUTHORIZATION FOR RELEASE OF PROTECTED HEALTH INFORMATION (HIPAA)
Patient: Nora Castellanos   DOB 06/11/1991
Release to: the firm, for purposes of the client's injury claim only.
Expires: two years from signing.
Signed: Nora Castellanos, 04/01/2026` }] },
    { id: "DW04", arrived: "FPD report 26-031477.pdf", in: "incoming", dates: ["2026-03-28"], source: "Fairhaven Police Department", doc: "Police Report", belongs: "02", is: "Police report FPD-26-044812, 03/28/2026",
      pages: [{ p: "1 of 4", t: `FAIRHAVEN POLICE DEPARTMENT · TRAFFIC COLLISION REPORT          Report No. FPD-26-044812
Date: 03/28/2026 (Saturday)   Time: 17:42   Location: Cedar St & 3rd Ave

UNIT 1: Nora Castellanos, 2018 Toyota RAV4. Stopped for a red signal, northbound Cedar St.
UNIT 2: Derek Hollis, 2020 Chevrolet Silverado. Insurer: Pinecrest Mutual Insurance Co.

Narrative: Unit 2 failed to stop and struck the rear of Unit 1, which was stopped for the red signal. Moderate rear damage to Unit 1.
Statement, Driver 2: "I looked down at my phone for a second and she was just stopped there."
Statement, Driver 1: "I was stopped at the light and got hit hard from behind."
Injuries: Driver 1 complained of neck pain. Declined ambulance; transported by spouse to Fairhaven General Hospital.
Citation: Driver 2 cited, Following Too Closely.` }, { p: "2–4 of 4", t: `Diagram: Unit 1 stopped at the limit line; Unit 2 impact to rear center.
Witness: none listed. Officer: Ofc. R. Lindqvist #4471.` }] },
    { id: "DW05", arrived: "Photos log.pdf", in: "incoming", dates: ["2026-03-28"], source: "Client", doc: "Photo Log", belongs: "02", is: "Photo log, scene and vehicles",
      pages: [{ p: "1 of 1", t: `PHOTO LOG · Castellanos collision 03/28/2026 (taken by client and spouse)
P-1  Rear bumper of Toyota RAV4, crushed and pushed in
P-2  Liftgate misaligned, tail-light cracked
P-3  Front of F-150 at the scene
P-4  Intersection of Cedar St & 3rd Ave, signal visible
P-5  Client's car seat in the back row (son not in car)
P-6  Repair estimate first page: $8,153.40` }] },
    { id: "DW06", arrived: "Pinecrest ltr 04-02-2026.pdf", in: "incoming", dates: ["2026-04-16"], source: "Pinecrest Mutual", doc: "Liability Acceptance", belongs: "03", is: "Pinecrest liability acceptance, 04/16/2026",
      pages: [{ p: "1 of 1", t: `PINECREST MUTUAL INSURANCE CO.                     04/16/2026
Re: Your client Nora Castellanos · Our insured Derek Hollis · Claim PM-26-0527741 · Date of loss 03/28/2026

We have completed our liability investigation and accept liability for this loss on behalf of our insured. Please send your demand with supporting records and bills when your client has completed treatment.
Paul Kemper, Senior Claims Adjuster · (555) 410-8834` }] },
    { id: "DW07", arrived: "Pinecrest limits ltr.pdf", in: "incoming", dates: ["2026-07-29"], source: "Pinecrest Mutual", doc: "Policy Limits Letter", belongs: "03", is: "Pinecrest policy limits letter, 07/29/2026",
      pages: [{ p: "1 of 1", t: `PINECREST MUTUAL INSURANCE CO.                     07/29/2026
Claim PM-26-0527741 · Insured Derek Hollis
In response to your request, the bodily injury liability limits of our insured's policy are $110,000 per person / $330,000 per occurrence. No umbrella policy is on file.
Paul Kemper, Senior Claims Adjuster` }] },
    { id: "DW08", arrived: "GraniteRidge PIP log.pdf", in: "incoming", dates: ["2026-09-29"], source: "Granite Ridge Insurance", doc: "PIP Payment Log", belongs: "03", is: "Granite Ridge PIP payment log",
      pages: [{ p: "1 of 1", t: `GRANITE RIDGE INSURANCE · PIP PAYMENT LOG          Printed 09/29/2026
Insured: Nora Castellanos   Claim PIP-6624-26   PIP limit: $2,750.00

05/04/2026  Fairhaven Emergency Physicians   DOS 03/28/2026   $1,232.00
05/19/2026  Brightline Imaging                DOS 04/13/2026   $1,518.00
                                             Total paid:      $2,750.00
PIP benefits exhausted 05/19/2026. Under the policy, PIP has no right of reimbursement from the bodily injury recovery.` }] },
    { id: "DW09", arrived: "Northwind notice.pdf", in: "incoming", dates: ["2026-08-26"], source: "Northwind Health", doc: "Reimbursement Claim Notice", belongs: "03", is: "Northwind Health reimbursement claim notice",
      pages: [{ p: "1 of 1", t: `NORTHWIND HEALTH · RECOVERY UNIT                  08/26/2026
Member: Nora Castellanos · Incident date 03/28/2026 · Recovery file BH-R-55102

We have paid accident-related claims and assert our right of reimbursement from any recovery:
  Fairhaven General Hospital      DOS 03/28/2026   $2,200.00
  Westridge Orthopedic Associates  DOS 05/04/2026     $412.50
  Westridge Orthopedic Associates  DOS 09/04/2026     $220.00
  Total paid to date:                            $2,832.50
This amount may increase. Request a final lien amount before disbursing any settlement.` }] },
    // ---------- medical records (Bates CASTELLANOS 0001–0066) ----------
    { id: "DW10", arrived: "FAX_2026-08-26_0931.pdf", in: "incoming", dates: ["2026-03-28"], source: "Fairhaven General Hospital", doc: "ED Record", belongs: "04", bates: [1, 9], is: "Fairhaven General Hospital ED record, 03/28/2026",
      pages: [
        { p: 1, t: `FAIRHAVEN GENERAL HOSPITAL · EMERGENCY DEPARTMENT
Patient: Nora Castellanos   DOB 06/11/1991   Arrival: 03/28/2026 18:31 by private vehicle
Chief complaint: neck pain after MVC
HPI: 34 y/o F, restrained driver, stopped at a red light, rear-ended at moderate speed approx. 1 hour PTA. Neck pain 7/10, worse with turning, tingling into right forearm. No LOC.` },
        { p: "2–4", t: `Exam: paraspinal cervical tenderness bilaterally, ROM limited by pain. Strength 5/5. Sensation intact. Reflexes symmetric.
Imaging: CT cervical spine without contrast: no acute fracture or malalignment.` },
        { p: "5–7", t: `Diagnosis: acute cervical strain (S16.1XXA); motor vehicle collision.
Rx: cyclobenzaprine 5 mg; ibuprofen 600 mg. Soft collar not given.
Disposition: discharged home 21:05. Follow up with primary care or chiropractor in 2–3 days. Return for weakness or numbness.` },
        { p: "8–9", t: `Discharge instructions and signature pages. ED physician: Fairhaven Emergency Physicians group (billed separately).` }] },
    { id: "DW11", arrived: "HarborSpine_old records.pdf", in: "incoming", dates: ["2025-01-08", "2025-01-29"], source: "Cornerstone Spine & Chiropractic", doc: "2025 Prior Records", belongs: "04", bates: [10, 11], is: "Cornerstone Spine & Chiropractic 2025 prior records (low back strain, 01/08–01/29/2025)",
      pages: [
        { p: 10, t: `CORNERSTONE SPINE & CHIROPRACTIC · INITIAL EXAM 01/08/2025
Patient: Nora Castellanos. Complaint: low back pain after lifting a box at home, 3 days.
Dx: lumbar strain (S39.012A). Cervical spine: no complaints, full ROM.
Plan: 3 visits, home exercises.` },
        { p: 11, t: `Visits 01/15/2025 and 01/29/2025: low back pain 1/10 → 0/10. "Feels back to normal."
01/29/2025: RESOLVED. Discharged from care.` }] },
    { id: "DW12", arrived: "scan0042.pdf", in: "incoming", dates: ["2026-03-31", "2026-05-28"], source: "Cornerstone Spine & Chiropractic", doc: "2026 Records", belongs: "04", bates: [12, 38], is: "Cornerstone Spine & Chiropractic 2026 records, 03/31–05/28/2026",
      pages: [
        { p: "12–15", t: `CORNERSTONE SPINE & CHIROPRACTIC · INITIAL EXAM 03/31/2026 · Dr. Maya Brandt, DC
History: rear-ended 03/28/2026 while stopped. Neck pain 7/10 with pain and tingling into the right arm; headaches. Seen at Fairhaven General ED.
Prior: lumbar strain 01/2025, resolved. No prior neck complaints.
Exam: cervical ROM reduced 40%; right Spurling's provokes arm pain; muscle spasm C3–T1.
Dx: cervical sprain/strain; rule out disc injury.
Plan: chiropractic care 3x/week for 8 weeks; order MRI cervical spine; off work, re-evaluate 04/14.` },
        { p: "16–25", t: `DAILY TREATMENT NOTES 04/01, 04/03, 04/06, 04/08, 04/10/2026 (two pages each)
Adjustments, electric stim, traction. Neck pain 7/10 → 6/10. Right arm tingling persists.` },
        { p: 26, t: `RE-EVALUATION 04/14/2026 · Dr. Brandt
MRI reviewed (Brightline 04/13). Neck pain 5/10, ROM improved to 70%.
Work: released to return to work 04/17/2026, no lifting over 20 lbs for 4 weeks.
Continue care 3x/week. Refer to orthopedics for radicular symptoms.` },
        { p: "27–37", t: `DAILY TREATMENT NOTES 04/17 through 05/25/2026 (16 visits)
Pain trending 5/10 → 3/10. Arm tingling intermittent. Home exercise program added 05/06.` },
        { p: 38, t: `DISCHARGE 05/28/2026 · Dr. Brandt
Total visits 03/31–05/28/2026: 24. Neck pain 3/10, improved. ROM 85%.
Patient reports she cannot keep coming 3x/week: her childcare arrangement ended and she has no one to watch her son during appointments.
Discharged to home exercise program; return or see orthopedics if symptoms worsen.` }] },
    { id: "DW13", arrived: "Brightline MRI report.pdf", in: "incoming", dates: ["2026-04-13"], source: "Brightline Imaging", doc: "MRI Cervical Spine", belongs: "04", bates: [39, 41], is: "Brightline Imaging MRI cervical spine report, 04/13/2026",
      pages: [
        { p: "39–40", t: `BRIGHTLINE IMAGING · MRI CERVICAL SPINE WITHOUT CONTRAST · 04/13/2026
Ordered by: Dr. Maya Brandt, DC   Indication: neck pain with right arm paresthesia after MVC 03/28/2026
Technique: multiplanar multisequence images.
Findings: alignment normal. C2-3 through C4-5 unremarkable. C6-7, C7-T1 unremarkable.` },
        { p: 41, t: `C5-6: 3 mm central disc protrusion contacting the ventral thecal sac, with mild right foraminal narrowing. No cord signal abnormality.
IMPRESSION:
1. 3 mm central disc protrusion at C5-6 with mild right foraminal narrowing.
2. No fracture.
Radiologist: H. Amari, MD` }] },
    { id: "DW13-DUP", arrived: "FAX_2026-09-02_1415.pdf", in: "incoming", dates: ["2026-04-13"], source: "Brightline Imaging", doc: "MRI Report (duplicate fax)", belongs: "09", is: "Duplicate fax of the Brightline MRI report (same 3 pages): keep one copy, don't Bates it twice",
      pages: [{ p: "1–3", t: `[Fax header 09/16/2026 14:15 · Brightline Imaging · 3 pages]
BRIGHTLINE IMAGING · MRI CERVICAL SPINE WITHOUT CONTRAST · 04/13/2026
… same report, same three pages as "Brightline MRI report.pdf" …
IMPRESSION: 1. 3 mm central disc protrusion at C5-6 with mild right foraminal narrowing. 2. No fracture.` }] },
    { id: "DW14", arrived: "WOA records Castellanos.pdf", in: "incoming", dates: ["2026-05-04", "2026-09-04"], source: "Westridge Orthopedic Associates", doc: "Records", belongs: "04", bates: [42, 59], is: "Westridge Orthopedic Associates records, 05/04 and 09/04/2026",
      pages: [
        { p: "42–51", t: `WESTRIDGE ORTHOPEDIC ASSOCIATES · New-patient packet 05/04/2026
Intake questionnaire, pain diagram (neck and right arm), medication list, insurance cards.
Past history (0045): "low back strain Jan 2025, resolved, no treatment since." No prior neck injury.` },
        { p: 52, t: `CONSULTATION 05/04/2026 · Samuel Okafor, MD (orthopedic spine)
Referred by Dr. Brandt for right arm symptoms. Rear-end MVC 03/28/2026. Neck pain 5/10, numbness right thumb and index finger.` },
        { p: 53, t: `Exam: positive Spurling's test on the right. Right biceps and brachioradialis reflexes 1+ (left 2+). Decreased sensation to light touch, right thumb (C6 dermatome). Grip 4+/5 right.` },
        { p: 54, t: `MRI 04/13/2026 reviewed: 3 mm central disc protrusion at C5-6 with right foraminal narrowing, consistent with exam.` },
        { p: 55, t: `ASSESSMENT: C5-6 disc protrusion with right C6 radiculopathy.
CAUSATION: Within a reasonable degree of medical probability, Ms. Castellanos's C5-6 disc protrusion with right C6 radiculopathy was caused by the 03/28/2026 motor vehicle collision. Her January 2025 lumbar strain involved a different region of the spine and had resolved.
Plan: finish chiropractic course; refer to pain management for an epidural steroid injection if radicular symptoms persist. Recheck after treatment.` },
        { p: 56, t: `FOLLOW-UP 09/04/2026 · Dr. Okafor
Interval: ESI at Seacliff 07/24 helped. Neck pain 2/10, arm numbness occasional. Sleep still interrupted by neck pain some nights.` },
        { p: 57, t: `MMI: Patient has reached maximum medical improvement as of today.
FUTURE CARE: Within a reasonable degree of medical probability she will need up to 2 additional cervical epidural steroid injections over the next 2 years for flare-ups, at approximately $4,290.00 each (total $8,580.00).` },
        { p: 58, t: `Work: full duty, no restrictions. Return PRN. — A. Okafor, MD` },
        { p: 59, t: `REFERRAL 05/04/2026 · To: Seacliff Pain Management
Please evaluate for cervical ESI, C5-6, right radicular symptoms, if not resolved after chiropractic course. — A. Okafor, MD` }] },
    { id: "DW15", arrived: "Seacliff_PM_records.pdf", in: "incoming", dates: ["2026-07-10", "2026-07-24"], source: "Seacliff Pain Management", doc: "Records", belongs: "04", bates: [60, 66], is: "Seacliff Pain Management records, 07/10 and 07/24/2026",
      pages: [
        { p: 60, t: `SEACLIFF PAIN MANAGEMENT · NEW PATIENT 07/10/2026 · R. Osei, MD
Referred by Dr. Okafor (05/04). Patient stopped chiropractic 05/28 (childcare). Since then neck pain has continued and is getting worse, now 6/10, with right arm numbness returning, especially at night.` },
        { p: "61–63", t: `Exam: positive right Spurling's; decreased sensation right C6.
Plan: interlaminar cervical epidural steroid injection C5-6 under fluoroscopy. Consent reviewed. LOP on file.` },
        { p: 64, t: `PROCEDURE NOTE 07/24/2026 · Cervical interlaminar epidural steroid injection, C5-6 (CPT 62321), fluoroscopic guidance.
Pre-procedure pain: 6/10.` },
        { p: "65–66", t: `Tolerated well, no complications. Post-procedure pain: 2/10.
Follow-up with Dr. Okafor. May repeat for flare-ups.` }] },
    // ---------- bills ----------
    { id: "DW16", arrived: "FGH UB04.pdf", in: "incoming", dates: ["2026-03-28"], source: "Fairhaven General Hospital", doc: "Itemized Statement (UB-04)", belongs: "05", is: "Fairhaven General Hospital itemized statement (UB-04), 03/28/2026",
      pages: [{ p: "1 of 1", t: `FAIRHAVEN GENERAL HOSPITAL · UB-04 ITEMIZED STATEMENT · Patient Nora Castellanos · DOS 03/28/2026
0450 Emergency room level 4            $2,541.00
0350 CT cervical spine w/o contrast    $2,354.00
0250 Pharmacy                            $176.00
0300 Laboratory                          $264.00
TOTAL CHARGES                          $5,335.00
Northwind Health contractual adjustment  -$2,530.00
Northwind Health payment                 -$2,200.00
Patient payment (deductible) 05/12/2026     -$605.00
BALANCE                                     $0.00` }] },
    { id: "DW17", arrived: "FEP 1500.pdf", in: "incoming", dates: ["2026-03-28"], source: "Fairhaven Emergency Physicians", doc: "Statement (CMS-1500)", belongs: "05", is: "Fairhaven Emergency Physicians statement (CMS-1500)",
      pages: [{ p: "1 of 1", t: `FAIRHAVEN EMERGENCY PHYSICIANS · CMS-1500 · Patient Nora Castellanos
DOS 03/28/2026  99284 ED visit, high complexity     $1,232.00
Paid by Granite Ridge Insurance (PIP) 05/04/2026   -$1,232.00
BALANCE                                             $0.00` }] },
    { id: "DW18", arrived: "receipt - main street pharmacy.pdf", in: "incoming", dates: ["2026-03-28"], source: "Main Street Pharmacy", doc: "Receipt", belongs: "05", is: "Main Street Pharmacy receipt, 03/28/2026",
      pages: [{ p: "1 of 1", t: `MAIN STREET PHARMACY · 03/28/2026 22:14
cyclobenzaprine 5 mg #30     $46.09
ibuprofen 600 mg #60         $48.95
TOTAL PAID (card ****2231)   $95.04` }] },
    { id: "DW19", arrived: "CSC ledger LOP.pdf", in: "incoming", dates: ["2026-09-24"], source: "Cornerstone Spine & Chiropractic", doc: "Ledger", belongs: "05", is: "Cornerstone Spine ledger (LOP; includes the 2025 charges)",
      pages: [{ p: "1 of 2", t: `CORNERSTONE SPINE & CHIROPRACTIC · PATIENT LEDGER · Nora Castellanos · Printed 09/24/2026
01/08/2025  Exam, new patient                 $137.50   (self-pay, unpaid)
01/15/2025  Treatment                          $88.00
01/29/2025  Treatment                          $88.00
            2025 subtotal                     $313.50
03/31/2026–05/28/2026  24 visits × $264.00   $6,336.00   LOP on file 03/31/2026
Payments: none
ACCOUNT BALANCE                             $6,649.50` }, { p: "2 of 2", t: `Visit detail 2026: 03/31, 04/01, 04/03, 04/06, 04/08, 04/10, 04/14, 04/17, 04/20, 04/22, 04/24, 04/27, 04/29, 05/01, 05/06, 05/08, 05/11, 05/13, 05/15, 05/18, 05/20, 05/22, 05/25, 05/28 · $264.00 each (CPT 98941, 97014, 97012)` }] },
    { id: "DW20", arrived: "Brightline acct ledger.pdf", in: "incoming", dates: ["2026-09-24"], source: "Brightline Imaging", doc: "Ledger", belongs: "05", is: "Brightline Imaging ledger (lists the MRI twice)",
      pages: [{ p: "1 of 1", t: `BRIGHTLINE IMAGING · ACCOUNT LEDGER · Nora Castellanos · Printed 09/24/2026
04/13/2026  72141 MRI cervical spine w/o contrast   $2,640.00
04/16/2026  72141 MRI cervical spine w/o contrast   $2,640.00   (re-posted)
05/19/2026  Payment, Granite Ridge PIP              -$1,518.00
BALANCE DUE                                        $3,762.00` }] },
    { id: "DW21", arrived: "WOA ledger.pdf", in: "incoming", dates: ["2026-09-28"], source: "Westridge Orthopedic Associates", doc: "Ledger", belongs: "05", is: "Westridge Orthopedic ledger",
      pages: [{ p: "1 of 1", t: `WESTRIDGE ORTHOPEDIC ASSOCIATES · LEDGER · Nora Castellanos · Printed 09/28/2026
05/04/2026  99204 New patient consult     $715.00
            Northwind adjustment        -$275.00
            Northwind payment           -$412.50
            Patient copay                 -$27.50
09/04/2026  99214 Follow-up               $357.50
            Northwind adjustment        -$137.50
            Northwind payment           -$220.00
BALANCE                                    $0.00` }] },
    { id: "DW22", arrived: "Seacliff stmt 08-28.pdf", in: "incoming", dates: ["2026-09-11"], source: "Seacliff Pain Management", doc: "Balance Statement", belongs: "05", is: "Seacliff balance-due statement, 09/11/2026 (not itemized)",
      pages: [{ p: "1 of 1", t: `SEACLIFF PAIN MANAGEMENT · STATEMENT 09/11/2026
Patient: Nora Castellanos     Account 38-2264     LOP on file
PREVIOUS BALANCE   $4,757.50
NEW CHARGES            $0.00
AMOUNT DUE         $4,757.50
Please remit. Questions: (555) 309-5521` }] },
    { id: "DW24", arrived: "Elmwood FP stmt.pdf", in: "incoming", dates: ["2026-05-16"], source: "Elmwood Family Practice", doc: "Statement", belongs: "05", is: "Elmwood Family Practice statement, 05/16/2026 wellness exam (unrelated)",
      pages: [{ p: "1 of 1", t: `ELMWOOD FAMILY PRACTICE · STATEMENT · Nora Castellanos
DOS 05/16/2026  99396 Preventive visit (annual wellness exam), age 18–39   $302.50
Reason for visit: annual physical. Labs ordered. Discussed sleep and diet.
Paid by Northwind Health (preventive, 100%)                           -$302.50
BALANCE                                                                    $0.00` }] },
    // ---------- wages and damages ----------
    { id: "DW25", arrived: "LUSD wage verif.pdf", in: "incoming", dates: ["2026-10-06"], source: "Fairhaven USD", doc: "Wage and Time-Loss Verification", belongs: "06", is: "Fairhaven USD wage and time-loss verification",
      pages: [{ p: "1 of 1", t: `FAIRHAVEN UNIFIED SCHOOL DISTRICT · HUMAN RESOURCES · 10/06/2026
Employee: Nora Castellanos · Position: Instructional Aide · Hire date 08/2019
Rate: $30.80/hour · Schedule: 8 hours/day, Monday–Friday ($246.40/day)
Absent, unpaid: 03/30/2026 through 04/16/2026 (14 workdays). Returned to work 04/17/2026 on light duty.
Wages lost: 14 days × $246.40 = $3,449.60
Certified by: J. Ramos, HR Specialist` }] },
    { id: "DW26", arrived: "Impact statement signed.pdf", in: "incoming", dates: ["2026-10-14"], source: "Nora Castellanos", doc: "Client Impact Statement", belongs: "06", is: "Client impact statement, signed 10/14/2026",
      pages: [{ p: "1 of 1", t: `IMPACT STATEMENT · Nora Castellanos · 10/14/2026
For about six weeks after the crash I couldn't lift my 3-year-old son. My husband had to get him in and out of his car seat and the bath. I couldn't turn my head to check my blind spot, so I didn't drive.
I used to run a 5K every Saturday morning with my running group. I haven't run since March.
I still wake up at night with neck pain when I roll over, a few nights a week.
I missed almost three weeks of work at the school and I was scared about the bills.
I swear this is true. — Nora Castellanos (signed)` }] },
    // ---------- arrives later in the week ----------
    { id: "DW23", arrived: "Seacliff itemized 10-07.pdf", in: "wednesday", dates: ["2026-10-21"], source: "Seacliff Pain Management", doc: "Itemized Bill", belongs: "05", is: "Seacliff itemized bill with CPT codes, 10/21/2026",
      pages: [{ p: "1 of 1", t: `SEACLIFF PAIN MANAGEMENT · ITEMIZED STATEMENT · 10/21/2026 · Account 38-2264
07/10/2026  99204  New patient evaluation                                   $467.50
07/24/2026  62321  Interlaminar epidural steroid injection, cervical, w/ imaging   $4,290.00
TOTAL CHARGES   $4,757.50     PAYMENTS $0.00     BALANCE $4,757.50 (LOP on file)` }] },
    { id: "DW29", arrived: "Pinecrest response 11-04-2026.pdf", in: "later", dates: ["2026-11-18"], source: "Pinecrest Mutual", doc: "Response and Offer", belongs: "08", is: "Pinecrest response and $20,350.00 offer, 11/18/2026",
      pages: [{ p: "1 of 2", t: `PINECREST MUTUAL INSURANCE CO.                     11/18/2026
Re: Nora Castellanos · Insured Derek Hollis · Claim PM-26-0527741

We have reviewed your 10/22/2026 demand for $93,500.00. Our evaluation:
1. GAP IN TREATMENT. Your client stopped treating on 05/28 and did not return until 07/10, 43 days later. This suggests her injury had resolved.
2. PRIOR INJURY. Records show back treatment at Cornerstone Spine in January 2025. The claimed injuries are pre-existing.
3. EXCESSIVE CHIROPRACTIC. Twenty-four chiropractic visits is excessive for a soft-tissue strain.
4. PAID, NOT BILLED. We value medical specials at the amounts actually paid, not the amounts billed.
5. SPECULATIVE FUTURE CARE. Future injections are speculative and will not be considered.` }, { p: "2 of 2", t: `Based on the above, we offer $20,350.00 in full settlement of all claims. This offer is open for 30 days.
Paul Kemper, Senior Claims Adjuster` }] },
    { id: "DW30", arrived: "Pinecrest records request 11-04-2026.pdf", in: "later", dates: ["2026-11-18"], source: "Pinecrest Mutual", doc: "Prior Records Request", belongs: "08", is: "Pinecrest request for 5 years of prior records, 11/18/2026",
      pages: [{ p: "1 of 1", t: `PINECREST MUTUAL INSURANCE CO.                     11/18/2026
Claim PM-26-0527741
To complete our evaluation, please provide all medical records for your client from any provider for the five years before the date of loss, and a signed authorization allowing us to request them directly.
Paul Kemper` }] },
  ];

  const pad4 = (n) => String(n).padStart(4, "0");
  DOCS.forEach((d) => { if (d.bates) d.batesText = `CASTELLANOS ${pad4(d.bates[0])}-${pad4(d.bates[1])}`; });

  // ---------- the itemization: candidate lines from the bills (the trainee includes or excludes each, and enters amounts) ----------
  const ITEM_LINES = [
    { k: "rmc", prov: "Fairhaven General Hospital", svc: "ED facility, CT cervical", dos: "03/28/2026", src: "FGH UB04", inc: true, billed: 5335, adj: 2530, bh: 2200, pip: 0, client: 605, bal: 0 },
    { k: "rep", prov: "Fairhaven Emergency Physicians", svc: "ED physician 99284", dos: "03/28/2026", src: "FEP 1500", inc: true, billed: 1232, adj: 0, bh: 0, pip: 1232, client: 0, bal: 0 },
    { k: "rx", prov: "Main Street Pharmacy", svc: "Prescriptions", dos: "03/28/2026", src: "Main Street Pharmacy receipt", inc: true, billed: 95.04, adj: 0, bh: 0, pip: 0, client: 95.04, bal: 0 },
    { k: "hs25", prov: "Cornerstone Spine & Chiropractic", svc: "2025 low back visits (3)", dos: "01/08–01/29/2025", src: "CSC ledger p.1", inc: false, why: "before", billed: 313.5 },
    { k: "hs", prov: "Cornerstone Spine & Chiropractic", svc: "24 visits × $264 (LOP)", dos: "03/31–05/28/2026", src: "CSC ledger p.1–2", inc: true, billed: 6336, adj: 0, bh: 0, pip: 0, client: 0, bal: 6336 },
    { k: "mri", prov: "Brightline Imaging", svc: "MRI cervical 72141", dos: "04/13/2026", src: "Brightline ledger", inc: true, billed: 2640, adj: 0, bh: 0, pip: 1518, client: 0, bal: 1122 },
    { k: "mri2", prov: "Brightline Imaging", svc: "MRI cervical 72141 (re-posted 04/16)", dos: "04/16/2026", src: "Brightline ledger", inc: false, why: "duplicate", billed: 2640 },
    { k: "soa1", prov: "Westridge Orthopedic Associates", svc: "Consult 99204", dos: "05/04/2026", src: "WOA ledger", inc: true, billed: 715, adj: 275, bh: 412.5, pip: 0, client: 27.5, bal: 0 },
    { k: "ng", prov: "Elmwood Family Practice", svc: "Wellness exam 99396", dos: "05/16/2026", src: "Elmwood statement", inc: false, why: "unrelated", billed: 302.5 },
    { k: "bay1", prov: "Seacliff Pain Management", svc: "New patient eval 99204", dos: "07/10/2026", src: "Seacliff itemized 10/21", inc: true, billed: 467.5, adj: 0, bh: 0, pip: 0, client: 0, bal: 467.5, wed: true },
    { k: "bay2", prov: "Seacliff Pain Management", svc: "Cervical ESI 62321", dos: "07/24/2026", src: "Seacliff itemized 10/21", inc: true, billed: 4290, adj: 0, bh: 0, pip: 0, client: 0, bal: 4290, wed: true },
    { k: "soa2", prov: "Westridge Orthopedic Associates", svc: "Follow-up 99214 (MMI)", dos: "09/04/2026", src: "WOA ledger", inc: true, billed: 357.5, adj: 137.5, bh: 220, pip: 0, client: 0, bal: 0 },
  ];
  const ITEM_TOTALS = { billed: 21468.04, adj: 2942.5, bh: 2832.5, pip: 2750, client: 727.54, bal: 12215.5, all: 24724.04 };
  const LIENS = [
    ["hs", "Cornerstone Spine LOP", 6336], ["bay", "Seacliff LOP", 4757.5], ["cv", "Brightline balance after PIP", 1122], ["bh", "Northwind reimbursement claim (to date)", 2832.5], ["pip", "Granite Ridge PIP reimbursement", 0],
  ];

  // ---------- chronology: the encounters the injury chronology must hold ----------
  const CHRONO = [
    { k: "prior", date: "01/08/2025", alt: ["01/2025", "01/29/2025", "01/15/2025"], what: "Cornerstone Spine 2025 prior visits (low back strain, resolved)", bates: [10, 11], flag: "prior" },
    { k: "ed", date: "03/28/2026", what: "Fairhaven General Hospital ED", bates: [1, 9] },
    { k: "hsi", date: "03/31/2026", what: "Cornerstone Spine initial exam (plan 3x/week × 8 weeks)", bates: [12, 15] },
    { k: "mri", date: "04/13/2026", what: "Brightline MRI: 3 mm central disc protrusion at C5-6", bates: [39, 41], flag: "objective" },
    { k: "reeval", date: "04/14/2026", what: "Cornerstone Spine re-evaluation, RTW 04/17", bates: [26, 26] },
    { k: "soa", date: "05/04/2026", what: "Westridge consult: Dx C5-6 protrusion, right C6 radiculopathy; causation", bates: [52, 55], flag: "causation" },
    { k: "dc", date: "05/28/2026", what: "Cornerstone Spine discharge (24 visits; childcare)", bates: [38, 38], flag: "gap" },
    { k: "bay", date: "07/10/2026", what: "Seacliff evaluation (continuing, worsening symptoms)", bates: [60, 63], flag: "gap" },
    { k: "esi", date: "07/24/2026", what: "Cervical ESI C5-6, pain 6/10 → 2/10", bates: [64, 66], flag: "procedure" },
    { k: "mmi", date: "09/04/2026", what: "Westridge follow-up: MMI, future care 2 ESIs × $4,290", bates: [56, 58], flag: "mmi" },
  ];
  const FLAGS = [["", "—"], ["prior", "Prior injury"], ["gap", "Gap in treatment"], ["objective", "Objective finding"], ["causation", "Causation opinion"], ["procedure", "Procedure"], ["mmi", "MMI / future care"], ["rtw", "Work status"]];

  const EXHIBITS = [
    ["A", "Police report (FPD-26-044812)"],
    ["B", "Scene and vehicle photos"],
    ["C", "Medical summary and chronology"],
    ["D", "Itemized medical specials"],
    ["E", "Medical records CASTELLANOS 0001–0066, then bills, by provider in date order"],
    ["F", "Fairhaven USD wage verification"],
    ["G", "Client impact statement"],
  ];

  g.MDCASE = { FOLDERS, PEOPLE, DOCS, ITEM_LINES, ITEM_TOTALS, LIENS, CHRONO, FLAGS, EXHIBITS,
    client: "Nora Castellanos", insured: "Derek Hollis", claim: "PM-26-0527741", doi: "03/28/2026", demand: "$93,500.00" };
})(globalThis);
