/* ============================================================
   🗂 Valdez v. Penn: the Med Sum & Demand practice case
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
    lam: { name: "Victor Lam", role: "Adjuster, Copperline Mutual Insurance Co.", ic: "🏢", ext: "(555) 410-3381" },
    erin: { name: "Erin Valdez", role: "Client", ic: "🙋", ext: "(555) 863-4402" },
    meadowlark: { name: "Lynn, Billing", role: "Meadowlark Pain Management", ic: "🏥", ext: "(555) 309-8814" },
    sunpath: { name: "Recovery Unit", role: "Sunpath Health", ic: "🩺", ext: "recovery@sunpath.example" },
    records: { name: "Records Desk", role: "Fax line", ic: "📠", ext: "Fax 1" },
    lead: { name: "Team Lead", role: "Demand Team", ic: "🧭", ext: "x200" },
  };

  // ---------- documents: what each file says, page by page (p = Bates page or page label, t = text) ----------
  const DOCS = [
    { id: "DW01", arrived: "Handoff memo - Valdez (M. Webb).pdf", in: "incoming", dates: ["2026-11-16"], source: "Marcus Webb", doc: "Handoff Memo", belongs: "01", is: "Case handoff memo from Marcus Webb, 11/16/2026",
      pages: [{ p: "1 of 1", t: `INTERNAL MEMO, CASE HANDOFF
To: Demand Specialist      From: Marcus Webb, Case Manager      Date: 11/16/2026
Re: Erin Valdez v. Travis Penn · Copperline claim CL-26-0610374

Treatment phase is closed. Dr. Chen (Granite Peak Orthopedic) placed Erin at MMI on 10/02/2026. She signed her impact statement 11/11. Everything I have is in 01 Incoming, unsorted, as it came off the fax and the portal.

Providers: Brookfield Community Hospital ED, Brookfield Emergency Physicians, Willow Creek Spine & Chiropractic (LOP), Horizon Imaging (MRI), Granite Peak Orthopedic Associates, Meadowlark Pain Management (LOP, ESI 08/21).
Payers: Hartwell PIP ($3,250, exhausted), Sunpath Health (sent a reimbursement notice).
Liability: Copperline accepted 05/14. Limits letter came 08/26.

Attorney Bennett wants the demand out this week. She'll tell you the number.
I'm on the treatment-phase desk all week. Ping me with anything about how treatment went. Legal questions and corrections go to Attorney Bennett.
— MW` }] },
    { id: "DW02", arrived: "Intake_Valdez_Erin.pdf", in: "incoming", dates: ["2026-04-29"], source: "Client Intake", doc: "Intake Summary", belongs: "01", is: "Client intake summary, 04/29/2026",
      pages: [{ p: "1 of 2", t: `CLIENT INTAKE SUMMARY          Taken: 04/29/2026 by M. Webb (phone)

Client: Erin Valdez     DOB: 06/11/1991     Phone: (555) 863-4402
Address: 903 Heron Bay Road, Brookfield
Employer: Brookfield Unified School District, instructional aide, $36.40/hr, 8 hrs/day

Date of incident: 04/26/2026
Type: Motor vehicle, rear-end. Client was stopped at a red light at Elm St & 7th Ave.
Other driver: Travis Penn (Copperline Mutual)
Police: Brookfield PD responded. Report number to follow.

Injuries reported: neck pain, pain into right arm, headaches
Treatment so far: Brookfield Community Hospital ER same day; starting chiropractic at Willow Creek Spine 04/28
Health insurance: Sunpath Health    PIP: Hartwell Insurance ($3,250)` },
        { p: "2 of 2", t: `Prior injuries / prior claims: "None really, maybe a strain a while back."
Prior accidents: none
Household: married, one son (age 3)
Missed work: yes, out since the accident

Notes: Client very anxious about bills. Explained LOP for chiro. Retainer and HIPAA signed today.` }] },
    { id: "DW03", arrived: "Retainer+HIPAA signed.pdf", in: "incoming", dates: ["2026-04-29"], source: "Client", doc: "Retainer and HIPAA Authorization", belongs: "01", is: "Retainer and HIPAA authorization, signed 04/29/2026",
      pages: [{ p: "1 of 3", t: `CONTINGENCY FEE AGREEMENT
Client: Erin Valdez     Matter: Motor vehicle collision
The client retains the firm to pursue all claims arising from the collision… [standard terms]
Signed: Erin Valdez, 04/29/2026      Accepted: Attorney Bennett` }, { p: "2–3 of 3", t: `AUTHORIZATION FOR RELEASE OF PROTECTED HEALTH INFORMATION (HIPAA)
Patient: Erin Valdez   DOB 06/11/1991
Release to: the firm, for purposes of the client's injury claim only.
Expires: two years from signing.
Signed: Erin Valdez, 04/29/2026` }] },
    { id: "DW04", arrived: "BPD report 26-031477.pdf", in: "incoming", dates: ["2026-04-25"], source: "Brookfield Police Department", doc: "Police Report", belongs: "02", is: "Police report BPD-26-061905, 04/25/2026",
      pages: [{ p: "1 of 4", t: `BROOKFIELD POLICE DEPARTMENT · TRAFFIC COLLISION REPORT          Report No. BPD-26-061905
Date: 04/25/2026 (Saturday)   Time: 17:42   Location: Elm St & 7th Ave

UNIT 1: Erin Valdez, 2021 Mazda CX-5. Stopped for a red signal, northbound Elm St.
UNIT 2: Travis Penn, 2018 Toyota Tundra. Insurer: Copperline Mutual Insurance Co.

Narrative: Unit 2 failed to stop and struck the rear of Unit 1, which was stopped for the red signal. Moderate rear damage to Unit 1.
Statement, Driver 2: "I looked down at my phone for a second and she was just stopped there."
Statement, Driver 1: "I was stopped at the light and got hit hard from behind."
Injuries: Driver 1 complained of neck pain. Declined ambulance; transported by spouse to Brookfield Community Hospital.
Citation: Driver 2 cited, Following Too Closely.` }, { p: "2–4 of 4", t: `Diagram: Unit 1 stopped at the limit line; Unit 2 impact to rear center.
Witness: none listed. Officer: Ofc. R. Lindqvist #4471.` }] },
    { id: "DW05", arrived: "Photos log.pdf", in: "incoming", dates: ["2026-04-25"], source: "Client", doc: "Photo Log", belongs: "02", is: "Photo log, scene and vehicles",
      pages: [{ p: "1 of 1", t: `PHOTO LOG · Valdez collision 04/25/2026 (taken by client and spouse)
P-1  Rear bumper of Mazda CX-5, crushed and pushed in
P-2  Liftgate misaligned, tail-light cracked
P-3  Front of F-150 at the scene
P-4  Intersection of Elm St & 7th Ave, signal visible
P-5  Client's car seat in the back row (son not in car)
P-6  Repair estimate first page: $9,635.83` }] },
    { id: "DW06", arrived: "Copperline ltr 04-02-2026.pdf", in: "incoming", dates: ["2026-05-14"], source: "Copperline Mutual", doc: "Liability Acceptance", belongs: "03", is: "Copperline liability acceptance, 05/14/2026",
      pages: [{ p: "1 of 1", t: `COPPERLINE MUTUAL INSURANCE CO.                     05/14/2026
Re: Your client Erin Valdez · Our insured Travis Penn · Claim CL-26-0610374 · Date of loss 04/25/2026

We have completed our liability investigation and accept liability for this loss on behalf of our insured. Please send your demand with supporting records and bills when your client has completed treatment.
Victor Lam, Senior Claims Adjuster · (555) 410-3381` }] },
    { id: "DW07", arrived: "Copperline limits ltr.pdf", in: "incoming", dates: ["2026-08-26"], source: "Copperline Mutual", doc: "Policy Limits Letter", belongs: "03", is: "Copperline policy limits letter, 08/26/2026",
      pages: [{ p: "1 of 1", t: `COPPERLINE MUTUAL INSURANCE CO.                     08/26/2026
Claim CL-26-0610374 · Insured Travis Penn
In response to your request, the bodily injury liability limits of our insured's policy are $130,000 per person / $390,000 per occurrence. No umbrella policy is on file.
Victor Lam, Senior Claims Adjuster` }] },
    { id: "DW08", arrived: "Hartwell PIP log.pdf", in: "incoming", dates: ["2026-10-27"], source: "Hartwell Insurance", doc: "PIP Payment Log", belongs: "03", is: "Hartwell PIP payment log",
      pages: [{ p: "1 of 1", t: `HARTWELL INSURANCE · PIP PAYMENT LOG          Printed 10/27/2026
Insured: Erin Valdez   Claim PIP-8206-26   PIP limit: $3,250.00

06/01/2026  Brookfield Emergency Physicians   DOS 04/25/2026   $1,456.00
06/16/2026  Horizon Imaging                DOS 05/11/2026   $1,794.00
                                             Total paid:      $3,250.00
PIP benefits exhausted 06/16/2026. Under the policy, PIP has no right of reimbursement from the bodily injury recovery.` }] },
    { id: "DW09", arrived: "Sunpath notice.pdf", in: "incoming", dates: ["2026-09-23"], source: "Sunpath Health", doc: "Reimbursement Claim Notice", belongs: "03", is: "Sunpath Health reimbursement claim notice",
      pages: [{ p: "1 of 1", t: `SUNPATH HEALTH · RECOVERY UNIT                  09/23/2026
Member: Erin Valdez · Incident date 04/25/2026 · Recovery file BH-R-55102

We have paid accident-related claims and assert our right of reimbursement from any recovery:
  Brookfield Community Hospital      DOS 04/25/2026   $2,600.00
  Granite Peak Orthopedic Associates  DOS 06/01/2026     $487.50
  Granite Peak Orthopedic Associates  DOS 10/02/2026     $260.00
  Total paid to date:                            $3,347.50
This amount may increase. Request a final lien amount before disbursing any settlement.` }] },
    // ---------- medical records (Bates VALDEZ 0001–0066) ----------
    { id: "DW10", arrived: "FAX_2026-08-26_0931.pdf", in: "incoming", dates: ["2026-04-25"], source: "Brookfield Community Hospital", doc: "ED Record", belongs: "04", bates: [1, 9], is: "Brookfield Community Hospital ED record, 04/25/2026",
      pages: [
        { p: 1, t: `BROOKFIELD COMMUNITY HOSPITAL · EMERGENCY DEPARTMENT
Patient: Erin Valdez   DOB 06/11/1991   Arrival: 04/25/2026 18:31 by private vehicle
Chief complaint: neck pain after MVC
HPI: 34 y/o F, restrained driver, stopped at a red light, rear-ended at moderate speed approx. 1 hour PTA. Neck pain 7/10, worse with turning, tingling into right forearm. No LOC.` },
        { p: "2–4", t: `Exam: paraspinal cervical tenderness bilaterally, ROM limited by pain. Strength 5/5. Sensation intact. Reflexes symmetric.
Imaging: CT cervical spine without contrast: no acute fracture or malalignment.` },
        { p: "5–7", t: `Diagnosis: acute cervical strain (S16.1XXA); motor vehicle collision.
Rx: cyclobenzaprine 5 mg; ibuprofen 600 mg. Soft collar not given.
Disposition: discharged home 21:05. Follow up with primary care or chiropractor in 2–3 days. Return for weakness or numbness.` },
        { p: "8–9", t: `Discharge instructions and signature pages. ED physician: Brookfield Emergency Physicians group (billed separately).` }] },
    { id: "DW11", arrived: "HarborSpine_old records.pdf", in: "incoming", dates: ["2025-01-08", "2025-01-29"], source: "Willow Creek Spine & Chiropractic", doc: "2025 Prior Records", belongs: "04", bates: [10, 11], is: "Willow Creek Spine & Chiropractic 2025 prior records (low back strain, 01/08–01/29/2025)",
      pages: [
        { p: 10, t: `WILLOW CREEK SPINE & CHIROPRACTIC · INITIAL EXAM 01/08/2025
Patient: Erin Valdez. Complaint: low back pain after lifting a box at home, 3 days.
Dx: lumbar strain (S39.012A). Cervical spine: no complaints, full ROM.
Plan: 3 visits, home exercises.` },
        { p: 11, t: `Visits 01/15/2025 and 01/29/2025: low back pain 1/10 → 0/10. "Feels back to normal."
01/29/2025: RESOLVED. Discharged from care.` }] },
    { id: "DW12", arrived: "scan0042.pdf", in: "incoming", dates: ["2026-04-28", "2026-06-25"], source: "Willow Creek Spine & Chiropractic", doc: "2026 Records", belongs: "04", bates: [12, 38], is: "Willow Creek Spine & Chiropractic 2026 records, 04/28–06/25/2026",
      pages: [
        { p: "12–15", t: `WILLOW CREEK SPINE & CHIROPRACTIC · INITIAL EXAM 04/28/2026 · Dr. Julia Fenwick, DC
History: rear-ended 04/25/2026 while stopped. Neck pain 7/10 with pain and tingling into the right arm; headaches. Seen at Brookfield Community ED.
Prior: lumbar strain 01/2025, resolved. No prior neck complaints.
Exam: cervical ROM reduced 40%; right Spurling's provokes arm pain; muscle spasm C3–T1.
Dx: cervical sprain/strain; rule out disc injury.
Plan: chiropractic care 3x/week for 8 weeks; order MRI cervical spine; off work, re-evaluate 05/12.` },
        { p: "16–25", t: `DAILY TREATMENT NOTES 04/29, 05/01, 05/04, 05/06, 05/08/2026 (two pages each)
Adjustments, electric stim, traction. Neck pain 7/10 → 6/10. Right arm tingling persists.` },
        { p: 26, t: `RE-EVALUATION 05/12/2026 · Dr. Fenwick
MRI reviewed (Horizon 05/11). Neck pain 5/10, ROM improved to 70%.
Work: released to return to work 05/15/2026, no lifting over 20 lbs for 4 weeks.
Continue care 3x/week. Refer to orthopedics for radicular symptoms.` },
        { p: "27–37", t: `DAILY TREATMENT NOTES 05/15 through 06/22/2026 (16 visits)
Pain trending 5/10 → 3/10. Arm tingling intermittent. Home exercise program added 06/03.` },
        { p: 38, t: `DISCHARGE 06/25/2026 · Dr. Fenwick
Total visits 04/28–06/25/2026: 24. Neck pain 3/10, improved. ROM 85%.
Patient reports she cannot keep coming 3x/week: her childcare arrangement ended and she has no one to watch her son during appointments.
Discharged to home exercise program; return or see orthopedics if symptoms worsen.` }] },
    { id: "DW13", arrived: "Horizon MRI report.pdf", in: "incoming", dates: ["2026-05-11"], source: "Horizon Imaging", doc: "MRI Cervical Spine", belongs: "04", bates: [39, 41], is: "Horizon Imaging MRI cervical spine report, 05/11/2026",
      pages: [
        { p: "39–40", t: `HORIZON IMAGING · MRI CERVICAL SPINE WITHOUT CONTRAST · 05/11/2026
Ordered by: Dr. Julia Fenwick, DC   Indication: neck pain with right arm paresthesia after MVC 04/25/2026
Technique: multiplanar multisequence images.
Findings: alignment normal. C2-3 through C4-5 unremarkable. C6-7, C7-T1 unremarkable.` },
        { p: 41, t: `C5-6: 3 mm central disc protrusion contacting the ventral thecal sac, with mild right foraminal narrowing. No cord signal abnormality.
IMPRESSION:
1. 3 mm central disc protrusion at C5-6 with mild right foraminal narrowing.
2. No fracture.
Radiologist: H. Amari, MD` }] },
    { id: "DW13-DUP", arrived: "FAX_2026-09-02_1415.pdf", in: "incoming", dates: ["2026-05-11"], source: "Horizon Imaging", doc: "MRI Report (duplicate fax)", belongs: "09", is: "Duplicate fax of the Horizon MRI report (same 3 pages): keep one copy, don't Bates it twice",
      pages: [{ p: "1–3", t: `[Fax header 10/14/2026 14:15 · Horizon Imaging · 3 pages]
HORIZON IMAGING · MRI CERVICAL SPINE WITHOUT CONTRAST · 05/11/2026
… same report, same three pages as "Horizon MRI report.pdf" …
IMPRESSION: 1. 3 mm central disc protrusion at C5-6 with mild right foraminal narrowing. 2. No fracture.` }] },
    { id: "DW14", arrived: "GPO records Valdez.pdf", in: "incoming", dates: ["2026-06-01", "2026-10-02"], source: "Granite Peak Orthopedic Associates", doc: "Records", belongs: "04", bates: [42, 59], is: "Granite Peak Orthopedic Associates records, 06/01 and 10/02/2026",
      pages: [
        { p: "42–51", t: `GRANITE PEAK ORTHOPEDIC ASSOCIATES · New-patient packet 06/01/2026
Intake questionnaire, pain diagram (neck and right arm), medication list, insurance cards.
Past history (0045): "low back strain Jan 2025, resolved, no treatment since." No prior neck injury.` },
        { p: 52, t: `CONSULTATION 06/01/2026 · David Chen, MD (orthopedic spine)
Referred by Dr. Fenwick for right arm symptoms. Rear-end MVC 04/25/2026. Neck pain 5/10, numbness right thumb and index finger.` },
        { p: 53, t: `Exam: positive Spurling's test on the right. Right biceps and brachioradialis reflexes 1+ (left 2+). Decreased sensation to light touch, right thumb (C6 dermatome). Grip 4+/5 right.` },
        { p: 54, t: `MRI 05/11/2026 reviewed: 3 mm central disc protrusion at C5-6 with right foraminal narrowing, consistent with exam.` },
        { p: 55, t: `ASSESSMENT: C5-6 disc protrusion with right C6 radiculopathy.
CAUSATION: Within a reasonable degree of medical probability, Ms. Valdez's C5-6 disc protrusion with right C6 radiculopathy was caused by the 04/25/2026 motor vehicle collision. Her January 2025 lumbar strain involved a different region of the spine and had resolved.
Plan: finish chiropractic course; refer to pain management for an epidural steroid injection if radicular symptoms persist. Recheck after treatment.` },
        { p: 56, t: `FOLLOW-UP 10/02/2026 · Dr. Chen
Interval: ESI at Meadowlark 08/21 helped. Neck pain 2/10, arm numbness occasional. Sleep still interrupted by neck pain some nights.` },
        { p: 57, t: `MMI: Patient has reached maximum medical improvement as of today.
FUTURE CARE: Within a reasonable degree of medical probability she will need up to 2 additional cervical epidural steroid injections over the next 2 years for flare-ups, at approximately $5,070.00 each (total $10,140.00).` },
        { p: 58, t: `Work: full duty, no restrictions. Return PRN. — A. Chen, MD` },
        { p: 59, t: `REFERRAL 06/01/2026 · To: Meadowlark Pain Management
Please evaluate for cervical ESI, C5-6, right radicular symptoms, if not resolved after chiropractic course. — A. Chen, MD` }] },
    { id: "DW15", arrived: "Meadowlark_PM_records.pdf", in: "incoming", dates: ["2026-08-07", "2026-08-21"], source: "Meadowlark Pain Management", doc: "Records", belongs: "04", bates: [60, 66], is: "Meadowlark Pain Management records, 08/07 and 08/21/2026",
      pages: [
        { p: 60, t: `MEADOWLARK PAIN MANAGEMENT · NEW PATIENT 08/07/2026 · R. Osei, MD
Referred by Dr. Chen (06/01). Patient stopped chiropractic 06/25 (childcare). Since then neck pain has continued and is getting worse, now 6/10, with right arm numbness returning, especially at night.` },
        { p: "61–63", t: `Exam: positive right Spurling's; decreased sensation right C6.
Plan: interlaminar cervical epidural steroid injection C5-6 under fluoroscopy. Consent reviewed. LOP on file.` },
        { p: 64, t: `PROCEDURE NOTE 08/21/2026 · Cervical interlaminar epidural steroid injection, C5-6 (CPT 62321), fluoroscopic guidance.
Pre-procedure pain: 6/10.` },
        { p: "65–66", t: `Tolerated well, no complications. Post-procedure pain: 2/10.
Follow-up with Dr. Chen. May repeat for flare-ups.` }] },
    // ---------- bills ----------
    { id: "DW16", arrived: "BCH UB04.pdf", in: "incoming", dates: ["2026-04-25"], source: "Brookfield Community Hospital", doc: "Itemized Statement (UB-04)", belongs: "05", is: "Brookfield Community Hospital itemized statement (UB-04), 04/25/2026",
      pages: [{ p: "1 of 1", t: `BROOKFIELD COMMUNITY HOSPITAL · UB-04 ITEMIZED STATEMENT · Patient Erin Valdez · DOS 04/25/2026
0450 Emergency room level 4            $3,003.00
0350 CT cervical spine w/o contrast    $2,782.00
0250 Pharmacy                            $208.00
0300 Laboratory                          $312.00
TOTAL CHARGES                          $6,305.00
Sunpath Health contractual adjustment  -$2,990.00
Sunpath Health payment                 -$2,600.00
Patient payment (deductible) 06/09/2026     -$715.00
BALANCE                                     $0.00` }] },
    { id: "DW17", arrived: "BEP 1500.pdf", in: "incoming", dates: ["2026-04-25"], source: "Brookfield Emergency Physicians", doc: "Statement (CMS-1500)", belongs: "05", is: "Brookfield Emergency Physicians statement (CMS-1500)",
      pages: [{ p: "1 of 1", t: `BROOKFIELD EMERGENCY PHYSICIANS · CMS-1500 · Patient Erin Valdez
DOS 04/25/2026  99284 ED visit, high complexity     $1,456.00
Paid by Hartwell Insurance (PIP) 06/01/2026   -$1,456.00
BALANCE                                             $0.00` }] },
    { id: "DW18", arrived: "receipt - neighborhood pharmacy.pdf", in: "incoming", dates: ["2026-04-25"], source: "Neighborhood Pharmacy", doc: "Receipt", belongs: "05", is: "Neighborhood Pharmacy receipt, 04/25/2026",
      pages: [{ p: "1 of 1", t: `NEIGHBORHOOD PHARMACY · 04/25/2026 22:14
cyclobenzaprine 5 mg #30     $54.47
ibuprofen 600 mg #60         $57.85
TOTAL PAID (card ****2231)   $112.32` }] },
    { id: "DW19", arrived: "WCS ledger LOP.pdf", in: "incoming", dates: ["2026-10-22"], source: "Willow Creek Spine & Chiropractic", doc: "Ledger", belongs: "05", is: "Willow Creek Spine ledger (LOP; includes the 2025 charges)",
      pages: [{ p: "1 of 2", t: `WILLOW CREEK SPINE & CHIROPRACTIC · PATIENT LEDGER · Erin Valdez · Printed 10/22/2026
01/08/2025  Exam, new patient                 $162.50   (self-pay, unpaid)
01/15/2025  Treatment                          $104.00
01/29/2025  Treatment                          $104.00
            2025 subtotal                     $370.50
04/28/2026–06/25/2026  24 visits × $312.00   $7,488.00   LOP on file 04/28/2026
Payments: none
ACCOUNT BALANCE                             $7,858.50` }, { p: "2 of 2", t: `Visit detail 2026: 04/28, 04/29, 05/01, 05/04, 05/06, 05/08, 05/12, 05/15, 05/18, 05/20, 05/22, 05/25, 05/27, 05/29, 06/03, 06/05, 06/08, 06/10, 06/12, 06/15, 06/17, 06/19, 06/22, 06/25 · $312.00 each (CPT 98941, 97014, 97012)` }] },
    { id: "DW20", arrived: "Horizon acct ledger.pdf", in: "incoming", dates: ["2026-10-22"], source: "Horizon Imaging", doc: "Ledger", belongs: "05", is: "Horizon Imaging ledger (lists the MRI twice)",
      pages: [{ p: "1 of 1", t: `HORIZON IMAGING · ACCOUNT LEDGER · Erin Valdez · Printed 10/22/2026
05/11/2026  72141 MRI cervical spine w/o contrast   $3,120.00
05/14/2026  72141 MRI cervical spine w/o contrast   $3,120.00   (re-posted)
06/16/2026  Payment, Hartwell PIP              -$1,794.00
BALANCE DUE                                        $4,446.00` }] },
    { id: "DW21", arrived: "GPO ledger.pdf", in: "incoming", dates: ["2026-10-26"], source: "Granite Peak Orthopedic Associates", doc: "Ledger", belongs: "05", is: "Granite Peak Orthopedic ledger",
      pages: [{ p: "1 of 1", t: `GRANITE PEAK ORTHOPEDIC ASSOCIATES · LEDGER · Erin Valdez · Printed 10/26/2026
06/01/2026  99204 New patient consult     $845.00
            Sunpath adjustment        -$325.00
            Sunpath payment           -$487.50
            Patient copay                 -$32.50
10/02/2026  99214 Follow-up               $422.50
            Sunpath adjustment        -$162.50
            Sunpath payment           -$260.00
BALANCE                                    $0.00` }] },
    { id: "DW22", arrived: "Meadowlark stmt 08-28.pdf", in: "incoming", dates: ["2026-10-09"], source: "Meadowlark Pain Management", doc: "Balance Statement", belongs: "05", is: "Meadowlark balance-due statement, 10/09/2026 (not itemized)",
      pages: [{ p: "1 of 1", t: `MEADOWLARK PAIN MANAGEMENT · STATEMENT 10/09/2026
Patient: Erin Valdez     Account 62-7048     LOP on file
PREVIOUS BALANCE   $5,622.50
NEW CHARGES            $0.00
AMOUNT DUE         $5,622.50
Please remit. Questions: (555) 309-8814` }] },
    { id: "DW24", arrived: "Ashford FP stmt.pdf", in: "incoming", dates: ["2026-06-13"], source: "Ashford Family Practice", doc: "Statement", belongs: "05", is: "Ashford Family Practice statement, 06/13/2026 wellness exam (unrelated)",
      pages: [{ p: "1 of 1", t: `ASHFORD FAMILY PRACTICE · STATEMENT · Erin Valdez
DOS 06/13/2026  99396 Preventive visit (annual wellness exam), age 18–39   $357.50
Reason for visit: annual physical. Labs ordered. Discussed sleep and diet.
Paid by Sunpath Health (preventive, 100%)                           -$357.50
BALANCE                                                                    $0.00` }] },
    // ---------- wages and damages ----------
    { id: "DW25", arrived: "LUSD wage verif.pdf", in: "incoming", dates: ["2026-11-03"], source: "Brookfield USD", doc: "Wage and Time-Loss Verification", belongs: "06", is: "Brookfield USD wage and time-loss verification",
      pages: [{ p: "1 of 1", t: `BROOKFIELD UNIFIED SCHOOL DISTRICT · HUMAN RESOURCES · 11/03/2026
Employee: Erin Valdez · Position: Instructional Aide · Hire date 08/2019
Rate: $36.40/hour · Schedule: 8 hours/day, Monday–Friday ($291.20/day)
Absent, unpaid: 04/27/2026 through 05/14/2026 (14 workdays). Returned to work 05/15/2026 on light duty.
Wages lost: 14 days × $291.20 = $4,076.80
Certified by: J. Ramos, HR Specialist` }] },
    { id: "DW26", arrived: "Impact statement signed.pdf", in: "incoming", dates: ["2026-11-11"], source: "Erin Valdez", doc: "Client Impact Statement", belongs: "06", is: "Client impact statement, signed 11/11/2026",
      pages: [{ p: "1 of 1", t: `IMPACT STATEMENT · Erin Valdez · 11/11/2026
For about six weeks after the crash I couldn't lift my 3-year-old son. My husband had to get him in and out of his car seat and the bath. I couldn't turn my head to check my blind spot, so I didn't drive.
I used to run a 5K every Saturday morning with my running group. I haven't run since April.
I still wake up at night with neck pain when I roll over, a few nights a week.
I missed almost three weeks of work at the school and I was scared about the bills.
I swear this is true. — Erin Valdez (signed)` }] },
    // ---------- arrives later in the week ----------
    { id: "DW23", arrived: "Meadowlark itemized 10-07.pdf", in: "wednesday", dates: ["2026-11-18"], source: "Meadowlark Pain Management", doc: "Itemized Bill", belongs: "05", is: "Meadowlark itemized bill with CPT codes, 11/18/2026",
      pages: [{ p: "1 of 1", t: `MEADOWLARK PAIN MANAGEMENT · ITEMIZED STATEMENT · 11/18/2026 · Account 62-7048
08/07/2026  99204  New patient evaluation                                   $552.50
08/21/2026  62321  Interlaminar epidural steroid injection, cervical, w/ imaging   $5,070.00
TOTAL CHARGES   $5,622.50     PAYMENTS $0.00     BALANCE $5,622.50 (LOP on file)` }] },
    { id: "DW29", arrived: "Copperline response 11-04-2026.pdf", in: "later", dates: ["2026-12-16"], source: "Copperline Mutual", doc: "Response and Offer", belongs: "08", is: "Copperline response and $24,050.00 offer, 12/16/2026",
      pages: [{ p: "1 of 2", t: `COPPERLINE MUTUAL INSURANCE CO.                     12/16/2026
Re: Erin Valdez · Insured Travis Penn · Claim CL-26-0610374

We have reviewed your 11/19/2026 demand for $110,500.00. Our evaluation:
1. GAP IN TREATMENT. Your client stopped treating on 06/25 and did not return until 08/07, 43 days later. This suggests her injury had resolved.
2. PRIOR INJURY. Records show back treatment at Willow Creek Spine in January 2025. The claimed injuries are pre-existing.
3. EXCESSIVE CHIROPRACTIC. Twenty-four chiropractic visits is excessive for a soft-tissue strain.
4. PAID, NOT BILLED. We value medical specials at the amounts actually paid, not the amounts billed.
5. SPECULATIVE FUTURE CARE. Future injections are speculative and will not be considered.` }, { p: "2 of 2", t: `Based on the above, we offer $24,050.00 in full settlement of all claims. This offer is open for 30 days.
Victor Lam, Senior Claims Adjuster` }] },
    { id: "DW30", arrived: "Copperline records request 11-04-2026.pdf", in: "later", dates: ["2026-12-16"], source: "Copperline Mutual", doc: "Prior Records Request", belongs: "08", is: "Copperline request for 5 years of prior records, 12/16/2026",
      pages: [{ p: "1 of 1", t: `COPPERLINE MUTUAL INSURANCE CO.                     12/16/2026
Claim CL-26-0610374
To complete our evaluation, please provide all medical records for your client from any provider for the five years before the date of loss, and a signed authorization allowing us to request them directly.
Victor Lam` }] },
  ];

  const pad4 = (n) => String(n).padStart(4, "0");
  DOCS.forEach((d) => { if (d.bates) d.batesText = `VALDEZ ${pad4(d.bates[0])}-${pad4(d.bates[1])}`; });

  // ---------- the itemization: candidate lines from the bills (the trainee includes or excludes each, and enters amounts) ----------
  const ITEM_LINES = [
    { k: "rmc", prov: "Brookfield Community Hospital", svc: "ED facility, CT cervical", dos: "04/25/2026", src: "BCH UB04", inc: true, billed: 6305, adj: 2990, bh: 2600, pip: 0, client: 715, bal: 0 },
    { k: "rep", prov: "Brookfield Emergency Physicians", svc: "ED physician 99284", dos: "04/25/2026", src: "BEP 1500", inc: true, billed: 1456, adj: 0, bh: 0, pip: 1456, client: 0, bal: 0 },
    { k: "rx", prov: "Neighborhood Pharmacy", svc: "Prescriptions", dos: "04/25/2026", src: "Neighborhood Pharmacy receipt", inc: true, billed: 112.32, adj: 0, bh: 0, pip: 0, client: 112.32, bal: 0 },
    { k: "hs25", prov: "Willow Creek Spine & Chiropractic", svc: "2025 low back visits (3)", dos: "01/08–01/29/2025", src: "WCS ledger p.1", inc: false, why: "before", billed: 370.5 },
    { k: "hs", prov: "Willow Creek Spine & Chiropractic", svc: "24 visits × $312 (LOP)", dos: "04/28–06/25/2026", src: "WCS ledger p.1–2", inc: true, billed: 7488, adj: 0, bh: 0, pip: 0, client: 0, bal: 7488 },
    { k: "mri", prov: "Horizon Imaging", svc: "MRI cervical 72141", dos: "05/11/2026", src: "Horizon ledger", inc: true, billed: 3120, adj: 0, bh: 0, pip: 1794, client: 0, bal: 1326 },
    { k: "mri2", prov: "Horizon Imaging", svc: "MRI cervical 72141 (re-posted 05/14)", dos: "05/14/2026", src: "Horizon ledger", inc: false, why: "duplicate", billed: 3120 },
    { k: "soa1", prov: "Granite Peak Orthopedic Associates", svc: "Consult 99204", dos: "06/01/2026", src: "GPO ledger", inc: true, billed: 845, adj: 325, bh: 487.5, pip: 0, client: 32.5, bal: 0 },
    { k: "ng", prov: "Ashford Family Practice", svc: "Wellness exam 99396", dos: "06/13/2026", src: "Ashford statement", inc: false, why: "unrelated", billed: 357.5 },
    { k: "bay1", prov: "Meadowlark Pain Management", svc: "New patient eval 99204", dos: "08/07/2026", src: "Meadowlark itemized 11/18", inc: true, billed: 552.5, adj: 0, bh: 0, pip: 0, client: 0, bal: 552.5, wed: true },
    { k: "bay2", prov: "Meadowlark Pain Management", svc: "Cervical ESI 62321", dos: "08/21/2026", src: "Meadowlark itemized 11/18", inc: true, billed: 5070, adj: 0, bh: 0, pip: 0, client: 0, bal: 5070, wed: true },
    { k: "soa2", prov: "Granite Peak Orthopedic Associates", svc: "Follow-up 99214 (MMI)", dos: "10/02/2026", src: "GPO ledger", inc: true, billed: 422.5, adj: 162.5, bh: 260, pip: 0, client: 0, bal: 0 },
  ];
  const ITEM_TOTALS = { billed: 25371.32, adj: 3477.5, bh: 3347.5, pip: 3250, client: 859.82, bal: 14436.5, all: 29219.32 };
  const LIENS = [
    ["hs", "Willow Creek Spine LOP", 7488], ["bay", "Meadowlark LOP", 5622.5], ["cv", "Horizon balance after PIP", 1326], ["bh", "Sunpath reimbursement claim (to date)", 3347.5], ["pip", "Hartwell PIP reimbursement", 0],
  ];

  // ---------- chronology: the encounters the injury chronology must hold ----------
  const CHRONO = [
    { k: "prior", date: "01/08/2025", alt: ["01/2025", "01/29/2025", "01/15/2025"], what: "Willow Creek Spine 2025 prior visits (low back strain, resolved)", bates: [10, 11], flag: "prior" },
    { k: "ed", date: "04/25/2026", what: "Brookfield Community Hospital ED", bates: [1, 9] },
    { k: "hsi", date: "04/28/2026", what: "Willow Creek Spine initial exam (plan 3x/week × 8 weeks)", bates: [12, 15] },
    { k: "mri", date: "05/11/2026", what: "Horizon MRI: 3 mm central disc protrusion at C5-6", bates: [39, 41], flag: "objective" },
    { k: "reeval", date: "05/12/2026", what: "Willow Creek Spine re-evaluation, RTW 05/15", bates: [26, 26] },
    { k: "soa", date: "06/01/2026", what: "Granite Peak consult: Dx C5-6 protrusion, right C6 radiculopathy; causation", bates: [52, 55], flag: "causation" },
    { k: "dc", date: "06/25/2026", what: "Willow Creek Spine discharge (24 visits; childcare)", bates: [38, 38], flag: "gap" },
    { k: "bay", date: "08/07/2026", what: "Meadowlark evaluation (continuing, worsening symptoms)", bates: [60, 63], flag: "gap" },
    { k: "esi", date: "08/21/2026", what: "Cervical ESI C5-6, pain 6/10 → 2/10", bates: [64, 66], flag: "procedure" },
    { k: "mmi", date: "10/02/2026", what: "Granite Peak follow-up: MMI, future care 2 ESIs × $5,070", bates: [56, 58], flag: "mmi" },
  ];
  const FLAGS = [["", "—"], ["prior", "Prior injury"], ["gap", "Gap in treatment"], ["objective", "Objective finding"], ["causation", "Causation opinion"], ["procedure", "Procedure"], ["mmi", "MMI / future care"], ["rtw", "Work status"]];

  const EXHIBITS = [
    ["A", "Police report (BPD-26-061905)"],
    ["B", "Scene and vehicle photos"],
    ["C", "Medical summary and chronology"],
    ["D", "Itemized medical specials"],
    ["E", "Medical records VALDEZ 0001–0066, then bills, by provider in date order"],
    ["F", "Brookfield USD wage verification"],
    ["G", "Client impact statement"],
  ];

  g.MDCASE = { FOLDERS, PEOPLE, DOCS, ITEM_LINES, ITEM_TOTALS, LIENS, CHRONO, FLAGS, EXHIBITS,
    client: "Erin Valdez", insured: "Travis Penn", claim: "CL-26-0610374", doi: "04/25/2026", demand: "$110,500.00" };
})(globalThis);
