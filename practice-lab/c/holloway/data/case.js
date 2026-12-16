/* ============================================================
   🗂 Holloway v. Kessler: the Med Sum & Demand practice case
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
    barrow: { name: "Neil Barrow", role: "Adjuster, Silverlake General Insurance Co.", ic: "🏢", ext: "(555) 410-2256" },
    grace: { name: "Grace Holloway", role: "Client", ic: "🙋", ext: "(555) 207-9915" },
    harmony: { name: "Beth, Billing", role: "Harmony Pain Management", ic: "🏥", ext: "(555) 309-1172" },
    bridgeway: { name: "Recovery Unit", role: "Bridgeway Health", ic: "🩺", ext: "recovery@bridgeway.example" },
    records: { name: "Records Desk", role: "Fax line", ic: "📠", ext: "Fax 1" },
    lead: { name: "Team Lead", role: "Demand Team", ic: "🧭", ext: "x200" },
  };

  // ---------- documents: what each file says, page by page (p = Bates page or page label, t = text) ----------
  const DOCS = [
    { id: "DW01", arrived: "Handoff memo - Holloway (M. Webb).pdf", in: "incoming", dates: ["2026-09-28"], source: "Marcus Webb", doc: "Handoff Memo", belongs: "01", is: "Case handoff memo from Marcus Webb, 09/28/2026",
      pages: [{ p: "1 of 1", t: `INTERNAL MEMO, CASE HANDOFF
To: Demand Specialist      From: Marcus Webb, Case Manager      Date: 09/28/2026
Re: Grace Holloway v. Martin Kessler · Silverlake claim SG-26-0472290

Treatment phase is closed. Dr. Shah (Valley Orthopedic) placed Grace at MMI on 08/14/2026. She signed her impact statement 09/23. Everything I have is in 01 Incoming, unsorted, as it came off the fax and the portal.

Providers: Ridgefield Medical Center ED, Ridgefield Emergency Physicians, Foothill Spine & Chiropractic (LOP), Westlake Imaging (MRI), Valley Orthopedic Associates, Harmony Pain Management (LOP, ESI 07/03).
Payers: Redwood Valley PIP ($2,000, exhausted), Bridgeway Health (sent a reimbursement notice).
Liability: Silverlake accepted 03/26. Limits letter came 07/08.

Attorney Bennett wants the demand out this week. She'll tell you the number.
I'm on the treatment-phase desk all week. Ping me with anything about how treatment went. Legal questions and corrections go to Attorney Bennett.
— MW` }] },
    { id: "DW02", arrived: "Intake_Holloway_Grace.pdf", in: "incoming", dates: ["2026-03-11"], source: "Client Intake", doc: "Intake Summary", belongs: "01", is: "Client intake summary, 03/11/2026",
      pages: [{ p: "1 of 2", t: `CLIENT INTAKE SUMMARY          Taken: 03/11/2026 by M. Webb (phone)

Client: Grace Holloway     DOB: 06/11/1991     Phone: (555) 207-9915
Address: 48 Aspen Hollow, Ridgefield
Employer: Ridgefield Unified School District, instructional aide, $22.40/hr, 8 hrs/day

Date of incident: 03/08/2026
Type: Motor vehicle, rear-end. Client was stopped at a red light at Walnut St & 4th Ave.
Other driver: Martin Kessler (Silverlake General)
Police: Ridgefield PD responded. Report number to follow.

Injuries reported: neck pain, pain into right arm, headaches
Treatment so far: Ridgefield Medical Center ER same day; starting chiropractic at Foothill Spine 03/10
Health insurance: Bridgeway Health    PIP: Redwood Valley Insurance ($2,000)` },
        { p: "2 of 2", t: `Prior injuries / prior claims: "None really, maybe a strain a while back."
Prior accidents: none
Household: married, one son (age 3)
Missed work: yes, out since the accident

Notes: Client very anxious about bills. Explained LOP for chiro. Retainer and HIPAA signed today.` }] },
    { id: "DW03", arrived: "Retainer+HIPAA signed.pdf", in: "incoming", dates: ["2026-03-11"], source: "Client", doc: "Retainer and HIPAA Authorization", belongs: "01", is: "Retainer and HIPAA authorization, signed 03/11/2026",
      pages: [{ p: "1 of 3", t: `CONTINGENCY FEE AGREEMENT
Client: Grace Holloway     Matter: Motor vehicle collision
The client retains the firm to pursue all claims arising from the collision… [standard terms]
Signed: Grace Holloway, 03/11/2026      Accepted: Attorney Bennett` }, { p: "2–3 of 3", t: `AUTHORIZATION FOR RELEASE OF PROTECTED HEALTH INFORMATION (HIPAA)
Patient: Grace Holloway   DOB 06/11/1991
Release to: the firm, for purposes of the client's injury claim only.
Expires: two years from signing.
Signed: Grace Holloway, 03/11/2026` }] },
    { id: "DW04", arrived: "RPD report 26-031477.pdf", in: "incoming", dates: ["2026-03-07"], source: "Ridgefield Police Department", doc: "Police Report", belongs: "02", is: "Police report RPD-26-038821, 03/07/2026",
      pages: [{ p: "1 of 4", t: `RIDGEFIELD POLICE DEPARTMENT · TRAFFIC COLLISION REPORT          Report No. RPD-26-038821
Date: 03/07/2026 (Saturday)   Time: 17:42   Location: Walnut St & 4th Ave

UNIT 1: Grace Holloway, 2016 Honda Civic. Stopped for a red signal, northbound Walnut St.
UNIT 2: Martin Kessler, 2020 Jeep Grand Cherokee. Insurer: Silverlake General Insurance Co.

Narrative: Unit 2 failed to stop and struck the rear of Unit 1, which was stopped for the red signal. Moderate rear damage to Unit 1.
Statement, Driver 2: "I looked down at my phone for a second and she was just stopped there."
Statement, Driver 1: "I was stopped at the light and got hit hard from behind."
Injuries: Driver 1 complained of neck pain. Declined ambulance; transported by spouse to Ridgefield Medical Center.
Citation: Driver 2 cited, Following Too Closely.` }, { p: "2–4 of 4", t: `Diagram: Unit 1 stopped at the limit line; Unit 2 impact to rear center.
Witness: none listed. Officer: Ofc. R. Lindqvist #4471.` }] },
    { id: "DW05", arrived: "Photos log.pdf", in: "incoming", dates: ["2026-03-07"], source: "Client", doc: "Photo Log", belongs: "02", is: "Photo log, scene and vehicles",
      pages: [{ p: "1 of 1", t: `PHOTO LOG · Holloway collision 03/07/2026 (taken by client and spouse)
P-1  Rear bumper of Honda Civic, crushed and pushed in
P-2  Liftgate misaligned, tail-light cracked
P-3  Front of F-150 at the scene
P-4  Intersection of Walnut St & 4th Ave, signal visible
P-5  Client's car seat in the back row (son not in car)
P-6  Repair estimate first page: $5,929.74` }] },
    { id: "DW06", arrived: "Silverlake ltr 04-02-2026.pdf", in: "incoming", dates: ["2026-03-26"], source: "Silverlake General", doc: "Liability Acceptance", belongs: "03", is: "Silverlake liability acceptance, 03/26/2026",
      pages: [{ p: "1 of 1", t: `SILVERLAKE GENERAL INSURANCE CO.                     03/26/2026
Re: Your client Grace Holloway · Our insured Martin Kessler · Claim SG-26-0472290 · Date of loss 03/07/2026

We have completed our liability investigation and accept liability for this loss on behalf of our insured. Please send your demand with supporting records and bills when your client has completed treatment.
Neil Barrow, Senior Claims Adjuster · (555) 410-2256` }] },
    { id: "DW07", arrived: "Silverlake limits ltr.pdf", in: "incoming", dates: ["2026-07-08"], source: "Silverlake General", doc: "Policy Limits Letter", belongs: "03", is: "Silverlake policy limits letter, 07/08/2026",
      pages: [{ p: "1 of 1", t: `SILVERLAKE GENERAL INSURANCE CO.                     07/08/2026
Claim SG-26-0472290 · Insured Martin Kessler
In response to your request, the bodily injury liability limits of our insured's policy are $80,000 per person / $240,000 per occurrence. No umbrella policy is on file.
Neil Barrow, Senior Claims Adjuster` }] },
    { id: "DW08", arrived: "RedwoodValley PIP log.pdf", in: "incoming", dates: ["2026-09-08"], source: "Redwood Valley Insurance", doc: "PIP Payment Log", belongs: "03", is: "Redwood Valley PIP payment log",
      pages: [{ p: "1 of 1", t: `REDWOOD VALLEY INSURANCE · PIP PAYMENT LOG          Printed 09/08/2026
Insured: Grace Holloway   Claim PIP-3398-26   PIP limit: $2,000.00

04/13/2026  Ridgefield Emergency Physicians   DOS 03/07/2026   $896.00
04/28/2026  Westlake Imaging                DOS 03/23/2026   $1,104.00
                                             Total paid:      $2,000.00
PIP benefits exhausted 04/28/2026. Under the policy, PIP has no right of reimbursement from the bodily injury recovery.` }] },
    { id: "DW09", arrived: "Bridgeway notice.pdf", in: "incoming", dates: ["2026-08-05"], source: "Bridgeway Health", doc: "Reimbursement Claim Notice", belongs: "03", is: "Bridgeway Health reimbursement claim notice",
      pages: [{ p: "1 of 1", t: `BRIDGEWAY HEALTH · RECOVERY UNIT                  08/05/2026
Member: Grace Holloway · Incident date 03/07/2026 · Recovery file BH-R-55102

We have paid accident-related claims and assert our right of reimbursement from any recovery:
  Ridgefield Medical Center      DOS 03/07/2026   $1,600.00
  Valley Orthopedic Associates  DOS 04/13/2026     $300.00
  Valley Orthopedic Associates  DOS 08/14/2026     $160.00
  Total paid to date:                            $2,060.00
This amount may increase. Request a final lien amount before disbursing any settlement.` }] },
    // ---------- medical records (Bates HOLLOWAY 0001–0066) ----------
    { id: "DW10", arrived: "FAX_2026-08-26_0931.pdf", in: "incoming", dates: ["2026-03-07"], source: "Ridgefield Medical Center", doc: "ED Record", belongs: "04", bates: [1, 9], is: "Ridgefield Medical Center ED record, 03/07/2026",
      pages: [
        { p: 1, t: `RIDGEFIELD MEDICAL CENTER · EMERGENCY DEPARTMENT
Patient: Grace Holloway   DOB 06/11/1991   Arrival: 03/07/2026 18:31 by private vehicle
Chief complaint: neck pain after MVC
HPI: 34 y/o F, restrained driver, stopped at a red light, rear-ended at moderate speed approx. 1 hour PTA. Neck pain 7/10, worse with turning, tingling into right forearm. No LOC.` },
        { p: "2–4", t: `Exam: paraspinal cervical tenderness bilaterally, ROM limited by pain. Strength 5/5. Sensation intact. Reflexes symmetric.
Imaging: CT cervical spine without contrast: no acute fracture or malalignment.` },
        { p: "5–7", t: `Diagnosis: acute cervical strain (S16.1XXA); motor vehicle collision.
Rx: cyclobenzaprine 5 mg; ibuprofen 600 mg. Soft collar not given.
Disposition: discharged home 21:05. Follow up with primary care or chiropractor in 2–3 days. Return for weakness or numbness.` },
        { p: "8–9", t: `Discharge instructions and signature pages. ED physician: Ridgefield Emergency Physicians group (billed separately).` }] },
    { id: "DW11", arrived: "HarborSpine_old records.pdf", in: "incoming", dates: ["2025-01-08", "2025-01-29"], source: "Foothill Spine & Chiropractic", doc: "2025 Prior Records", belongs: "04", bates: [10, 11], is: "Foothill Spine & Chiropractic 2025 prior records (low back strain, 01/08–01/29/2025)",
      pages: [
        { p: 10, t: `FOOTHILL SPINE & CHIROPRACTIC · INITIAL EXAM 01/08/2025
Patient: Grace Holloway. Complaint: low back pain after lifting a box at home, 3 days.
Dx: lumbar strain (S39.012A). Cervical spine: no complaints, full ROM.
Plan: 3 visits, home exercises.` },
        { p: 11, t: `Visits 01/15/2025 and 01/29/2025: low back pain 1/10 → 0/10. "Feels back to normal."
01/29/2025: RESOLVED. Discharged from care.` }] },
    { id: "DW12", arrived: "scan0042.pdf", in: "incoming", dates: ["2026-03-10", "2026-05-07"], source: "Foothill Spine & Chiropractic", doc: "2026 Records", belongs: "04", bates: [12, 38], is: "Foothill Spine & Chiropractic 2026 records, 03/10–05/07/2026",
      pages: [
        { p: "12–15", t: `FOOTHILL SPINE & CHIROPRACTIC · INITIAL EXAM 03/10/2026 · Dr. Carla Mendes, DC
History: rear-ended 03/07/2026 while stopped. Neck pain 7/10 with pain and tingling into the right arm; headaches. Seen at Ridgefield Medical ED.
Prior: lumbar strain 01/2025, resolved. No prior neck complaints.
Exam: cervical ROM reduced 40%; right Spurling's provokes arm pain; muscle spasm C3–T1.
Dx: cervical sprain/strain; rule out disc injury.
Plan: chiropractic care 3x/week for 8 weeks; order MRI cervical spine; off work, re-evaluate 03/24.` },
        { p: "16–25", t: `DAILY TREATMENT NOTES 03/11, 03/13, 03/16, 03/18, 03/20/2026 (two pages each)
Adjustments, electric stim, traction. Neck pain 7/10 → 6/10. Right arm tingling persists.` },
        { p: 26, t: `RE-EVALUATION 03/24/2026 · Dr. Mendes
MRI reviewed (Westlake 03/23). Neck pain 5/10, ROM improved to 70%.
Work: released to return to work 03/27/2026, no lifting over 20 lbs for 4 weeks.
Continue care 3x/week. Refer to orthopedics for radicular symptoms.` },
        { p: "27–37", t: `DAILY TREATMENT NOTES 03/27 through 05/04/2026 (16 visits)
Pain trending 5/10 → 3/10. Arm tingling intermittent. Home exercise program added 04/15.` },
        { p: 38, t: `DISCHARGE 05/07/2026 · Dr. Mendes
Total visits 03/10–05/07/2026: 24. Neck pain 3/10, improved. ROM 85%.
Patient reports she cannot keep coming 3x/week: her childcare arrangement ended and she has no one to watch her son during appointments.
Discharged to home exercise program; return or see orthopedics if symptoms worsen.` }] },
    { id: "DW13", arrived: "Westlake MRI report.pdf", in: "incoming", dates: ["2026-03-23"], source: "Westlake Imaging", doc: "MRI Cervical Spine", belongs: "04", bates: [39, 41], is: "Westlake Imaging MRI cervical spine report, 03/23/2026",
      pages: [
        { p: "39–40", t: `WESTLAKE IMAGING · MRI CERVICAL SPINE WITHOUT CONTRAST · 03/23/2026
Ordered by: Dr. Carla Mendes, DC   Indication: neck pain with right arm paresthesia after MVC 03/07/2026
Technique: multiplanar multisequence images.
Findings: alignment normal. C2-3 through C4-5 unremarkable. C6-7, C7-T1 unremarkable.` },
        { p: 41, t: `C5-6: 3 mm central disc protrusion contacting the ventral thecal sac, with mild right foraminal narrowing. No cord signal abnormality.
IMPRESSION:
1. 3 mm central disc protrusion at C5-6 with mild right foraminal narrowing.
2. No fracture.
Radiologist: H. Amari, MD` }] },
    { id: "DW13-DUP", arrived: "FAX_2026-09-02_1415.pdf", in: "incoming", dates: ["2026-03-23"], source: "Westlake Imaging", doc: "MRI Report (duplicate fax)", belongs: "09", is: "Duplicate fax of the Westlake MRI report (same 3 pages): keep one copy, don't Bates it twice",
      pages: [{ p: "1–3", t: `[Fax header 08/26/2026 14:15 · Westlake Imaging · 3 pages]
WESTLAKE IMAGING · MRI CERVICAL SPINE WITHOUT CONTRAST · 03/23/2026
… same report, same three pages as "Westlake MRI report.pdf" …
IMPRESSION: 1. 3 mm central disc protrusion at C5-6 with mild right foraminal narrowing. 2. No fracture.` }] },
    { id: "DW14", arrived: "VOA records Holloway.pdf", in: "incoming", dates: ["2026-04-13", "2026-08-14"], source: "Valley Orthopedic Associates", doc: "Records", belongs: "04", bates: [42, 59], is: "Valley Orthopedic Associates records, 04/13 and 08/14/2026",
      pages: [
        { p: "42–51", t: `VALLEY ORTHOPEDIC ASSOCIATES · New-patient packet 04/13/2026
Intake questionnaire, pain diagram (neck and right arm), medication list, insurance cards.
Past history (0045): "low back strain Jan 2025, resolved, no treatment since." No prior neck injury.` },
        { p: 52, t: `CONSULTATION 04/13/2026 · Arjun Shah, MD (orthopedic spine)
Referred by Dr. Mendes for right arm symptoms. Rear-end MVC 03/07/2026. Neck pain 5/10, numbness right thumb and index finger.` },
        { p: 53, t: `Exam: positive Spurling's test on the right. Right biceps and brachioradialis reflexes 1+ (left 2+). Decreased sensation to light touch, right thumb (C6 dermatome). Grip 4+/5 right.` },
        { p: 54, t: `MRI 03/23/2026 reviewed: 3 mm central disc protrusion at C5-6 with right foraminal narrowing, consistent with exam.` },
        { p: 55, t: `ASSESSMENT: C5-6 disc protrusion with right C6 radiculopathy.
CAUSATION: Within a reasonable degree of medical probability, Ms. Holloway's C5-6 disc protrusion with right C6 radiculopathy was caused by the 03/07/2026 motor vehicle collision. Her January 2025 lumbar strain involved a different region of the spine and had resolved.
Plan: finish chiropractic course; refer to pain management for an epidural steroid injection if radicular symptoms persist. Recheck after treatment.` },
        { p: 56, t: `FOLLOW-UP 08/14/2026 · Dr. Shah
Interval: ESI at Harmony 07/03 helped. Neck pain 2/10, arm numbness occasional. Sleep still interrupted by neck pain some nights.` },
        { p: 57, t: `MMI: Patient has reached maximum medical improvement as of today.
FUTURE CARE: Within a reasonable degree of medical probability she will need up to 2 additional cervical epidural steroid injections over the next 2 years for flare-ups, at approximately $3,120.00 each (total $6,240.00).` },
        { p: 58, t: `Work: full duty, no restrictions. Return PRN. — A. Shah, MD` },
        { p: 59, t: `REFERRAL 04/13/2026 · To: Harmony Pain Management
Please evaluate for cervical ESI, C5-6, right radicular symptoms, if not resolved after chiropractic course. — A. Shah, MD` }] },
    { id: "DW15", arrived: "Harmony_PM_records.pdf", in: "incoming", dates: ["2026-06-19", "2026-07-03"], source: "Harmony Pain Management", doc: "Records", belongs: "04", bates: [60, 66], is: "Harmony Pain Management records, 06/19 and 07/03/2026",
      pages: [
        { p: 60, t: `HARMONY PAIN MANAGEMENT · NEW PATIENT 06/19/2026 · R. Osei, MD
Referred by Dr. Shah (04/13). Patient stopped chiropractic 05/07 (childcare). Since then neck pain has continued and is getting worse, now 6/10, with right arm numbness returning, especially at night.` },
        { p: "61–63", t: `Exam: positive right Spurling's; decreased sensation right C6.
Plan: interlaminar cervical epidural steroid injection C5-6 under fluoroscopy. Consent reviewed. LOP on file.` },
        { p: 64, t: `PROCEDURE NOTE 07/03/2026 · Cervical interlaminar epidural steroid injection, C5-6 (CPT 62321), fluoroscopic guidance.
Pre-procedure pain: 6/10.` },
        { p: "65–66", t: `Tolerated well, no complications. Post-procedure pain: 2/10.
Follow-up with Dr. Shah. May repeat for flare-ups.` }] },
    // ---------- bills ----------
    { id: "DW16", arrived: "RFMC UB04.pdf", in: "incoming", dates: ["2026-03-07"], source: "Ridgefield Medical Center", doc: "Itemized Statement (UB-04)", belongs: "05", is: "Ridgefield Medical Center itemized statement (UB-04), 03/07/2026",
      pages: [{ p: "1 of 1", t: `RIDGEFIELD MEDICAL CENTER · UB-04 ITEMIZED STATEMENT · Patient Grace Holloway · DOS 03/07/2026
0450 Emergency room level 4            $1,848.00
0350 CT cervical spine w/o contrast    $1,712.00
0250 Pharmacy                            $128.00
0300 Laboratory                          $192.00
TOTAL CHARGES                          $3,880.00
Bridgeway Health contractual adjustment  -$1,840.00
Bridgeway Health payment                 -$1,600.00
Patient payment (deductible) 04/21/2026     -$440.00
BALANCE                                     $0.00` }] },
    { id: "DW17", arrived: "RFEP 1500.pdf", in: "incoming", dates: ["2026-03-07"], source: "Ridgefield Emergency Physicians", doc: "Statement (CMS-1500)", belongs: "05", is: "Ridgefield Emergency Physicians statement (CMS-1500)",
      pages: [{ p: "1 of 1", t: `RIDGEFIELD EMERGENCY PHYSICIANS · CMS-1500 · Patient Grace Holloway
DOS 03/07/2026  99284 ED visit, high complexity     $896.00
Paid by Redwood Valley Insurance (PIP) 04/13/2026   -$896.00
BALANCE                                             $0.00` }] },
    { id: "DW18", arrived: "receipt - plaza pharmacy.pdf", in: "incoming", dates: ["2026-03-07"], source: "Plaza Pharmacy", doc: "Receipt", belongs: "05", is: "Plaza Pharmacy receipt, 03/07/2026",
      pages: [{ p: "1 of 1", t: `PLAZA PHARMACY · 03/07/2026 22:14
cyclobenzaprine 5 mg #30     $33.52
ibuprofen 600 mg #60         $35.60
TOTAL PAID (card ****2231)   $69.12` }] },
    { id: "DW19", arrived: "FSC ledger LOP.pdf", in: "incoming", dates: ["2026-09-03"], source: "Foothill Spine & Chiropractic", doc: "Ledger", belongs: "05", is: "Foothill Spine ledger (LOP; includes the 2025 charges)",
      pages: [{ p: "1 of 2", t: `FOOTHILL SPINE & CHIROPRACTIC · PATIENT LEDGER · Grace Holloway · Printed 09/03/2026
01/08/2025  Exam, new patient                 $100.00   (self-pay, unpaid)
01/15/2025  Treatment                          $64.00
01/29/2025  Treatment                          $64.00
            2025 subtotal                     $228.00
03/10/2026–05/07/2026  24 visits × $192.00   $4,608.00   LOP on file 03/10/2026
Payments: none
ACCOUNT BALANCE                             $4,836.00` }, { p: "2 of 2", t: `Visit detail 2026: 03/10, 03/11, 03/13, 03/16, 03/18, 03/20, 03/24, 03/27, 03/30, 04/01, 04/03, 04/06, 04/08, 04/10, 04/15, 04/17, 04/20, 04/22, 04/24, 04/27, 04/29, 05/01, 05/04, 05/07 · $192.00 each (CPT 98941, 97014, 97012)` }] },
    { id: "DW20", arrived: "Westlake acct ledger.pdf", in: "incoming", dates: ["2026-09-03"], source: "Westlake Imaging", doc: "Ledger", belongs: "05", is: "Westlake Imaging ledger (lists the MRI twice)",
      pages: [{ p: "1 of 1", t: `WESTLAKE IMAGING · ACCOUNT LEDGER · Grace Holloway · Printed 09/03/2026
03/23/2026  72141 MRI cervical spine w/o contrast   $1,920.00
03/26/2026  72141 MRI cervical spine w/o contrast   $1,920.00   (re-posted)
04/28/2026  Payment, Redwood Valley PIP              -$1,104.00
BALANCE DUE                                        $2,736.00` }] },
    { id: "DW21", arrived: "VOA ledger.pdf", in: "incoming", dates: ["2026-09-07"], source: "Valley Orthopedic Associates", doc: "Ledger", belongs: "05", is: "Valley Orthopedic ledger",
      pages: [{ p: "1 of 1", t: `VALLEY ORTHOPEDIC ASSOCIATES · LEDGER · Grace Holloway · Printed 09/07/2026
04/13/2026  99204 New patient consult     $520.00
            Bridgeway adjustment        -$200.00
            Bridgeway payment           -$300.00
            Patient copay                 -$20.00
08/14/2026  99214 Follow-up               $260.00
            Bridgeway adjustment        -$100.00
            Bridgeway payment           -$160.00
BALANCE                                    $0.00` }] },
    { id: "DW22", arrived: "Harmony stmt 08-28.pdf", in: "incoming", dates: ["2026-08-21"], source: "Harmony Pain Management", doc: "Balance Statement", belongs: "05", is: "Harmony balance-due statement, 08/21/2026 (not itemized)",
      pages: [{ p: "1 of 1", t: `HARMONY PAIN MANAGEMENT · STATEMENT 08/21/2026
Patient: Grace Holloway     Account 19-6620     LOP on file
PREVIOUS BALANCE   $3,460.00
NEW CHARGES            $0.00
AMOUNT DUE         $3,460.00
Please remit. Questions: (555) 309-1172` }] },
    { id: "DW24", arrived: "Parkside FP stmt.pdf", in: "incoming", dates: ["2026-04-25"], source: "Parkside Family Practice", doc: "Statement", belongs: "05", is: "Parkside Family Practice statement, 04/25/2026 wellness exam (unrelated)",
      pages: [{ p: "1 of 1", t: `PARKSIDE FAMILY PRACTICE · STATEMENT · Grace Holloway
DOS 04/25/2026  99396 Preventive visit (annual wellness exam), age 18–39   $220.00
Reason for visit: annual physical. Labs ordered. Discussed sleep and diet.
Paid by Bridgeway Health (preventive, 100%)                           -$220.00
BALANCE                                                                    $0.00` }] },
    // ---------- wages and damages ----------
    { id: "DW25", arrived: "LUSD wage verif.pdf", in: "incoming", dates: ["2026-09-15"], source: "Ridgefield USD", doc: "Wage and Time-Loss Verification", belongs: "06", is: "Ridgefield USD wage and time-loss verification",
      pages: [{ p: "1 of 1", t: `RIDGEFIELD UNIFIED SCHOOL DISTRICT · HUMAN RESOURCES · 09/15/2026
Employee: Grace Holloway · Position: Instructional Aide · Hire date 08/2019
Rate: $22.40/hour · Schedule: 8 hours/day, Monday–Friday ($179.20/day)
Absent, unpaid: 03/09/2026 through 03/26/2026 (14 workdays). Returned to work 03/27/2026 on light duty.
Wages lost: 14 days × $179.20 = $2,508.80
Certified by: J. Ramos, HR Specialist` }] },
    { id: "DW26", arrived: "Impact statement signed.pdf", in: "incoming", dates: ["2026-09-23"], source: "Grace Holloway", doc: "Client Impact Statement", belongs: "06", is: "Client impact statement, signed 09/23/2026",
      pages: [{ p: "1 of 1", t: `IMPACT STATEMENT · Grace Holloway · 09/23/2026
For about six weeks after the crash I couldn't lift my 3-year-old son. My husband had to get him in and out of his car seat and the bath. I couldn't turn my head to check my blind spot, so I didn't drive.
I used to run a 5K every Saturday morning with my running group. I haven't run since March.
I still wake up at night with neck pain when I roll over, a few nights a week.
I missed almost three weeks of work at the school and I was scared about the bills.
I swear this is true. — Grace Holloway (signed)` }] },
    // ---------- arrives later in the week ----------
    { id: "DW23", arrived: "Harmony itemized 10-07.pdf", in: "wednesday", dates: ["2026-09-30"], source: "Harmony Pain Management", doc: "Itemized Bill", belongs: "05", is: "Harmony itemized bill with CPT codes, 09/30/2026",
      pages: [{ p: "1 of 1", t: `HARMONY PAIN MANAGEMENT · ITEMIZED STATEMENT · 09/30/2026 · Account 19-6620
06/19/2026  99204  New patient evaluation                                   $340.00
07/03/2026  62321  Interlaminar epidural steroid injection, cervical, w/ imaging   $3,120.00
TOTAL CHARGES   $3,460.00     PAYMENTS $0.00     BALANCE $3,460.00 (LOP on file)` }] },
    { id: "DW29", arrived: "Silverlake response 11-04-2026.pdf", in: "later", dates: ["2026-10-28"], source: "Silverlake General", doc: "Response and Offer", belongs: "08", is: "Silverlake response and $14,800.00 offer, 10/28/2026",
      pages: [{ p: "1 of 2", t: `SILVERLAKE GENERAL INSURANCE CO.                     10/28/2026
Re: Grace Holloway · Insured Martin Kessler · Claim SG-26-0472290

We have reviewed your 10/01/2026 demand for $68,000.00. Our evaluation:
1. GAP IN TREATMENT. Your client stopped treating on 05/07 and did not return until 06/19, 43 days later. This suggests her injury had resolved.
2. PRIOR INJURY. Records show back treatment at Foothill Spine in January 2025. The claimed injuries are pre-existing.
3. EXCESSIVE CHIROPRACTIC. Twenty-four chiropractic visits is excessive for a soft-tissue strain.
4. PAID, NOT BILLED. We value medical specials at the amounts actually paid, not the amounts billed.
5. SPECULATIVE FUTURE CARE. Future injections are speculative and will not be considered.` }, { p: "2 of 2", t: `Based on the above, we offer $14,800.00 in full settlement of all claims. This offer is open for 30 days.
Neil Barrow, Senior Claims Adjuster` }] },
    { id: "DW30", arrived: "Silverlake records request 11-04-2026.pdf", in: "later", dates: ["2026-10-28"], source: "Silverlake General", doc: "Prior Records Request", belongs: "08", is: "Silverlake request for 5 years of prior records, 10/28/2026",
      pages: [{ p: "1 of 1", t: `SILVERLAKE GENERAL INSURANCE CO.                     10/28/2026
Claim SG-26-0472290
To complete our evaluation, please provide all medical records for your client from any provider for the five years before the date of loss, and a signed authorization allowing us to request them directly.
Neil Barrow` }] },
  ];

  const pad4 = (n) => String(n).padStart(4, "0");
  DOCS.forEach((d) => { if (d.bates) d.batesText = `HOLLOWAY ${pad4(d.bates[0])}-${pad4(d.bates[1])}`; });

  // ---------- the itemization: candidate lines from the bills (the trainee includes or excludes each, and enters amounts) ----------
  const ITEM_LINES = [
    { k: "rmc", prov: "Ridgefield Medical Center", svc: "ED facility, CT cervical", dos: "03/07/2026", src: "RFMC UB04", inc: true, billed: 3880, adj: 1840, bh: 1600, pip: 0, client: 440, bal: 0 },
    { k: "rep", prov: "Ridgefield Emergency Physicians", svc: "ED physician 99284", dos: "03/07/2026", src: "RFEP 1500", inc: true, billed: 896, adj: 0, bh: 0, pip: 896, client: 0, bal: 0 },
    { k: "rx", prov: "Plaza Pharmacy", svc: "Prescriptions", dos: "03/07/2026", src: "Plaza Pharmacy receipt", inc: true, billed: 69.12, adj: 0, bh: 0, pip: 0, client: 69.12, bal: 0 },
    { k: "hs25", prov: "Foothill Spine & Chiropractic", svc: "2025 low back visits (3)", dos: "01/08–01/29/2025", src: "FSC ledger p.1", inc: false, why: "before", billed: 228 },
    { k: "hs", prov: "Foothill Spine & Chiropractic", svc: "24 visits × $192 (LOP)", dos: "03/10–05/07/2026", src: "FSC ledger p.1–2", inc: true, billed: 4608, adj: 0, bh: 0, pip: 0, client: 0, bal: 4608 },
    { k: "mri", prov: "Westlake Imaging", svc: "MRI cervical 72141", dos: "03/23/2026", src: "Westlake ledger", inc: true, billed: 1920, adj: 0, bh: 0, pip: 1104, client: 0, bal: 816 },
    { k: "mri2", prov: "Westlake Imaging", svc: "MRI cervical 72141 (re-posted 03/26)", dos: "03/26/2026", src: "Westlake ledger", inc: false, why: "duplicate", billed: 1920 },
    { k: "soa1", prov: "Valley Orthopedic Associates", svc: "Consult 99204", dos: "04/13/2026", src: "VOA ledger", inc: true, billed: 520, adj: 200, bh: 300, pip: 0, client: 20, bal: 0 },
    { k: "ng", prov: "Parkside Family Practice", svc: "Wellness exam 99396", dos: "04/25/2026", src: "Parkside statement", inc: false, why: "unrelated", billed: 220 },
    { k: "bay1", prov: "Harmony Pain Management", svc: "New patient eval 99204", dos: "06/19/2026", src: "Harmony itemized 09/30", inc: true, billed: 340, adj: 0, bh: 0, pip: 0, client: 0, bal: 340, wed: true },
    { k: "bay2", prov: "Harmony Pain Management", svc: "Cervical ESI 62321", dos: "07/03/2026", src: "Harmony itemized 09/30", inc: true, billed: 3120, adj: 0, bh: 0, pip: 0, client: 0, bal: 3120, wed: true },
    { k: "soa2", prov: "Valley Orthopedic Associates", svc: "Follow-up 99214 (MMI)", dos: "08/14/2026", src: "VOA ledger", inc: true, billed: 260, adj: 100, bh: 160, pip: 0, client: 0, bal: 0 },
  ];
  const ITEM_TOTALS = { billed: 15613.12, adj: 2140, bh: 2060, pip: 2000, client: 529.12, bal: 8884, all: 17981.12 };
  const LIENS = [
    ["hs", "Foothill Spine LOP", 4608], ["bay", "Harmony LOP", 3460], ["cv", "Westlake balance after PIP", 816], ["bh", "Bridgeway reimbursement claim (to date)", 2060], ["pip", "Redwood Valley PIP reimbursement", 0],
  ];

  // ---------- chronology: the encounters the injury chronology must hold ----------
  const CHRONO = [
    { k: "prior", date: "01/08/2025", alt: ["01/2025", "01/29/2025", "01/15/2025"], what: "Foothill Spine 2025 prior visits (low back strain, resolved)", bates: [10, 11], flag: "prior" },
    { k: "ed", date: "03/07/2026", what: "Ridgefield Medical Center ED", bates: [1, 9] },
    { k: "hsi", date: "03/10/2026", what: "Foothill Spine initial exam (plan 3x/week × 8 weeks)", bates: [12, 15] },
    { k: "mri", date: "03/23/2026", what: "Westlake MRI: 3 mm central disc protrusion at C5-6", bates: [39, 41], flag: "objective" },
    { k: "reeval", date: "03/24/2026", what: "Foothill Spine re-evaluation, RTW 03/27", bates: [26, 26] },
    { k: "soa", date: "04/13/2026", what: "Valley consult: Dx C5-6 protrusion, right C6 radiculopathy; causation", bates: [52, 55], flag: "causation" },
    { k: "dc", date: "05/07/2026", what: "Foothill Spine discharge (24 visits; childcare)", bates: [38, 38], flag: "gap" },
    { k: "bay", date: "06/19/2026", what: "Harmony evaluation (continuing, worsening symptoms)", bates: [60, 63], flag: "gap" },
    { k: "esi", date: "07/03/2026", what: "Cervical ESI C5-6, pain 6/10 → 2/10", bates: [64, 66], flag: "procedure" },
    { k: "mmi", date: "08/14/2026", what: "Valley follow-up: MMI, future care 2 ESIs × $3,120", bates: [56, 58], flag: "mmi" },
  ];
  const FLAGS = [["", "—"], ["prior", "Prior injury"], ["gap", "Gap in treatment"], ["objective", "Objective finding"], ["causation", "Causation opinion"], ["procedure", "Procedure"], ["mmi", "MMI / future care"], ["rtw", "Work status"]];

  const EXHIBITS = [
    ["A", "Police report (RPD-26-038821)"],
    ["B", "Scene and vehicle photos"],
    ["C", "Medical summary and chronology"],
    ["D", "Itemized medical specials"],
    ["E", "Medical records HOLLOWAY 0001–0066, then bills, by provider in date order"],
    ["F", "Ridgefield USD wage verification"],
    ["G", "Client impact statement"],
  ];

  g.MDCASE = { FOLDERS, PEOPLE, DOCS, ITEM_LINES, ITEM_TOTALS, LIENS, CHRONO, FLAGS, EXHIBITS,
    client: "Grace Holloway", insured: "Martin Kessler", claim: "SG-26-0472290", doi: "03/07/2026", demand: "$68,000.00" };
})(globalThis);
