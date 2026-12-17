/* ============================================================
   🗂 Brennan v. Strand: the Med Sum & Demand practice case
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
    danvers: { name: "Paul Danvers", role: "Adjuster, Ironwood Casualty Insurance Co.", ic: "🏢", ext: "(555) 410-6612" },
    leah: { name: "Leah Brennan", role: "Client", ic: "🙋", ext: "(555) 642-1180" },
    tidewater: { name: "Joy, Billing", role: "Tidewater Pain Management", ic: "🏥", ext: "(555) 309-7730" },
    crestline: { name: "Recovery Unit", role: "Crestline Health", ic: "🩺", ext: "recovery@crestline.example" },
    records: { name: "Records Desk", role: "Fax line", ic: "📠", ext: "Fax 1" },
    lead: { name: "Team Lead", role: "Demand Team", ic: "🧭", ext: "x200" },
  };

  // ---------- documents: what each file says, page by page (p = Bates page or page label, t = text) ----------
  const DOCS = [
    { id: "DW01", arrived: "Handoff memo - Brennan (M. Webb).pdf", in: "incoming", dates: ["2026-11-02"], source: "Marcus Webb", doc: "Handoff Memo", belongs: "01", is: "Case handoff memo from Marcus Webb, 11/02/2026",
      pages: [{ p: "1 of 1", t: `INTERNAL MEMO, CASE HANDOFF
To: Demand Specialist      From: Marcus Webb, Case Manager      Date: 11/02/2026
Re: Leah Brennan v. Kevin Strand · Ironwood claim IC-26-0391156

Treatment phase is closed. Dr. Marsh (Ridgeview Orthopedic) placed Leah at MMI on 09/18/2026. She signed her impact statement 10/28. Everything I have is in 01 Incoming, unsorted, as it came off the fax and the portal.

Providers: Millbrook Regional Medical Center ED, Millbrook Emergency Physicians, Alder Spine & Chiropractic (LOP), Northstar Imaging (MRI), Ridgeview Orthopedic Associates, Tidewater Pain Management (LOP, ESI 08/07).
Payers: Fairway Mutual PIP ($2,250, exhausted), Crestline Health (sent a reimbursement notice).
Liability: Ironwood accepted 04/30. Limits letter came 08/12.

Attorney Bennett wants the demand out this week. She'll tell you the number.
I'm on the treatment-phase desk all week. Ping me with anything about how treatment went. Legal questions and corrections go to Attorney Bennett.
— MW` }] },
    { id: "DW02", arrived: "Intake_Brennan_Leah.pdf", in: "incoming", dates: ["2026-04-15"], source: "Client Intake", doc: "Intake Summary", belongs: "01", is: "Client intake summary, 04/15/2026",
      pages: [{ p: "1 of 2", t: `CLIENT INTAKE SUMMARY          Taken: 04/15/2026 by M. Webb (phone)

Client: Leah Brennan     DOB: 06/11/1991     Phone: (555) 642-1180
Address: 77 Thistle Court, Millbrook
Employer: Millbrook Unified School District, instructional aide, $25.20/hr, 8 hrs/day

Date of incident: 04/12/2026
Type: Motor vehicle, rear-end. Client was stopped at a red light at Maple Ave & 9th St.
Other driver: Kevin Strand (Ironwood Casualty)
Police: Millbrook PD responded. Report number to follow.

Injuries reported: neck pain, pain into right arm, headaches
Treatment so far: Millbrook Regional Medical Center ER same day; starting chiropractic at Alder Spine 04/14
Health insurance: Crestline Health    PIP: Fairway Mutual Insurance ($2,250)` },
        { p: "2 of 2", t: `Prior injuries / prior claims: "None really, maybe a strain a while back."
Prior accidents: none
Household: married, one son (age 3)
Missed work: yes, out since the accident

Notes: Client very anxious about bills. Explained LOP for chiro. Retainer and HIPAA signed today.` }] },
    { id: "DW03", arrived: "Retainer+HIPAA signed.pdf", in: "incoming", dates: ["2026-04-15"], source: "Client", doc: "Retainer and HIPAA Authorization", belongs: "01", is: "Retainer and HIPAA authorization, signed 04/15/2026",
      pages: [{ p: "1 of 3", t: `CONTINGENCY FEE AGREEMENT
Client: Leah Brennan     Matter: Motor vehicle collision
The client retains the firm to pursue all claims arising from the collision… [standard terms]
Signed: Leah Brennan, 04/15/2026      Accepted: Attorney Bennett` }, { p: "2–3 of 3", t: `AUTHORIZATION FOR RELEASE OF PROTECTED HEALTH INFORMATION (HIPAA)
Patient: Leah Brennan   DOB 06/11/1991
Release to: the firm, for purposes of the client's injury claim only.
Expires: two years from signing.
Signed: Leah Brennan, 04/15/2026` }] },
    { id: "DW04", arrived: "MPD report 26-031477.pdf", in: "incoming", dates: ["2026-04-11"], source: "Millbrook Police Department", doc: "Police Report", belongs: "02", is: "Police report MPD-26-052230, 04/11/2026",
      pages: [{ p: "1 of 4", t: `MILLBROOK POLICE DEPARTMENT · TRAFFIC COLLISION REPORT          Report No. MPD-26-052230
Date: 04/11/2026 (Saturday)   Time: 17:42   Location: Maple Ave & 9th St

UNIT 1: Leah Brennan, 2017 Subaru Outback. Stopped for a red signal, northbound Maple Ave.
UNIT 2: Kevin Strand, 2022 Ram 1500. Insurer: Ironwood Casualty Insurance Co.

Narrative: Unit 2 failed to stop and struck the rear of Unit 1, which was stopped for the red signal. Moderate rear damage to Unit 1.
Statement, Driver 2: "I looked down at my phone for a second and she was just stopped there."
Statement, Driver 1: "I was stopped at the light and got hit hard from behind."
Injuries: Driver 1 complained of neck pain. Declined ambulance; transported by spouse to Millbrook Regional Medical Center.
Citation: Driver 2 cited, Following Too Closely.` }, { p: "2–4 of 4", t: `Diagram: Unit 1 stopped at the limit line; Unit 2 impact to rear center.
Witness: none listed. Officer: Ofc. R. Lindqvist #4471.` }] },
    { id: "DW05", arrived: "Photos log.pdf", in: "incoming", dates: ["2026-04-11"], source: "Client", doc: "Photo Log", belongs: "02", is: "Photo log, scene and vehicles",
      pages: [{ p: "1 of 1", t: `PHOTO LOG · Brennan collision 04/11/2026 (taken by client and spouse)
P-1  Rear bumper of Subaru Outback, crushed and pushed in
P-2  Liftgate misaligned, tail-light cracked
P-3  Front of F-150 at the scene
P-4  Intersection of Maple Ave & 9th St, signal visible
P-5  Client's car seat in the back row (son not in car)
P-6  Repair estimate first page: $6,670.96` }] },
    { id: "DW06", arrived: "Ironwood ltr 04-02-2026.pdf", in: "incoming", dates: ["2026-04-30"], source: "Ironwood Casualty", doc: "Liability Acceptance", belongs: "03", is: "Ironwood liability acceptance, 04/30/2026",
      pages: [{ p: "1 of 1", t: `IRONWOOD CASUALTY INSURANCE CO.                     04/30/2026
Re: Your client Leah Brennan · Our insured Kevin Strand · Claim IC-26-0391156 · Date of loss 04/11/2026

We have completed our liability investigation and accept liability for this loss on behalf of our insured. Please send your demand with supporting records and bills when your client has completed treatment.
Paul Danvers, Senior Claims Adjuster · (555) 410-6612` }] },
    { id: "DW07", arrived: "Ironwood limits ltr.pdf", in: "incoming", dates: ["2026-08-12"], source: "Ironwood Casualty", doc: "Policy Limits Letter", belongs: "03", is: "Ironwood policy limits letter, 08/12/2026",
      pages: [{ p: "1 of 1", t: `IRONWOOD CASUALTY INSURANCE CO.                     08/12/2026
Claim IC-26-0391156 · Insured Kevin Strand
In response to your request, the bodily injury liability limits of our insured's policy are $90,000 per person / $270,000 per occurrence. No umbrella policy is on file.
Paul Danvers, Senior Claims Adjuster` }] },
    { id: "DW08", arrived: "FairwayMutual PIP log.pdf", in: "incoming", dates: ["2026-10-13"], source: "Fairway Mutual Insurance", doc: "PIP Payment Log", belongs: "03", is: "Fairway Mutual PIP payment log",
      pages: [{ p: "1 of 1", t: `FAIRWAY MUTUAL INSURANCE · PIP PAYMENT LOG          Printed 10/13/2026
Insured: Leah Brennan   Claim PIP-5530-26   PIP limit: $2,250.00

05/18/2026  Millbrook Emergency Physicians   DOS 04/11/2026   $1,008.00
06/02/2026  Northstar Imaging                DOS 04/27/2026   $1,242.00
                                             Total paid:      $2,250.00
PIP benefits exhausted 06/02/2026. Under the policy, PIP has no right of reimbursement from the bodily injury recovery.` }] },
    { id: "DW09", arrived: "Crestline notice.pdf", in: "incoming", dates: ["2026-09-09"], source: "Crestline Health", doc: "Reimbursement Claim Notice", belongs: "03", is: "Crestline Health reimbursement claim notice",
      pages: [{ p: "1 of 1", t: `CRESTLINE HEALTH · RECOVERY UNIT                  09/09/2026
Member: Leah Brennan · Incident date 04/11/2026 · Recovery file BH-R-55102

We have paid accident-related claims and assert our right of reimbursement from any recovery:
  Millbrook Regional Medical Center      DOS 04/11/2026   $1,800.00
  Ridgeview Orthopedic Associates  DOS 05/18/2026     $337.50
  Ridgeview Orthopedic Associates  DOS 09/18/2026     $180.00
  Total paid to date:                            $2,317.50
This amount may increase. Request a final lien amount before disbursing any settlement.` }] },
    // ---------- medical records (Bates BRENNAN 0001–0066) ----------
    { id: "DW10", arrived: "FAX_2026-08-26_0931.pdf", in: "incoming", dates: ["2026-04-11"], source: "Millbrook Regional Medical Center", doc: "ED Record", belongs: "04", bates: [1, 9], is: "Millbrook Regional Medical Center ED record, 04/11/2026",
      pages: [
        { p: 1, t: `MILLBROOK REGIONAL MEDICAL CENTER · EMERGENCY DEPARTMENT
Patient: Leah Brennan   DOB 06/11/1991   Arrival: 04/11/2026 18:31 by private vehicle
Chief complaint: neck pain after MVC
HPI: 34 y/o F, restrained driver, stopped at a red light, rear-ended at moderate speed approx. 1 hour PTA. Neck pain 7/10, worse with turning, tingling into right forearm. No LOC.` },
        { p: "2–4", t: `Exam: paraspinal cervical tenderness bilaterally, ROM limited by pain. Strength 5/5. Sensation intact. Reflexes symmetric.
Imaging: CT cervical spine without contrast: no acute fracture or malalignment.` },
        { p: "5–7", t: `Diagnosis: acute cervical strain (S16.1XXA); motor vehicle collision.
Rx: cyclobenzaprine 5 mg; ibuprofen 600 mg. Soft collar not given.
Disposition: discharged home 21:05. Follow up with primary care or chiropractor in 2–3 days. Return for weakness or numbness.` },
        { p: "8–9", t: `Discharge instructions and signature pages. ED physician: Millbrook Emergency Physicians group (billed separately).` }] },
    { id: "DW11", arrived: "HarborSpine_old records.pdf", in: "incoming", dates: ["2025-01-08", "2025-01-29"], source: "Alder Spine & Chiropractic", doc: "2025 Prior Records", belongs: "04", bates: [10, 11], is: "Alder Spine & Chiropractic 2025 prior records (low back strain, 01/08–01/29/2025)",
      pages: [
        { p: 10, t: `ALDER SPINE & CHIROPRACTIC · INITIAL EXAM 01/08/2025
Patient: Leah Brennan. Complaint: low back pain after lifting a box at home, 3 days.
Dx: lumbar strain (S39.012A). Cervical spine: no complaints, full ROM.
Plan: 3 visits, home exercises.` },
        { p: 11, t: `Visits 01/15/2025 and 01/29/2025: low back pain 1/10 → 0/10. "Feels back to normal."
01/29/2025: RESOLVED. Discharged from care.` }] },
    { id: "DW12", arrived: "scan0042.pdf", in: "incoming", dates: ["2026-04-14", "2026-06-11"], source: "Alder Spine & Chiropractic", doc: "2026 Records", belongs: "04", bates: [12, 38], is: "Alder Spine & Chiropractic 2026 records, 04/14–06/11/2026",
      pages: [
        { p: "12–15", t: `ALDER SPINE & CHIROPRACTIC · INITIAL EXAM 04/14/2026 · Dr. Priya Raman, DC
History: rear-ended 04/11/2026 while stopped. Neck pain 7/10 with pain and tingling into the right arm; headaches. Seen at Millbrook Regional ED.
Prior: lumbar strain 01/2025, resolved. No prior neck complaints.
Exam: cervical ROM reduced 40%; right Spurling's provokes arm pain; muscle spasm C3–T1.
Dx: cervical sprain/strain; rule out disc injury.
Plan: chiropractic care 3x/week for 8 weeks; order MRI cervical spine; off work, re-evaluate 04/28.` },
        { p: "16–25", t: `DAILY TREATMENT NOTES 04/15, 04/17, 04/20, 04/22, 04/24/2026 (two pages each)
Adjustments, electric stim, traction. Neck pain 7/10 → 6/10. Right arm tingling persists.` },
        { p: 26, t: `RE-EVALUATION 04/28/2026 · Dr. Raman
MRI reviewed (Northstar 04/27). Neck pain 5/10, ROM improved to 70%.
Work: released to return to work 05/01/2026, no lifting over 20 lbs for 4 weeks.
Continue care 3x/week. Refer to orthopedics for radicular symptoms.` },
        { p: "27–37", t: `DAILY TREATMENT NOTES 05/01 through 06/08/2026 (16 visits)
Pain trending 5/10 → 3/10. Arm tingling intermittent. Home exercise program added 05/20.` },
        { p: 38, t: `DISCHARGE 06/11/2026 · Dr. Raman
Total visits 04/14–06/11/2026: 24. Neck pain 3/10, improved. ROM 85%.
Patient reports she cannot keep coming 3x/week: her childcare arrangement ended and she has no one to watch her son during appointments.
Discharged to home exercise program; return or see orthopedics if symptoms worsen.` }] },
    { id: "DW13", arrived: "Northstar MRI report.pdf", in: "incoming", dates: ["2026-04-27"], source: "Northstar Imaging", doc: "MRI Cervical Spine", belongs: "04", bates: [39, 41], is: "Northstar Imaging MRI cervical spine report, 04/27/2026",
      pages: [
        { p: "39–40", t: `NORTHSTAR IMAGING · MRI CERVICAL SPINE WITHOUT CONTRAST · 04/27/2026
Ordered by: Dr. Priya Raman, DC   Indication: neck pain with right arm paresthesia after MVC 04/11/2026
Technique: multiplanar multisequence images.
Findings: alignment normal. C2-3 through C4-5 unremarkable. C6-7, C7-T1 unremarkable.` },
        { p: 41, t: `C5-6: 3 mm central disc protrusion contacting the ventral thecal sac, with mild right foraminal narrowing. No cord signal abnormality.
IMPRESSION:
1. 3 mm central disc protrusion at C5-6 with mild right foraminal narrowing.
2. No fracture.
Radiologist: H. Amari, MD` }] },
    { id: "DW13-DUP", arrived: "FAX_2026-09-02_1415.pdf", in: "incoming", dates: ["2026-04-27"], source: "Northstar Imaging", doc: "MRI Report (duplicate fax)", belongs: "09", is: "Duplicate fax of the Northstar MRI report (same 3 pages): keep one copy, don't Bates it twice",
      pages: [{ p: "1–3", t: `[Fax header 09/30/2026 14:15 · Northstar Imaging · 3 pages]
NORTHSTAR IMAGING · MRI CERVICAL SPINE WITHOUT CONTRAST · 04/27/2026
… same report, same three pages as "Northstar MRI report.pdf" …
IMPRESSION: 1. 3 mm central disc protrusion at C5-6 with mild right foraminal narrowing. 2. No fracture.` }] },
    { id: "DW14", arrived: "ROA records Brennan.pdf", in: "incoming", dates: ["2026-05-18", "2026-09-18"], source: "Ridgeview Orthopedic Associates", doc: "Records", belongs: "04", bates: [42, 59], is: "Ridgeview Orthopedic Associates records, 05/18 and 09/18/2026",
      pages: [
        { p: "42–51", t: `RIDGEVIEW ORTHOPEDIC ASSOCIATES · New-patient packet 05/18/2026
Intake questionnaire, pain diagram (neck and right arm), medication list, insurance cards.
Past history (0045): "low back strain Jan 2025, resolved, no treatment since." No prior neck injury.` },
        { p: 52, t: `CONSULTATION 05/18/2026 · Daniel Marsh, MD (orthopedic spine)
Referred by Dr. Raman for right arm symptoms. Rear-end MVC 04/11/2026. Neck pain 5/10, numbness right thumb and index finger.` },
        { p: 53, t: `Exam: positive Spurling's test on the right. Right biceps and brachioradialis reflexes 1+ (left 2+). Decreased sensation to light touch, right thumb (C6 dermatome). Grip 4+/5 right.` },
        { p: 54, t: `MRI 04/27/2026 reviewed: 3 mm central disc protrusion at C5-6 with right foraminal narrowing, consistent with exam.` },
        { p: 55, t: `ASSESSMENT: C5-6 disc protrusion with right C6 radiculopathy.
CAUSATION: Within a reasonable degree of medical probability, Ms. Brennan's C5-6 disc protrusion with right C6 radiculopathy was caused by the 04/11/2026 motor vehicle collision. Her January 2025 lumbar strain involved a different region of the spine and had resolved.
Plan: finish chiropractic course; refer to pain management for an epidural steroid injection if radicular symptoms persist. Recheck after treatment.` },
        { p: 56, t: `FOLLOW-UP 09/18/2026 · Dr. Marsh
Interval: ESI at Tidewater 08/07 helped. Neck pain 2/10, arm numbness occasional. Sleep still interrupted by neck pain some nights.` },
        { p: 57, t: `MMI: Patient has reached maximum medical improvement as of today.
FUTURE CARE: Within a reasonable degree of medical probability she will need up to 2 additional cervical epidural steroid injections over the next 2 years for flare-ups, at approximately $3,510.00 each (total $7,020.00).` },
        { p: 58, t: `Work: full duty, no restrictions. Return PRN. — A. Marsh, MD` },
        { p: 59, t: `REFERRAL 05/18/2026 · To: Tidewater Pain Management
Please evaluate for cervical ESI, C5-6, right radicular symptoms, if not resolved after chiropractic course. — A. Marsh, MD` }] },
    { id: "DW15", arrived: "Tidewater_PM_records.pdf", in: "incoming", dates: ["2026-07-24", "2026-08-07"], source: "Tidewater Pain Management", doc: "Records", belongs: "04", bates: [60, 66], is: "Tidewater Pain Management records, 07/24 and 08/07/2026",
      pages: [
        { p: 60, t: `TIDEWATER PAIN MANAGEMENT · NEW PATIENT 07/24/2026 · R. Osei, MD
Referred by Dr. Marsh (05/18). Patient stopped chiropractic 06/11 (childcare). Since then neck pain has continued and is getting worse, now 6/10, with right arm numbness returning, especially at night.` },
        { p: "61–63", t: `Exam: positive right Spurling's; decreased sensation right C6.
Plan: interlaminar cervical epidural steroid injection C5-6 under fluoroscopy. Consent reviewed. LOP on file.` },
        { p: 64, t: `PROCEDURE NOTE 08/07/2026 · Cervical interlaminar epidural steroid injection, C5-6 (CPT 62321), fluoroscopic guidance.
Pre-procedure pain: 6/10.` },
        { p: "65–66", t: `Tolerated well, no complications. Post-procedure pain: 2/10.
Follow-up with Dr. Marsh. May repeat for flare-ups.` }] },
    // ---------- bills ----------
    { id: "DW16", arrived: "MRMC UB04.pdf", in: "incoming", dates: ["2026-04-11"], source: "Millbrook Regional Medical Center", doc: "Itemized Statement (UB-04)", belongs: "05", is: "Millbrook Regional Medical Center itemized statement (UB-04), 04/11/2026",
      pages: [{ p: "1 of 1", t: `MILLBROOK REGIONAL MEDICAL CENTER · UB-04 ITEMIZED STATEMENT · Patient Leah Brennan · DOS 04/11/2026
0450 Emergency room level 4            $2,079.00
0350 CT cervical spine w/o contrast    $1,926.00
0250 Pharmacy                            $144.00
0300 Laboratory                          $216.00
TOTAL CHARGES                          $4,365.00
Crestline Health contractual adjustment  -$2,070.00
Crestline Health payment                 -$1,800.00
Patient payment (deductible) 05/26/2026     -$495.00
BALANCE                                     $0.00` }] },
    { id: "DW17", arrived: "MEP 1500.pdf", in: "incoming", dates: ["2026-04-11"], source: "Millbrook Emergency Physicians", doc: "Statement (CMS-1500)", belongs: "05", is: "Millbrook Emergency Physicians statement (CMS-1500)",
      pages: [{ p: "1 of 1", t: `MILLBROOK EMERGENCY PHYSICIANS · CMS-1500 · Patient Leah Brennan
DOS 04/11/2026  99284 ED visit, high complexity     $1,008.00
Paid by Fairway Mutual Insurance (PIP) 05/18/2026   -$1,008.00
BALANCE                                             $0.00` }] },
    { id: "DW18", arrived: "receipt - village pharmacy.pdf", in: "incoming", dates: ["2026-04-11"], source: "Village Pharmacy", doc: "Receipt", belongs: "05", is: "Village Pharmacy receipt, 04/11/2026",
      pages: [{ p: "1 of 1", t: `VILLAGE PHARMACY · 04/11/2026 22:14
cyclobenzaprine 5 mg #30     $37.71
ibuprofen 600 mg #60         $40.05
TOTAL PAID (card ****2231)   $77.76` }] },
    { id: "DW19", arrived: "ASC ledger LOP.pdf", in: "incoming", dates: ["2026-10-08"], source: "Alder Spine & Chiropractic", doc: "Ledger", belongs: "05", is: "Alder Spine ledger (LOP; includes the 2025 charges)",
      pages: [{ p: "1 of 2", t: `ALDER SPINE & CHIROPRACTIC · PATIENT LEDGER · Leah Brennan · Printed 10/08/2026
01/08/2025  Exam, new patient                 $112.50   (self-pay, unpaid)
01/15/2025  Treatment                          $72.00
01/29/2025  Treatment                          $72.00
            2025 subtotal                     $256.50
04/14/2026–06/11/2026  24 visits × $216.00   $5,184.00   LOP on file 04/14/2026
Payments: none
ACCOUNT BALANCE                             $5,440.50` }, { p: "2 of 2", t: `Visit detail 2026: 04/14, 04/15, 04/17, 04/20, 04/22, 04/24, 04/28, 05/01, 05/04, 05/06, 05/08, 05/11, 05/13, 05/15, 05/20, 05/22, 05/25, 05/27, 05/29, 06/01, 06/03, 06/05, 06/08, 06/11 · $216.00 each (CPT 98941, 97014, 97012)` }] },
    { id: "DW20", arrived: "Northstar acct ledger.pdf", in: "incoming", dates: ["2026-10-08"], source: "Northstar Imaging", doc: "Ledger", belongs: "05", is: "Northstar Imaging ledger (lists the MRI twice)",
      pages: [{ p: "1 of 1", t: `NORTHSTAR IMAGING · ACCOUNT LEDGER · Leah Brennan · Printed 10/08/2026
04/27/2026  72141 MRI cervical spine w/o contrast   $2,160.00
04/30/2026  72141 MRI cervical spine w/o contrast   $2,160.00   (re-posted)
06/02/2026  Payment, Fairway Mutual PIP              -$1,242.00
BALANCE DUE                                        $3,078.00` }] },
    { id: "DW21", arrived: "ROA ledger.pdf", in: "incoming", dates: ["2026-10-12"], source: "Ridgeview Orthopedic Associates", doc: "Ledger", belongs: "05", is: "Ridgeview Orthopedic ledger",
      pages: [{ p: "1 of 1", t: `RIDGEVIEW ORTHOPEDIC ASSOCIATES · LEDGER · Leah Brennan · Printed 10/12/2026
05/18/2026  99204 New patient consult     $585.00
            Crestline adjustment        -$225.00
            Crestline payment           -$337.50
            Patient copay                 -$22.50
09/18/2026  99214 Follow-up               $292.50
            Crestline adjustment        -$112.50
            Crestline payment           -$180.00
BALANCE                                    $0.00` }] },
    { id: "DW22", arrived: "Tidewater stmt 08-28.pdf", in: "incoming", dates: ["2026-09-25"], source: "Tidewater Pain Management", doc: "Balance Statement", belongs: "05", is: "Tidewater balance-due statement, 09/25/2026 (not itemized)",
      pages: [{ p: "1 of 1", t: `TIDEWATER PAIN MANAGEMENT · STATEMENT 09/25/2026
Patient: Leah Brennan     Account 51-0386     LOP on file
PREVIOUS BALANCE   $3,892.50
NEW CHARGES            $0.00
AMOUNT DUE         $3,892.50
Please remit. Questions: (555) 309-7730` }] },
    { id: "DW24", arrived: "Oakridge FP stmt.pdf", in: "incoming", dates: ["2026-05-30"], source: "Oakridge Family Practice", doc: "Statement", belongs: "05", is: "Oakridge Family Practice statement, 05/30/2026 wellness exam (unrelated)",
      pages: [{ p: "1 of 1", t: `OAKRIDGE FAMILY PRACTICE · STATEMENT · Leah Brennan
DOS 05/30/2026  99396 Preventive visit (annual wellness exam), age 18–39   $247.50
Reason for visit: annual physical. Labs ordered. Discussed sleep and diet.
Paid by Crestline Health (preventive, 100%)                           -$247.50
BALANCE                                                                    $0.00` }] },
    // ---------- wages and damages ----------
    { id: "DW25", arrived: "LUSD wage verif.pdf", in: "incoming", dates: ["2026-10-20"], source: "Millbrook USD", doc: "Wage and Time-Loss Verification", belongs: "06", is: "Millbrook USD wage and time-loss verification",
      pages: [{ p: "1 of 1", t: `MILLBROOK UNIFIED SCHOOL DISTRICT · HUMAN RESOURCES · 10/20/2026
Employee: Leah Brennan · Position: Instructional Aide · Hire date 08/2019
Rate: $25.20/hour · Schedule: 8 hours/day, Monday–Friday ($201.60/day)
Absent, unpaid: 04/13/2026 through 04/30/2026 (14 workdays). Returned to work 05/01/2026 on light duty.
Wages lost: 14 days × $201.60 = $2,822.40
Certified by: J. Ramos, HR Specialist` }] },
    { id: "DW26", arrived: "Impact statement signed.pdf", in: "incoming", dates: ["2026-10-28"], source: "Leah Brennan", doc: "Client Impact Statement", belongs: "06", is: "Client impact statement, signed 10/28/2026",
      pages: [{ p: "1 of 1", t: `IMPACT STATEMENT · Leah Brennan · 10/28/2026
For about six weeks after the crash I couldn't lift my 3-year-old son. My husband had to get him in and out of his car seat and the bath. I couldn't turn my head to check my blind spot, so I didn't drive.
I used to run a 5K every Saturday morning with my running group. I haven't run since April.
I still wake up at night with neck pain when I roll over, a few nights a week.
I missed almost three weeks of work at the school and I was scared about the bills.
I swear this is true. — Leah Brennan (signed)` }] },
    // ---------- arrives later in the week ----------
    { id: "DW23", arrived: "Tidewater itemized 10-07.pdf", in: "wednesday", dates: ["2026-11-04"], source: "Tidewater Pain Management", doc: "Itemized Bill", belongs: "05", is: "Tidewater itemized bill with CPT codes, 11/04/2026",
      pages: [{ p: "1 of 1", t: `TIDEWATER PAIN MANAGEMENT · ITEMIZED STATEMENT · 11/04/2026 · Account 51-0386
07/24/2026  99204  New patient evaluation                                   $382.50
08/07/2026  62321  Interlaminar epidural steroid injection, cervical, w/ imaging   $3,510.00
TOTAL CHARGES   $3,892.50     PAYMENTS $0.00     BALANCE $3,892.50 (LOP on file)` }] },
    { id: "DW29", arrived: "Ironwood response 11-04-2026.pdf", in: "later", dates: ["2026-12-02"], source: "Ironwood Casualty", doc: "Response and Offer", belongs: "08", is: "Ironwood response and $16,650.00 offer, 12/02/2026",
      pages: [{ p: "1 of 2", t: `IRONWOOD CASUALTY INSURANCE CO.                     12/02/2026
Re: Leah Brennan · Insured Kevin Strand · Claim IC-26-0391156

We have reviewed your 11/05/2026 demand for $76,500.00. Our evaluation:
1. GAP IN TREATMENT. Your client stopped treating on 06/11 and did not return until 07/24, 43 days later. This suggests her injury had resolved.
2. PRIOR INJURY. Records show back treatment at Alder Spine in January 2025. The claimed injuries are pre-existing.
3. EXCESSIVE CHIROPRACTIC. Twenty-four chiropractic visits is excessive for a soft-tissue strain.
4. PAID, NOT BILLED. We value medical specials at the amounts actually paid, not the amounts billed.
5. SPECULATIVE FUTURE CARE. Future injections are speculative and will not be considered.` }, { p: "2 of 2", t: `Based on the above, we offer $16,650.00 in full settlement of all claims. This offer is open for 30 days.
Paul Danvers, Senior Claims Adjuster` }] },
    { id: "DW30", arrived: "Ironwood records request 11-04-2026.pdf", in: "later", dates: ["2026-12-02"], source: "Ironwood Casualty", doc: "Prior Records Request", belongs: "08", is: "Ironwood request for 5 years of prior records, 12/02/2026",
      pages: [{ p: "1 of 1", t: `IRONWOOD CASUALTY INSURANCE CO.                     12/02/2026
Claim IC-26-0391156
To complete our evaluation, please provide all medical records for your client from any provider for the five years before the date of loss, and a signed authorization allowing us to request them directly.
Paul Danvers` }] },
  ];

  const pad4 = (n) => String(n).padStart(4, "0");
  DOCS.forEach((d) => { if (d.bates) d.batesText = `BRENNAN ${pad4(d.bates[0])}-${pad4(d.bates[1])}`; });

  // ---------- the itemization: candidate lines from the bills (the trainee includes or excludes each, and enters amounts) ----------
  const ITEM_LINES = [
    { k: "rmc", prov: "Millbrook Regional Medical Center", svc: "ED facility, CT cervical", dos: "04/11/2026", src: "MRMC UB04", inc: true, billed: 4365, adj: 2070, bh: 1800, pip: 0, client: 495, bal: 0 },
    { k: "rep", prov: "Millbrook Emergency Physicians", svc: "ED physician 99284", dos: "04/11/2026", src: "MEP 1500", inc: true, billed: 1008, adj: 0, bh: 0, pip: 1008, client: 0, bal: 0 },
    { k: "rx", prov: "Village Pharmacy", svc: "Prescriptions", dos: "04/11/2026", src: "Village Pharmacy receipt", inc: true, billed: 77.76, adj: 0, bh: 0, pip: 0, client: 77.76, bal: 0 },
    { k: "hs25", prov: "Alder Spine & Chiropractic", svc: "2025 low back visits (3)", dos: "01/08–01/29/2025", src: "ASC ledger p.1", inc: false, why: "before", billed: 256.5 },
    { k: "hs", prov: "Alder Spine & Chiropractic", svc: "24 visits × $216 (LOP)", dos: "04/14–06/11/2026", src: "ASC ledger p.1–2", inc: true, billed: 5184, adj: 0, bh: 0, pip: 0, client: 0, bal: 5184 },
    { k: "mri", prov: "Northstar Imaging", svc: "MRI cervical 72141", dos: "04/27/2026", src: "Northstar ledger", inc: true, billed: 2160, adj: 0, bh: 0, pip: 1242, client: 0, bal: 918 },
    { k: "mri2", prov: "Northstar Imaging", svc: "MRI cervical 72141 (re-posted 04/30)", dos: "04/30/2026", src: "Northstar ledger", inc: false, why: "duplicate", billed: 2160 },
    { k: "soa1", prov: "Ridgeview Orthopedic Associates", svc: "Consult 99204", dos: "05/18/2026", src: "ROA ledger", inc: true, billed: 585, adj: 225, bh: 337.5, pip: 0, client: 22.5, bal: 0 },
    { k: "ng", prov: "Oakridge Family Practice", svc: "Wellness exam 99396", dos: "05/30/2026", src: "Oakridge statement", inc: false, why: "unrelated", billed: 247.5 },
    { k: "bay1", prov: "Tidewater Pain Management", svc: "New patient eval 99204", dos: "07/24/2026", src: "Tidewater itemized 11/04", inc: true, billed: 382.5, adj: 0, bh: 0, pip: 0, client: 0, bal: 382.5, wed: true },
    { k: "bay2", prov: "Tidewater Pain Management", svc: "Cervical ESI 62321", dos: "08/07/2026", src: "Tidewater itemized 11/04", inc: true, billed: 3510, adj: 0, bh: 0, pip: 0, client: 0, bal: 3510, wed: true },
    { k: "soa2", prov: "Ridgeview Orthopedic Associates", svc: "Follow-up 99214 (MMI)", dos: "09/18/2026", src: "ROA ledger", inc: true, billed: 292.5, adj: 112.5, bh: 180, pip: 0, client: 0, bal: 0 },
  ];
  const ITEM_TOTALS = { billed: 17564.76, adj: 2407.5, bh: 2317.5, pip: 2250, client: 595.26, bal: 9994.5, all: 20228.76 };
  const LIENS = [
    ["hs", "Alder Spine LOP", 5184], ["bay", "Tidewater LOP", 3892.5], ["cv", "Northstar balance after PIP", 918], ["bh", "Crestline reimbursement claim (to date)", 2317.5], ["pip", "Fairway Mutual PIP reimbursement", 0],
  ];

  // ---------- chronology: the encounters the injury chronology must hold ----------
  const CHRONO = [
    { k: "prior", date: "01/08/2025", alt: ["01/2025", "01/29/2025", "01/15/2025"], what: "Alder Spine 2025 prior visits (low back strain, resolved)", bates: [10, 11], flag: "prior" },
    { k: "ed", date: "04/11/2026", what: "Millbrook Regional Medical Center ED", bates: [1, 9] },
    { k: "hsi", date: "04/14/2026", what: "Alder Spine initial exam (plan 3x/week × 8 weeks)", bates: [12, 15] },
    { k: "mri", date: "04/27/2026", what: "Northstar MRI: 3 mm central disc protrusion at C5-6", bates: [39, 41], flag: "objective" },
    { k: "reeval", date: "04/28/2026", what: "Alder Spine re-evaluation, RTW 05/01", bates: [26, 26] },
    { k: "soa", date: "05/18/2026", what: "Ridgeview consult: Dx C5-6 protrusion, right C6 radiculopathy; causation", bates: [52, 55], flag: "causation" },
    { k: "dc", date: "06/11/2026", what: "Alder Spine discharge (24 visits; childcare)", bates: [38, 38], flag: "gap" },
    { k: "bay", date: "07/24/2026", what: "Tidewater evaluation (continuing, worsening symptoms)", bates: [60, 63], flag: "gap" },
    { k: "esi", date: "08/07/2026", what: "Cervical ESI C5-6, pain 6/10 → 2/10", bates: [64, 66], flag: "procedure" },
    { k: "mmi", date: "09/18/2026", what: "Ridgeview follow-up: MMI, future care 2 ESIs × $3,510", bates: [56, 58], flag: "mmi" },
  ];
  const FLAGS = [["", "—"], ["prior", "Prior injury"], ["gap", "Gap in treatment"], ["objective", "Objective finding"], ["causation", "Causation opinion"], ["procedure", "Procedure"], ["mmi", "MMI / future care"], ["rtw", "Work status"]];

  const EXHIBITS = [
    ["A", "Police report (MPD-26-052230)"],
    ["B", "Scene and vehicle photos"],
    ["C", "Medical summary and chronology"],
    ["D", "Itemized medical specials"],
    ["E", "Medical records BRENNAN 0001–0066, then bills, by provider in date order"],
    ["F", "Millbrook USD wage verification"],
    ["G", "Client impact statement"],
  ];

  g.MDCASE = { FOLDERS, PEOPLE, DOCS, ITEM_LINES, ITEM_TOTALS, LIENS, CHRONO, FLAGS, EXHIBITS,
    client: "Leah Brennan", insured: "Kevin Strand", claim: "IC-26-0391156", doi: "04/11/2026", demand: "$76,500.00" };
})(globalThis);
