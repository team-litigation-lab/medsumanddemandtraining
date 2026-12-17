/* ============================================================
   🗂 Rhodes v. Lindqvist: the Med Sum & Demand practice case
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
    holt: { name: "Gary Holt", role: "Adjuster, Meridian Shield Insurance Co.", ic: "🏢", ext: "(555) 410-5097" },
    tamika: { name: "Tamika Rhodes", role: "Client", ic: "🙋", ext: "(555) 518-2276" },
    stonebridge: { name: "Ana, Billing", role: "Stonebridge Pain Management", ic: "🏥", ext: "(555) 309-2648" },
    cedarpoint: { name: "Recovery Unit", role: "Cedarpoint Health", ic: "🩺", ext: "recovery@cedarpoint.example" },
    records: { name: "Records Desk", role: "Fax line", ic: "📠", ext: "Fax 1" },
    lead: { name: "Team Lead", role: "Demand Team", ic: "🧭", ext: "x200" },
  };

  // ---------- documents: what each file says, page by page (p = Bates page or page label, t = text) ----------
  const DOCS = [
    { id: "DW01", arrived: "Handoff memo - Rhodes (M. Webb).pdf", in: "incoming", dates: ["2026-09-21"], source: "Marcus Webb", doc: "Handoff Memo", belongs: "01", is: "Case handoff memo from Marcus Webb, 09/21/2026",
      pages: [{ p: "1 of 1", t: `INTERNAL MEMO, CASE HANDOFF
To: Demand Specialist      From: Marcus Webb, Case Manager      Date: 09/21/2026
Re: Tamika Rhodes v. Brian Lindqvist · Meridian claim MS-26-0288409

Treatment phase is closed. Dr. Menon (Crescent Orthopedic) placed Tamika at MMI on 08/07/2026. She signed her impact statement 09/16. Everything I have is in 01 Incoming, unsorted, as it came off the fax and the portal.

Providers: Glenwood Memorial Hospital ED, Glenwood Emergency Physicians, Pathway Spine & Chiropractic (LOP), Vista Imaging (MRI), Crescent Orthopedic Associates, Stonebridge Pain Management (LOP, ESI 06/26).
Payers: Bluestem PIP ($3,000, exhausted), Cedarpoint Health (sent a reimbursement notice).
Liability: Meridian accepted 03/19. Limits letter came 07/01.

Attorney Bennett wants the demand out this week. She'll tell you the number.
I'm on the treatment-phase desk all week. Ping me with anything about how treatment went. Legal questions and corrections go to Attorney Bennett.
— MW` }] },
    { id: "DW02", arrived: "Intake_Rhodes_Tamika.pdf", in: "incoming", dates: ["2026-03-04"], source: "Client Intake", doc: "Intake Summary", belongs: "01", is: "Client intake summary, 03/04/2026",
      pages: [{ p: "1 of 2", t: `CLIENT INTAKE SUMMARY          Taken: 03/04/2026 by M. Webb (phone)

Client: Tamika Rhodes     DOB: 06/11/1991     Phone: (555) 518-2276
Address: 15 Juniper Way, Glenwood
Employer: Glenwood Unified School District, instructional aide, $33.60/hr, 8 hrs/day

Date of incident: 03/01/2026
Type: Motor vehicle, rear-end. Client was stopped at a red light at Pine St & 2nd Ave.
Other driver: Brian Lindqvist (Meridian Shield)
Police: Glenwood PD responded. Report number to follow.

Injuries reported: neck pain, pain into right arm, headaches
Treatment so far: Glenwood Memorial Hospital ER same day; starting chiropractic at Pathway Spine 03/03
Health insurance: Cedarpoint Health    PIP: Bluestem Insurance ($3,000)` },
        { p: "2 of 2", t: `Prior injuries / prior claims: "None really, maybe a strain a while back."
Prior accidents: none
Household: married, one son (age 3)
Missed work: yes, out since the accident

Notes: Client very anxious about bills. Explained LOP for chiro. Retainer and HIPAA signed today.` }] },
    { id: "DW03", arrived: "Retainer+HIPAA signed.pdf", in: "incoming", dates: ["2026-03-04"], source: "Client", doc: "Retainer and HIPAA Authorization", belongs: "01", is: "Retainer and HIPAA authorization, signed 03/04/2026",
      pages: [{ p: "1 of 3", t: `CONTINGENCY FEE AGREEMENT
Client: Tamika Rhodes     Matter: Motor vehicle collision
The client retains the firm to pursue all claims arising from the collision… [standard terms]
Signed: Tamika Rhodes, 03/04/2026      Accepted: Attorney Bennett` }, { p: "2–3 of 3", t: `AUTHORIZATION FOR RELEASE OF PROTECTED HEALTH INFORMATION (HIPAA)
Patient: Tamika Rhodes   DOB 06/11/1991
Release to: the firm, for purposes of the client's injury claim only.
Expires: two years from signing.
Signed: Tamika Rhodes, 03/04/2026` }] },
    { id: "DW04", arrived: "GPD report 26-031477.pdf", in: "incoming", dates: ["2026-02-28"], source: "Glenwood Police Department", doc: "Police Report", belongs: "02", is: "Police report GPD-26-029915, 02/28/2026",
      pages: [{ p: "1 of 4", t: `GLENWOOD POLICE DEPARTMENT · TRAFFIC COLLISION REPORT          Report No. GPD-26-029915
Date: 02/28/2026 (Saturday)   Time: 17:42   Location: Pine St & 2nd Ave

UNIT 1: Tamika Rhodes, 2020 Hyundai Tucson. Stopped for a red signal, northbound Pine St.
UNIT 2: Brian Lindqvist, 2019 GMC Sierra. Insurer: Meridian Shield Insurance Co.

Narrative: Unit 2 failed to stop and struck the rear of Unit 1, which was stopped for the red signal. Moderate rear damage to Unit 1.
Statement, Driver 2: "I looked down at my phone for a second and she was just stopped there."
Statement, Driver 1: "I was stopped at the light and got hit hard from behind."
Injuries: Driver 1 complained of neck pain. Declined ambulance; transported by spouse to Glenwood Memorial Hospital.
Citation: Driver 2 cited, Following Too Closely.` }, { p: "2–4 of 4", t: `Diagram: Unit 1 stopped at the limit line; Unit 2 impact to rear center.
Witness: none listed. Officer: Ofc. R. Lindqvist #4471.` }] },
    { id: "DW05", arrived: "Photos log.pdf", in: "incoming", dates: ["2026-02-28"], source: "Client", doc: "Photo Log", belongs: "02", is: "Photo log, scene and vehicles",
      pages: [{ p: "1 of 1", t: `PHOTO LOG · Rhodes collision 02/28/2026 (taken by client and spouse)
P-1  Rear bumper of Hyundai Tucson, crushed and pushed in
P-2  Liftgate misaligned, tail-light cracked
P-3  Front of F-150 at the scene
P-4  Intersection of Pine St & 2nd Ave, signal visible
P-5  Client's car seat in the back row (son not in car)
P-6  Repair estimate first page: $8,894.62` }] },
    { id: "DW06", arrived: "Meridian ltr 04-02-2026.pdf", in: "incoming", dates: ["2026-03-19"], source: "Meridian Shield", doc: "Liability Acceptance", belongs: "03", is: "Meridian liability acceptance, 03/19/2026",
      pages: [{ p: "1 of 1", t: `MERIDIAN SHIELD INSURANCE CO.                     03/19/2026
Re: Your client Tamika Rhodes · Our insured Brian Lindqvist · Claim MS-26-0288409 · Date of loss 02/28/2026

We have completed our liability investigation and accept liability for this loss on behalf of our insured. Please send your demand with supporting records and bills when your client has completed treatment.
Gary Holt, Senior Claims Adjuster · (555) 410-5097` }] },
    { id: "DW07", arrived: "Meridian limits ltr.pdf", in: "incoming", dates: ["2026-07-01"], source: "Meridian Shield", doc: "Policy Limits Letter", belongs: "03", is: "Meridian policy limits letter, 07/01/2026",
      pages: [{ p: "1 of 1", t: `MERIDIAN SHIELD INSURANCE CO.                     07/01/2026
Claim MS-26-0288409 · Insured Brian Lindqvist
In response to your request, the bodily injury liability limits of our insured's policy are $120,000 per person / $360,000 per occurrence. No umbrella policy is on file.
Gary Holt, Senior Claims Adjuster` }] },
    { id: "DW08", arrived: "Bluestem PIP log.pdf", in: "incoming", dates: ["2026-09-01"], source: "Bluestem Insurance", doc: "PIP Payment Log", belongs: "03", is: "Bluestem PIP payment log",
      pages: [{ p: "1 of 1", t: `BLUESTEM INSURANCE · PIP PAYMENT LOG          Printed 09/01/2026
Insured: Tamika Rhodes   Claim PIP-4417-26   PIP limit: $3,000.00

04/06/2026  Glenwood Emergency Physicians   DOS 02/28/2026   $1,344.00
04/21/2026  Vista Imaging                DOS 03/16/2026   $1,656.00
                                             Total paid:      $3,000.00
PIP benefits exhausted 04/21/2026. Under the policy, PIP has no right of reimbursement from the bodily injury recovery.` }] },
    { id: "DW09", arrived: "Cedarpoint notice.pdf", in: "incoming", dates: ["2026-07-29"], source: "Cedarpoint Health", doc: "Reimbursement Claim Notice", belongs: "03", is: "Cedarpoint Health reimbursement claim notice",
      pages: [{ p: "1 of 1", t: `CEDARPOINT HEALTH · RECOVERY UNIT                  07/29/2026
Member: Tamika Rhodes · Incident date 02/28/2026 · Recovery file BH-R-55102

We have paid accident-related claims and assert our right of reimbursement from any recovery:
  Glenwood Memorial Hospital      DOS 02/28/2026   $2,400.00
  Crescent Orthopedic Associates  DOS 04/06/2026     $450.00
  Crescent Orthopedic Associates  DOS 08/07/2026     $240.00
  Total paid to date:                            $3,090.00
This amount may increase. Request a final lien amount before disbursing any settlement.` }] },
    // ---------- medical records (Bates RHODES 0001–0066) ----------
    { id: "DW10", arrived: "FAX_2026-08-26_0931.pdf", in: "incoming", dates: ["2026-02-28"], source: "Glenwood Memorial Hospital", doc: "ED Record", belongs: "04", bates: [1, 9], is: "Glenwood Memorial Hospital ED record, 02/28/2026",
      pages: [
        { p: 1, t: `GLENWOOD MEMORIAL HOSPITAL · EMERGENCY DEPARTMENT
Patient: Tamika Rhodes   DOB 06/11/1991   Arrival: 02/28/2026 18:31 by private vehicle
Chief complaint: neck pain after MVC
HPI: 34 y/o F, restrained driver, stopped at a red light, rear-ended at moderate speed approx. 1 hour PTA. Neck pain 7/10, worse with turning, tingling into right forearm. No LOC.` },
        { p: "2–4", t: `Exam: paraspinal cervical tenderness bilaterally, ROM limited by pain. Strength 5/5. Sensation intact. Reflexes symmetric.
Imaging: CT cervical spine without contrast: no acute fracture or malalignment.` },
        { p: "5–7", t: `Diagnosis: acute cervical strain (S16.1XXA); motor vehicle collision.
Rx: cyclobenzaprine 5 mg; ibuprofen 600 mg. Soft collar not given.
Disposition: discharged home 21:05. Follow up with primary care or chiropractor in 2–3 days. Return for weakness or numbness.` },
        { p: "8–9", t: `Discharge instructions and signature pages. ED physician: Glenwood Emergency Physicians group (billed separately).` }] },
    { id: "DW11", arrived: "HarborSpine_old records.pdf", in: "incoming", dates: ["2025-01-08", "2025-01-29"], source: "Pathway Spine & Chiropractic", doc: "2025 Prior Records", belongs: "04", bates: [10, 11], is: "Pathway Spine & Chiropractic 2025 prior records (low back strain, 01/08–01/29/2025)",
      pages: [
        { p: 10, t: `PATHWAY SPINE & CHIROPRACTIC · INITIAL EXAM 01/08/2025
Patient: Tamika Rhodes. Complaint: low back pain after lifting a box at home, 3 days.
Dx: lumbar strain (S39.012A). Cervical spine: no complaints, full ROM.
Plan: 3 visits, home exercises.` },
        { p: 11, t: `Visits 01/15/2025 and 01/29/2025: low back pain 1/10 → 0/10. "Feels back to normal."
01/29/2025: RESOLVED. Discharged from care.` }] },
    { id: "DW12", arrived: "scan0042.pdf", in: "incoming", dates: ["2026-03-03", "2026-04-30"], source: "Pathway Spine & Chiropractic", doc: "2026 Records", belongs: "04", bates: [12, 38], is: "Pathway Spine & Chiropractic 2026 records, 03/03–04/30/2026",
      pages: [
        { p: "12–15", t: `PATHWAY SPINE & CHIROPRACTIC · INITIAL EXAM 03/03/2026 · Dr. Hannah Cole, DC
History: rear-ended 02/28/2026 while stopped. Neck pain 7/10 with pain and tingling into the right arm; headaches. Seen at Glenwood Memorial ED.
Prior: lumbar strain 01/2025, resolved. No prior neck complaints.
Exam: cervical ROM reduced 40%; right Spurling's provokes arm pain; muscle spasm C3–T1.
Dx: cervical sprain/strain; rule out disc injury.
Plan: chiropractic care 3x/week for 8 weeks; order MRI cervical spine; off work, re-evaluate 03/17.` },
        { p: "16–25", t: `DAILY TREATMENT NOTES 03/04, 03/06, 03/09, 03/11, 03/13/2026 (two pages each)
Adjustments, electric stim, traction. Neck pain 7/10 → 6/10. Right arm tingling persists.` },
        { p: 26, t: `RE-EVALUATION 03/17/2026 · Dr. Cole
MRI reviewed (Vista 03/16). Neck pain 5/10, ROM improved to 70%.
Work: released to return to work 03/20/2026, no lifting over 20 lbs for 4 weeks.
Continue care 3x/week. Refer to orthopedics for radicular symptoms.` },
        { p: "27–37", t: `DAILY TREATMENT NOTES 03/20 through 04/27/2026 (16 visits)
Pain trending 5/10 → 3/10. Arm tingling intermittent. Home exercise program added 04/08.` },
        { p: 38, t: `DISCHARGE 04/30/2026 · Dr. Cole
Total visits 03/03–04/30/2026: 24. Neck pain 3/10, improved. ROM 85%.
Patient reports she cannot keep coming 3x/week: her childcare arrangement ended and she has no one to watch her son during appointments.
Discharged to home exercise program; return or see orthopedics if symptoms worsen.` }] },
    { id: "DW13", arrived: "Vista MRI report.pdf", in: "incoming", dates: ["2026-03-16"], source: "Vista Imaging", doc: "MRI Cervical Spine", belongs: "04", bates: [39, 41], is: "Vista Imaging MRI cervical spine report, 03/16/2026",
      pages: [
        { p: "39–40", t: `VISTA IMAGING · MRI CERVICAL SPINE WITHOUT CONTRAST · 03/16/2026
Ordered by: Dr. Hannah Cole, DC   Indication: neck pain with right arm paresthesia after MVC 02/28/2026
Technique: multiplanar multisequence images.
Findings: alignment normal. C2-3 through C4-5 unremarkable. C6-7, C7-T1 unremarkable.` },
        { p: 41, t: `C5-6: 3 mm central disc protrusion contacting the ventral thecal sac, with mild right foraminal narrowing. No cord signal abnormality.
IMPRESSION:
1. 3 mm central disc protrusion at C5-6 with mild right foraminal narrowing.
2. No fracture.
Radiologist: H. Amari, MD` }] },
    { id: "DW13-DUP", arrived: "FAX_2026-09-02_1415.pdf", in: "incoming", dates: ["2026-03-16"], source: "Vista Imaging", doc: "MRI Report (duplicate fax)", belongs: "09", is: "Duplicate fax of the Vista MRI report (same 3 pages): keep one copy, don't Bates it twice",
      pages: [{ p: "1–3", t: `[Fax header 08/19/2026 14:15 · Vista Imaging · 3 pages]
VISTA IMAGING · MRI CERVICAL SPINE WITHOUT CONTRAST · 03/16/2026
… same report, same three pages as "Vista MRI report.pdf" …
IMPRESSION: 1. 3 mm central disc protrusion at C5-6 with mild right foraminal narrowing. 2. No fracture.` }] },
    { id: "DW14", arrived: "COA records Rhodes.pdf", in: "incoming", dates: ["2026-04-06", "2026-08-07"], source: "Crescent Orthopedic Associates", doc: "Records", belongs: "04", bates: [42, 59], is: "Crescent Orthopedic Associates records, 04/06 and 08/07/2026",
      pages: [
        { p: "42–51", t: `CRESCENT ORTHOPEDIC ASSOCIATES · New-patient packet 04/06/2026
Intake questionnaire, pain diagram (neck and right arm), medication list, insurance cards.
Past history (0045): "low back strain Jan 2025, resolved, no treatment since." No prior neck injury.` },
        { p: 52, t: `CONSULTATION 04/06/2026 · Rajiv Menon, MD (orthopedic spine)
Referred by Dr. Cole for right arm symptoms. Rear-end MVC 02/28/2026. Neck pain 5/10, numbness right thumb and index finger.` },
        { p: 53, t: `Exam: positive Spurling's test on the right. Right biceps and brachioradialis reflexes 1+ (left 2+). Decreased sensation to light touch, right thumb (C6 dermatome). Grip 4+/5 right.` },
        { p: 54, t: `MRI 03/16/2026 reviewed: 3 mm central disc protrusion at C5-6 with right foraminal narrowing, consistent with exam.` },
        { p: 55, t: `ASSESSMENT: C5-6 disc protrusion with right C6 radiculopathy.
CAUSATION: Within a reasonable degree of medical probability, Ms. Rhodes's C5-6 disc protrusion with right C6 radiculopathy was caused by the 02/28/2026 motor vehicle collision. Her January 2025 lumbar strain involved a different region of the spine and had resolved.
Plan: finish chiropractic course; refer to pain management for an epidural steroid injection if radicular symptoms persist. Recheck after treatment.` },
        { p: 56, t: `FOLLOW-UP 08/07/2026 · Dr. Menon
Interval: ESI at Stonebridge 06/26 helped. Neck pain 2/10, arm numbness occasional. Sleep still interrupted by neck pain some nights.` },
        { p: 57, t: `MMI: Patient has reached maximum medical improvement as of today.
FUTURE CARE: Within a reasonable degree of medical probability she will need up to 2 additional cervical epidural steroid injections over the next 2 years for flare-ups, at approximately $4,680.00 each (total $9,360.00).` },
        { p: 58, t: `Work: full duty, no restrictions. Return PRN. — A. Menon, MD` },
        { p: 59, t: `REFERRAL 04/06/2026 · To: Stonebridge Pain Management
Please evaluate for cervical ESI, C5-6, right radicular symptoms, if not resolved after chiropractic course. — A. Menon, MD` }] },
    { id: "DW15", arrived: "Stonebridge_PM_records.pdf", in: "incoming", dates: ["2026-06-12", "2026-06-26"], source: "Stonebridge Pain Management", doc: "Records", belongs: "04", bates: [60, 66], is: "Stonebridge Pain Management records, 06/12 and 06/26/2026",
      pages: [
        { p: 60, t: `STONEBRIDGE PAIN MANAGEMENT · NEW PATIENT 06/12/2026 · R. Osei, MD
Referred by Dr. Menon (04/06). Patient stopped chiropractic 04/30 (childcare). Since then neck pain has continued and is getting worse, now 6/10, with right arm numbness returning, especially at night.` },
        { p: "61–63", t: `Exam: positive right Spurling's; decreased sensation right C6.
Plan: interlaminar cervical epidural steroid injection C5-6 under fluoroscopy. Consent reviewed. LOP on file.` },
        { p: 64, t: `PROCEDURE NOTE 06/26/2026 · Cervical interlaminar epidural steroid injection, C5-6 (CPT 62321), fluoroscopic guidance.
Pre-procedure pain: 6/10.` },
        { p: "65–66", t: `Tolerated well, no complications. Post-procedure pain: 2/10.
Follow-up with Dr. Menon. May repeat for flare-ups.` }] },
    // ---------- bills ----------
    { id: "DW16", arrived: "GMH UB04.pdf", in: "incoming", dates: ["2026-02-28"], source: "Glenwood Memorial Hospital", doc: "Itemized Statement (UB-04)", belongs: "05", is: "Glenwood Memorial Hospital itemized statement (UB-04), 02/28/2026",
      pages: [{ p: "1 of 1", t: `GLENWOOD MEMORIAL HOSPITAL · UB-04 ITEMIZED STATEMENT · Patient Tamika Rhodes · DOS 02/28/2026
0450 Emergency room level 4            $2,772.00
0350 CT cervical spine w/o contrast    $2,568.00
0250 Pharmacy                            $192.00
0300 Laboratory                          $288.00
TOTAL CHARGES                          $5,820.00
Cedarpoint Health contractual adjustment  -$2,760.00
Cedarpoint Health payment                 -$2,400.00
Patient payment (deductible) 04/14/2026     -$660.00
BALANCE                                     $0.00` }] },
    { id: "DW17", arrived: "GEP 1500.pdf", in: "incoming", dates: ["2026-02-28"], source: "Glenwood Emergency Physicians", doc: "Statement (CMS-1500)", belongs: "05", is: "Glenwood Emergency Physicians statement (CMS-1500)",
      pages: [{ p: "1 of 1", t: `GLENWOOD EMERGENCY PHYSICIANS · CMS-1500 · Patient Tamika Rhodes
DOS 02/28/2026  99284 ED visit, high complexity     $1,344.00
Paid by Bluestem Insurance (PIP) 04/06/2026   -$1,344.00
BALANCE                                             $0.00` }] },
    { id: "DW18", arrived: "receipt - hilltop pharmacy.pdf", in: "incoming", dates: ["2026-02-28"], source: "Hilltop Pharmacy", doc: "Receipt", belongs: "05", is: "Hilltop Pharmacy receipt, 02/28/2026",
      pages: [{ p: "1 of 1", t: `HILLTOP PHARMACY · 02/28/2026 22:14
cyclobenzaprine 5 mg #30     $50.28
ibuprofen 600 mg #60         $53.40
TOTAL PAID (card ****2231)   $103.68` }] },
    { id: "DW19", arrived: "PSC ledger LOP.pdf", in: "incoming", dates: ["2026-08-27"], source: "Pathway Spine & Chiropractic", doc: "Ledger", belongs: "05", is: "Pathway Spine ledger (LOP; includes the 2025 charges)",
      pages: [{ p: "1 of 2", t: `PATHWAY SPINE & CHIROPRACTIC · PATIENT LEDGER · Tamika Rhodes · Printed 08/27/2026
01/08/2025  Exam, new patient                 $150.00   (self-pay, unpaid)
01/15/2025  Treatment                          $96.00
01/29/2025  Treatment                          $96.00
            2025 subtotal                     $342.00
03/03/2026–04/30/2026  24 visits × $288.00   $6,912.00   LOP on file 03/03/2026
Payments: none
ACCOUNT BALANCE                             $7,254.00` }, { p: "2 of 2", t: `Visit detail 2026: 03/03, 03/04, 03/06, 03/09, 03/11, 03/13, 03/17, 03/20, 03/23, 03/25, 03/27, 03/30, 04/01, 04/03, 04/08, 04/10, 04/13, 04/15, 04/17, 04/20, 04/22, 04/24, 04/27, 04/30 · $288.00 each (CPT 98941, 97014, 97012)` }] },
    { id: "DW20", arrived: "Vista acct ledger.pdf", in: "incoming", dates: ["2026-08-27"], source: "Vista Imaging", doc: "Ledger", belongs: "05", is: "Vista Imaging ledger (lists the MRI twice)",
      pages: [{ p: "1 of 1", t: `VISTA IMAGING · ACCOUNT LEDGER · Tamika Rhodes · Printed 08/27/2026
03/16/2026  72141 MRI cervical spine w/o contrast   $2,880.00
03/19/2026  72141 MRI cervical spine w/o contrast   $2,880.00   (re-posted)
04/21/2026  Payment, Bluestem PIP              -$1,656.00
BALANCE DUE                                        $4,104.00` }] },
    { id: "DW21", arrived: "COA ledger.pdf", in: "incoming", dates: ["2026-08-31"], source: "Crescent Orthopedic Associates", doc: "Ledger", belongs: "05", is: "Crescent Orthopedic ledger",
      pages: [{ p: "1 of 1", t: `CRESCENT ORTHOPEDIC ASSOCIATES · LEDGER · Tamika Rhodes · Printed 08/31/2026
04/06/2026  99204 New patient consult     $780.00
            Cedarpoint adjustment        -$300.00
            Cedarpoint payment           -$450.00
            Patient copay                 -$30.00
08/07/2026  99214 Follow-up               $390.00
            Cedarpoint adjustment        -$150.00
            Cedarpoint payment           -$240.00
BALANCE                                    $0.00` }] },
    { id: "DW22", arrived: "Stonebridge stmt 08-28.pdf", in: "incoming", dates: ["2026-08-14"], source: "Stonebridge Pain Management", doc: "Balance Statement", belongs: "05", is: "Stonebridge balance-due statement, 08/14/2026 (not itemized)",
      pages: [{ p: "1 of 1", t: `STONEBRIDGE PAIN MANAGEMENT · STATEMENT 08/14/2026
Patient: Tamika Rhodes     Account 27-5513     LOP on file
PREVIOUS BALANCE   $5,190.00
NEW CHARGES            $0.00
AMOUNT DUE         $5,190.00
Please remit. Questions: (555) 309-2648` }] },
    { id: "DW24", arrived: "Birchwood FP stmt.pdf", in: "incoming", dates: ["2026-04-18"], source: "Birchwood Family Practice", doc: "Statement", belongs: "05", is: "Birchwood Family Practice statement, 04/18/2026 wellness exam (unrelated)",
      pages: [{ p: "1 of 1", t: `BIRCHWOOD FAMILY PRACTICE · STATEMENT · Tamika Rhodes
DOS 04/18/2026  99396 Preventive visit (annual wellness exam), age 18–39   $330.00
Reason for visit: annual physical. Labs ordered. Discussed sleep and diet.
Paid by Cedarpoint Health (preventive, 100%)                           -$330.00
BALANCE                                                                    $0.00` }] },
    // ---------- wages and damages ----------
    { id: "DW25", arrived: "LUSD wage verif.pdf", in: "incoming", dates: ["2026-09-08"], source: "Glenwood USD", doc: "Wage and Time-Loss Verification", belongs: "06", is: "Glenwood USD wage and time-loss verification",
      pages: [{ p: "1 of 1", t: `GLENWOOD UNIFIED SCHOOL DISTRICT · HUMAN RESOURCES · 09/08/2026
Employee: Tamika Rhodes · Position: Instructional Aide · Hire date 08/2019
Rate: $33.60/hour · Schedule: 8 hours/day, Monday–Friday ($268.80/day)
Absent, unpaid: 03/02/2026 through 03/19/2026 (14 workdays). Returned to work 03/20/2026 on light duty.
Wages lost: 14 days × $268.80 = $3,763.20
Certified by: J. Ramos, HR Specialist` }] },
    { id: "DW26", arrived: "Impact statement signed.pdf", in: "incoming", dates: ["2026-09-16"], source: "Tamika Rhodes", doc: "Client Impact Statement", belongs: "06", is: "Client impact statement, signed 09/16/2026",
      pages: [{ p: "1 of 1", t: `IMPACT STATEMENT · Tamika Rhodes · 09/16/2026
For about six weeks after the crash I couldn't lift my 3-year-old son. My husband had to get him in and out of his car seat and the bath. I couldn't turn my head to check my blind spot, so I didn't drive.
I used to run a 5K every Saturday morning with my running group. I haven't run since February.
I still wake up at night with neck pain when I roll over, a few nights a week.
I missed almost three weeks of work at the school and I was scared about the bills.
I swear this is true. — Tamika Rhodes (signed)` }] },
    // ---------- arrives later in the week ----------
    { id: "DW23", arrived: "Stonebridge itemized 10-07.pdf", in: "wednesday", dates: ["2026-09-23"], source: "Stonebridge Pain Management", doc: "Itemized Bill", belongs: "05", is: "Stonebridge itemized bill with CPT codes, 09/23/2026",
      pages: [{ p: "1 of 1", t: `STONEBRIDGE PAIN MANAGEMENT · ITEMIZED STATEMENT · 09/23/2026 · Account 27-5513
06/12/2026  99204  New patient evaluation                                   $510.00
06/26/2026  62321  Interlaminar epidural steroid injection, cervical, w/ imaging   $4,680.00
TOTAL CHARGES   $5,190.00     PAYMENTS $0.00     BALANCE $5,190.00 (LOP on file)` }] },
    { id: "DW29", arrived: "Meridian response 11-04-2026.pdf", in: "later", dates: ["2026-10-21"], source: "Meridian Shield", doc: "Response and Offer", belongs: "08", is: "Meridian response and $22,200.00 offer, 10/21/2026",
      pages: [{ p: "1 of 2", t: `MERIDIAN SHIELD INSURANCE CO.                     10/21/2026
Re: Tamika Rhodes · Insured Brian Lindqvist · Claim MS-26-0288409

We have reviewed your 09/24/2026 demand for $102,000.00. Our evaluation:
1. GAP IN TREATMENT. Your client stopped treating on 04/30 and did not return until 06/12, 43 days later. This suggests her injury had resolved.
2. PRIOR INJURY. Records show back treatment at Pathway Spine in January 2025. The claimed injuries are pre-existing.
3. EXCESSIVE CHIROPRACTIC. Twenty-four chiropractic visits is excessive for a soft-tissue strain.
4. PAID, NOT BILLED. We value medical specials at the amounts actually paid, not the amounts billed.
5. SPECULATIVE FUTURE CARE. Future injections are speculative and will not be considered.` }, { p: "2 of 2", t: `Based on the above, we offer $22,200.00 in full settlement of all claims. This offer is open for 30 days.
Gary Holt, Senior Claims Adjuster` }] },
    { id: "DW30", arrived: "Meridian records request 11-04-2026.pdf", in: "later", dates: ["2026-10-21"], source: "Meridian Shield", doc: "Prior Records Request", belongs: "08", is: "Meridian request for 5 years of prior records, 10/21/2026",
      pages: [{ p: "1 of 1", t: `MERIDIAN SHIELD INSURANCE CO.                     10/21/2026
Claim MS-26-0288409
To complete our evaluation, please provide all medical records for your client from any provider for the five years before the date of loss, and a signed authorization allowing us to request them directly.
Gary Holt` }] },
  ];

  const pad4 = (n) => String(n).padStart(4, "0");
  DOCS.forEach((d) => { if (d.bates) d.batesText = `RHODES ${pad4(d.bates[0])}-${pad4(d.bates[1])}`; });

  // ---------- the itemization: candidate lines from the bills (the trainee includes or excludes each, and enters amounts) ----------
  const ITEM_LINES = [
    { k: "rmc", prov: "Glenwood Memorial Hospital", svc: "ED facility, CT cervical", dos: "02/28/2026", src: "GMH UB04", inc: true, billed: 5820, adj: 2760, bh: 2400, pip: 0, client: 660, bal: 0 },
    { k: "rep", prov: "Glenwood Emergency Physicians", svc: "ED physician 99284", dos: "02/28/2026", src: "GEP 1500", inc: true, billed: 1344, adj: 0, bh: 0, pip: 1344, client: 0, bal: 0 },
    { k: "rx", prov: "Hilltop Pharmacy", svc: "Prescriptions", dos: "02/28/2026", src: "Hilltop Pharmacy receipt", inc: true, billed: 103.68, adj: 0, bh: 0, pip: 0, client: 103.68, bal: 0 },
    { k: "hs25", prov: "Pathway Spine & Chiropractic", svc: "2025 low back visits (3)", dos: "01/08–01/29/2025", src: "PSC ledger p.1", inc: false, why: "before", billed: 342 },
    { k: "hs", prov: "Pathway Spine & Chiropractic", svc: "24 visits × $288 (LOP)", dos: "03/03–04/30/2026", src: "PSC ledger p.1–2", inc: true, billed: 6912, adj: 0, bh: 0, pip: 0, client: 0, bal: 6912 },
    { k: "mri", prov: "Vista Imaging", svc: "MRI cervical 72141", dos: "03/16/2026", src: "Vista ledger", inc: true, billed: 2880, adj: 0, bh: 0, pip: 1656, client: 0, bal: 1224 },
    { k: "mri2", prov: "Vista Imaging", svc: "MRI cervical 72141 (re-posted 03/19)", dos: "03/19/2026", src: "Vista ledger", inc: false, why: "duplicate", billed: 2880 },
    { k: "soa1", prov: "Crescent Orthopedic Associates", svc: "Consult 99204", dos: "04/06/2026", src: "COA ledger", inc: true, billed: 780, adj: 300, bh: 450, pip: 0, client: 30, bal: 0 },
    { k: "ng", prov: "Birchwood Family Practice", svc: "Wellness exam 99396", dos: "04/18/2026", src: "Birchwood statement", inc: false, why: "unrelated", billed: 330 },
    { k: "bay1", prov: "Stonebridge Pain Management", svc: "New patient eval 99204", dos: "06/12/2026", src: "Stonebridge itemized 09/23", inc: true, billed: 510, adj: 0, bh: 0, pip: 0, client: 0, bal: 510, wed: true },
    { k: "bay2", prov: "Stonebridge Pain Management", svc: "Cervical ESI 62321", dos: "06/26/2026", src: "Stonebridge itemized 09/23", inc: true, billed: 4680, adj: 0, bh: 0, pip: 0, client: 0, bal: 4680, wed: true },
    { k: "soa2", prov: "Crescent Orthopedic Associates", svc: "Follow-up 99214 (MMI)", dos: "08/07/2026", src: "COA ledger", inc: true, billed: 390, adj: 150, bh: 240, pip: 0, client: 0, bal: 0 },
  ];
  const ITEM_TOTALS = { billed: 23419.68, adj: 3210, bh: 3090, pip: 3000, client: 793.68, bal: 13326, all: 26971.68 };
  const LIENS = [
    ["hs", "Pathway Spine LOP", 6912], ["bay", "Stonebridge LOP", 5190], ["cv", "Vista balance after PIP", 1224], ["bh", "Cedarpoint reimbursement claim (to date)", 3090], ["pip", "Bluestem PIP reimbursement", 0],
  ];

  // ---------- chronology: the encounters the injury chronology must hold ----------
  const CHRONO = [
    { k: "prior", date: "01/08/2025", alt: ["01/2025", "01/29/2025", "01/15/2025"], what: "Pathway Spine 2025 prior visits (low back strain, resolved)", bates: [10, 11], flag: "prior" },
    { k: "ed", date: "02/28/2026", what: "Glenwood Memorial Hospital ED", bates: [1, 9] },
    { k: "hsi", date: "03/03/2026", what: "Pathway Spine initial exam (plan 3x/week × 8 weeks)", bates: [12, 15] },
    { k: "mri", date: "03/16/2026", what: "Vista MRI: 3 mm central disc protrusion at C5-6", bates: [39, 41], flag: "objective" },
    { k: "reeval", date: "03/17/2026", what: "Pathway Spine re-evaluation, RTW 03/20", bates: [26, 26] },
    { k: "soa", date: "04/06/2026", what: "Crescent consult: Dx C5-6 protrusion, right C6 radiculopathy; causation", bates: [52, 55], flag: "causation" },
    { k: "dc", date: "04/30/2026", what: "Pathway Spine discharge (24 visits; childcare)", bates: [38, 38], flag: "gap" },
    { k: "bay", date: "06/12/2026", what: "Stonebridge evaluation (continuing, worsening symptoms)", bates: [60, 63], flag: "gap" },
    { k: "esi", date: "06/26/2026", what: "Cervical ESI C5-6, pain 6/10 → 2/10", bates: [64, 66], flag: "procedure" },
    { k: "mmi", date: "08/07/2026", what: "Crescent follow-up: MMI, future care 2 ESIs × $4,680", bates: [56, 58], flag: "mmi" },
  ];
  const FLAGS = [["", "—"], ["prior", "Prior injury"], ["gap", "Gap in treatment"], ["objective", "Objective finding"], ["causation", "Causation opinion"], ["procedure", "Procedure"], ["mmi", "MMI / future care"], ["rtw", "Work status"]];

  const EXHIBITS = [
    ["A", "Police report (GPD-26-029915)"],
    ["B", "Scene and vehicle photos"],
    ["C", "Medical summary and chronology"],
    ["D", "Itemized medical specials"],
    ["E", "Medical records RHODES 0001–0066, then bills, by provider in date order"],
    ["F", "Glenwood USD wage verification"],
    ["G", "Client impact statement"],
  ];

  g.MDCASE = { FOLDERS, PEOPLE, DOCS, ITEM_LINES, ITEM_TOTALS, LIENS, CHRONO, FLAGS, EXHIBITS,
    client: "Tamika Rhodes", insured: "Brian Lindqvist", claim: "MS-26-0288409", doi: "02/28/2026", demand: "$102,000.00" };
})(globalThis);
