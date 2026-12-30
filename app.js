(() => {
  "use strict";

  const TOUR_SCREENS = {
    home: {
      module: "Home Dashboard",
      title: "Live monthly fee collection & batch pulse at a glance",
      summary:
        "Built from HomeDashboardScreen & OverviewCard: monitor Fees Collected, Fees Due, collection completion percentage, active batches, and active member counts for any selected month.",
      annotations: [
        {
          title: "Interactive Month & Year Picker",
          text: "Switch to any month to inspect historical fee totals or current collections without mixing periods."
        },
        {
          title: "4-Column Quick Batch Grid",
          text: "Jump directly into Football, Cricket, Swimming, or tap Add New to create a new coaching group."
        }
      ],
      value:
        "Practical value: Academy owners know exact monthly cash flow and pending balances the instant they open FEEIT.",
      navTab: 0,
      render: () => `
        <div class="app-topbar">
          <div class="app-hamburger" aria-hidden="true"><span></span><span></span><span></span></div>
          <div class="app-academy-title">
            <strong>Apex Sports Academy</strong>
            <span>Cricket, Football &amp; Swimming</span>
          </div>
        </div>
        <div class="app-card">
          <div class="app-overview-head">
            <strong>Overview</strong>
            <span class="app-month-pill">Dec 2026 &#9662;</span>
          </div>
          <div class="app-overview-row">
            <div class="app-stat-tile">
              <div class="stat-icon" style="color:var(--app-accent)">&#9673;</div>
              <div class="stat-val">&#8377;71,000</div>
              <div class="stat-lbl">Fees Collected</div>
            </div>
            <div class="app-stat-tile">
              <div class="stat-icon" style="color:var(--app-amber)">&#9203;</div>
              <div class="stat-val">&#8377;28,800</div>
              <div class="stat-lbl">Fees Due</div>
            </div>
            <div class="app-ring-wrap" aria-label="71% collected">
              <svg viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="25" fill="none" stroke="var(--app-track)" stroke-width="7"></circle>
                <circle cx="32" cy="32" r="25" fill="none" stroke="var(--app-accent)" stroke-width="7" stroke-linecap="round" stroke-dasharray="111.5 157"></circle>
              </svg>
              <span class="app-ring-pct">71%</span>
            </div>
          </div>
        </div>
        <div class="app-sec-head">
          <span>Groups &amp; Members</span>
          <span style="color:var(--app-accent)">&#8250;</span>
        </div>
        <div class="app-card app-two-col">
          <div><strong>3</strong><span>Groups</span></div>
          <div class="divider"></div>
          <div><strong>80</strong><span>Members</span></div>
        </div>
        <div class="app-sec-head">
          <span>Groups</span>
          <span style="font-size:10px;color:var(--app-accent)">View All</span>
        </div>
        <div class="app-group-grid">
          <div class="app-group-tile"><div class="app-avatar-circle" style="background:#006B4A">FC</div><span class="app-group-name">Football</span></div>
          <div class="app-group-tile"><div class="app-avatar-circle" style="background:#3E5563">CR</div><span class="app-group-name">Cricket</span></div>
          <div class="app-group-tile"><div class="app-avatar-circle" style="background:#534E6B">SW</div><span class="app-group-name">Swimming</span></div>
          <div class="app-group-tile"><div class="app-avatar-circle app-avatar-add">+</div><span class="app-group-name">Add New</span></div>
        </div>
      `
    },
    groups: {
      module: "Groups & Batches",
      title: "Organize every sport, batch, and default monthly fee",
      summary:
        "Built from GroupsScreen & CreateGroupScreen: filter All, Active, or Inactive groups, search instantly by batch or category, and preserve past fee history when retiring an old batch.",
      annotations: [
        {
          title: "Active & Inactive Batch Filtering",
          text: "Deactivated groups are excluded from future billing while retaining historical payment and attendance records."
        },
        {
          title: "Batch Fee Templates",
          text: "New students added to a batch automatically prefill the group's default monthly fee, while allowing individual adjustments."
        }
      ],
      value:
        "Practical value: Multi-sport academies keep Morning, Evening, U-16, and Weekend squads cleanly separated.",
      navTab: 1,
      render: () => `
        <div class="app-sec-head" style="padding-top:4px">
          <span style="font-size:14px">All groups &#9662;</span>
          <span style="font-size:13px;color:var(--app-muted)">&#128269;</span>
        </div>
        <div class="app-list-item">
          <div class="app-list-left">
            <div class="app-avatar-circle" style="width:38px;height:38px;background:#006B4A">FC</div>
            <div class="app-list-meta">
              <strong>Football &middot; Elite Squad</strong>
              <span>34 members &middot; &#8377;1,000 / mo</span>
            </div>
          </div>
          <span class="app-chip chip-paid">Active</span>
        </div>
        <div class="app-list-item">
          <div class="app-list-left">
            <div class="app-avatar-circle" style="width:38px;height:38px;background:#3E5563">CR</div>
            <div class="app-list-meta">
              <strong>Cricket &middot; Junior Dev</strong>
              <span>30 members &middot; &#8377;1,200 / mo</span>
            </div>
          </div>
          <span class="app-chip chip-paid">Active</span>
        </div>
        <div class="app-list-item">
          <div class="app-list-left">
            <div class="app-avatar-circle" style="width:38px;height:38px;background:#534E6B">SW</div>
            <div class="app-list-meta">
              <strong>Swimming &middot; Weekend</strong>
              <span>22 members &middot; &#8377;1,500 / mo</span>
            </div>
          </div>
          <span class="app-chip chip-paid">Active</span>
        </div>
        <div class="app-list-item" style="opacity:0.78">
          <div class="app-list-left">
            <div class="app-avatar-circle" style="width:38px;height:38px;background:#5A4A3A">SC</div>
            <div class="app-list-meta">
              <strong>Summer Camp Batch</strong>
              <span>Closed from Nov 2026</span>
            </div>
          </div>
          <span class="app-chip chip-inactive">Inactive</span>
        </div>
        <div style="margin-top:auto;display:flex;justify-content:flex-end">
          <span style="width:40px;height:40px;border-radius:13px;background:var(--app-accent);color:#081812;display:grid;place-items:center;font-weight:800;font-size:18px">+</span>
        </div>
      `
    },
    details: {
      module: "Group Roster & Dues",
      title: "Member-by-member fee status, attendance & quick actions",
      summary:
        "Built from GroupDetailsScreen: view any coaching group for the selected month with direct shortcuts to Daily Attendance, Monthly Insights, Member Editing, Fee Collection, and WhatsApp Reminders.",
      annotations: [
        {
          title: "Clear Paid / Pending / Inactive Badges",
          text: "Instantly spot who has paid, who has partial or pending dues, and who is on an inactive break month."
        },
        {
          title: "Direct Action Launchers",
          text: "Launch Attendance, Monthly Insights, Pay, Receipt view, or WhatsApp Reminder directly from a member row."
        }
      ],
      value:
        "Practical value: Coaches can check dues and mark attendance for an entire squad in one place on the field.",
      navTab: 1,
      render: () => `
        <div class="app-sec-head" style="padding-top:4px">
          <span>&#8592; Football</span>
          <span class="app-month-pill">Dec 2026 &#9662;</span>
        </div>
        <div class="app-action-row">
          <div class="app-mini-btn accent">Attendance</div>
          <div class="app-mini-btn">Insights</div>
          <div class="app-mini-btn">+ Member</div>
        </div>
        <div class="app-list-item">
          <div class="app-list-left">
            <div class="app-avatar-circle" style="width:34px;height:34px;background:#0B3D2C">AK</div>
            <div class="app-list-meta"><strong>Arjun K</strong><span>Paid UPI &middot; #FP-202612-0042</span></div>
          </div>
          <span class="app-chip chip-paid">Paid</span>
        </div>
        <div class="app-list-item">
          <div class="app-list-left">
            <div class="app-avatar-circle" style="width:34px;height:34px;background:#0B3D2C">RD</div>
            <div class="app-list-meta"><strong>Rohan D</strong><span>Pending &middot; Reminder ready</span></div>
          </div>
          <span class="app-chip chip-due">&#8377;1,000 Due</span>
        </div>
        <div class="app-list-item">
          <div class="app-list-left">
            <div class="app-avatar-circle" style="width:34px;height:34px;background:#0B3D2C">VK</div>
            <div class="app-list-meta"><strong>Vikram K</strong><span>Inactive from Dec 2026</span></div>
          </div>
          <span class="app-chip chip-inactive">Inactive</span>
        </div>
        <div class="app-list-item">
          <div class="app-list-left">
            <div class="app-avatar-circle" style="width:34px;height:34px;background:#0B3D2C">AP</div>
            <div class="app-list-meta"><strong>Aarav P</strong><span>Partial &#8377;500 &middot; &#8377;500 bal</span></div>
          </div>
          <span class="app-chip chip-due">&#8377;500 Due</span>
        </div>
      `
    },
    status: {
      module: "Month-Wise Member Status",
      title: "Pause or reactivate any month without erasing history",
      summary:
        "Built from MemberMonthlyStatusDialog & member_status_periods: set a member Active or Inactive from any effective month, propagating forward cleanly while preserving past months.",
      annotations: [
        {
          title: "Independent Monthly Timeline",
          text: "Example: Active in October, Inactive in November, Reactivated in December — earlier statuses never get overwritten."
        },
        {
          title: "Paid-Month Conflict Guard",
          text: "If an inactive change overlaps an already-paid month, FEEIT pauses and requires explicit review confirmation."
        }
      ],
      value:
        "Practical value: Seasonal breaks and exams never cause false pending dues or deleted payment records.",
      navTab: 1,
      render: () => `
        <div class="app-card" style="background:var(--app-elevated)">
          <div class="app-sec-head" style="margin-bottom:8px">
            <span>Month-wise Status &middot; Vikram K</span>
            <span style="color:var(--app-accent);font-size:10px">History</span>
          </div>
          <div class="app-month-grid">
            <div class="app-month-cell is-on"><strong>Oct</strong><span>Active</span></div>
            <div class="app-month-cell is-off"><strong>Nov</strong><span>Inactive</span></div>
            <div class="app-month-cell is-on"><strong>Dec</strong><span>Active</span></div>
          </div>
        </div>
        <div class="app-card">
          <div class="app-field-label">Effective From Month</div>
          <div class="app-field" style="display:flex;justify-content:space-between;align-items:center">
            <span>&lsaquo;</span><strong>November 2026</strong><span>&rsaquo;</span>
          </div>
          <div style="margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(217,154,80,0.1);border:1px solid rgba(217,154,80,0.35);font-size:9.5px;color:var(--app-muted)">
            <strong style="color:var(--app-text);display:block;margin-bottom:2px">Marking Inactive from Nov 2026:</strong>
            Nov &amp; future months generate &#8377;0 charges. Prior payments and receipts remain untouched.
          </div>
        </div>
        <div class="app-card" style="border-color:rgba(207,119,119,0.45);background:rgba(207,119,119,0.08)">
          <strong style="font-size:10px;color:var(--app-danger);display:block">Retroactive Payment Review Active</strong>
          <span style="font-size:9.5px;color:var(--app-muted)">Existing paid months are never silently deleted or modified.</span>
        </div>
        <div class="app-cta-btn">Confirm Status Period</div>
      `
    },
    attendance: {
      module: "Daily Attendance",
      title: "Fast Present / Absent / Late roll call with archived history",
      summary:
        "Built from AttendanceScreen: pick any date, toggle Present, Absent, or Late per student in one tap, inspect monthly attendance totals, and access archived monthly summaries beyond 12 months.",
      annotations: [
        {
          title: "Instant P / A / L Counters",
          text: "Live header tally updates Present, Absent, and Late counts as you tap across the batch roster."
        },
        {
          title: "Lazy-Loaded History & Archival",
          text: "Recent months load rapidly while older records automatically summarize without slowing daily coaching."
        }
      ],
      value:
        "Practical value: Replace damp paper attendance registers with 30-second roll calls on any Android phone.",
      navTab: 1,
      render: () => `
        <div class="app-sec-head" style="padding-top:4px">
          <span>&#8592; Attendance</span>
          <span class="app-month-pill">20 Dec 2026</span>
        </div>
        <div class="app-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <strong>Football &middot; Roll Call</strong>
            <span style="font-size:9.5px;color:var(--app-accent)">90% present</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center">
            <div class="app-stat-tile"><strong style="color:var(--app-accent)">28</strong><div class="stat-lbl">Present</div></div>
            <div class="app-stat-tile"><strong style="color:var(--app-danger)">2</strong><div class="stat-lbl">Absent</div></div>
            <div class="app-stat-tile"><strong style="color:var(--app-amber)">1</strong><div class="stat-lbl">Late</div></div>
          </div>
        </div>
        <div class="app-list-item">
          <div class="app-list-meta"><strong>Arjun K</strong><span>18 present this month</span></div>
          <div class="app-pal-group"><span class="pal-dot p">P</span><span class="pal-dot">A</span><span class="pal-dot">L</span></div>
        </div>
        <div class="app-list-item">
          <div class="app-list-meta"><strong>Rohit S</strong><span>17 present this month</span></div>
          <div class="app-pal-group"><span class="pal-dot">P</span><span class="pal-dot">A</span><span class="pal-dot l">L</span></div>
        </div>
        <div class="app-list-item">
          <div class="app-list-meta"><strong>Nikhil R</strong><span>14 present this month</span></div>
          <div class="app-pal-group"><span class="pal-dot">P</span><span class="pal-dot a">A</span><span class="pal-dot">L</span></div>
        </div>
      `
    },
    payments: {
      module: "Payments & Quick Collect",
      title: "Record full or partial fees with overpayment & duplicate protection",
      summary:
        "Built from PaymentsScreen & CollectFeeScreen: monitor collected vs pending across groups, pick Cash, UPI, Bank Transfer, or Other, and rely on server idempotency to block double-charges.",
      annotations: [
        {
          title: "Partial & Full Fee Collection",
          text: "Collect the full monthly fee or a partial installment; FEEIT automatically tracks the exact remaining balance."
        },
        {
          title: "Idempotent Transaction Guard",
          text: "Every payment carries a unique client_mutation_id and database overpayment check so weak taps or retries never duplicate."
        }
      ],
      value:
        "Practical value: Eliminates manual math errors and double entries when parents pay in installments or different modes.",
      navTab: 2,
      render: () => `
        <div class="app-sec-head" style="padding-top:4px">
          <span style="font-size:14px">Payments &middot; All groups &#9662;</span>
          <span class="app-month-pill">Dec 2026</span>
        </div>
        <div class="app-card">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong>Football</strong>
            <span style="color:var(--app-accent);font-weight:700">&#8377;26,000 / &#8377;34,000</span>
          </div>
          <div class="app-progress-bar"><div class="app-progress-fill" style="width:76%"></div></div>
          <span style="font-size:9.5px;color:var(--app-muted);display:block;margin-top:5px">&#8377;8,000 pending &middot; 26 paid</span>
        </div>
        <div class="app-card" style="background:var(--app-elevated)">
          <div class="app-sec-head" style="margin-bottom:8px">
            <span>Quick Collect &middot; Rohan D</span>
            <span style="color:var(--app-amber);font-size:10px">Due &#8377;1,000</span>
          </div>
          <div class="app-field-label">Amount &amp; Payment Mode</div>
          <div class="app-field" style="display:flex;justify-content:space-between;margin-bottom:8px">
            <strong>&#8377;1,000</strong><span style="color:var(--app-accent)">UPI / GPay</span>
          </div>
          <div class="app-action-row" style="margin-bottom:9px">
            <div class="app-mini-btn">Cash</div>
            <div class="app-mini-btn accent">UPI</div>
            <div class="app-mini-btn">Bank</div>
          </div>
          <div class="app-cta-btn">Confirm Payment</div>
        </div>
      `
    },
    receipt: {
      module: "Official Receipts",
      title: "Sequential numbered receipts & append-only reversal audit",
      summary:
        "Built from PaymentReceiptDialog: every confirmed payment creates an official receipt number with academy branding, payment mode, remaining balance, and one-tap WhatsApp sharing.",
      annotations: [
        {
          title: "Unique Receipt Numbering",
          text: "Server-assigned receipt numbers prevent duplicates even under concurrent collections."
        },
        {
          title: "Immutable Reversal Ledger",
          text: "Payments cannot be silently erased; mistakes are recorded as timestamped reversals preserving financial auditability."
        }
      ],
      value:
        "Practical value: Parents get immediate transparency and academy owners gain tamper-proof financial records.",
      navTab: 2,
      render: () => `
        <div class="app-card" style="background:var(--app-elevated)">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <div>
              <strong style="display:block;font-size:12.5px">Official Payment Receipt</strong>
              <span style="color:var(--app-accent);font-size:10px;font-weight:700">#FP-202612-0042</span>
            </div>
            <span class="app-chip chip-paid">Generated</span>
          </div>
          <div class="app-receipt-row"><span>Member</span><strong>Arjun K</strong></div>
          <div class="app-receipt-row"><span>Group</span><strong>Football</strong></div>
          <div class="app-receipt-row"><span>Academy</span><strong>Apex Sports Academy</strong></div>
          <div class="app-receipt-row"><span>Fee Month</span><strong>December 2026</strong></div>
          <div class="app-receipt-row"><span>Amount Paid</span><strong style="color:var(--app-accent)">&#8377;1,000</strong></div>
          <div class="app-receipt-row"><span>Payment Mode</span><strong>UPI</strong></div>
          <div class="app-receipt-row"><span>Payment Date</span><strong>20 Dec 2026</strong></div>
          <div class="app-receipt-row"><span>Collected By</span><strong>Aravind Kumar</strong></div>
        </div>
        <div class="app-cta-btn">Send Receipt via WhatsApp</div>
      `
    },
    whatsapp: {
      module: "WhatsApp Fee Reminders",
      title: "Send selected-month or consolidated unpaid reminders in seconds",
      summary:
        "Built from WhatsAppReminderDialog & WhatsAppService: normalize parent numbers automatically, switch between a single month or all unpaid months, and launch WhatsApp or WhatsApp Business ready to review and send.",
      annotations: [
        {
          title: "Consolidated Multi-Month Balance",
          text: "Automatically sums unpaid dues from a student's joining month forward while skipping inactive periods."
        },
        {
          title: "WhatsApp & Business Chooser",
          text: "Detects installed WhatsApp apps on Android and includes the academy's saved GPay / UPI details inside the message."
        }
      ],
      value:
        "Practical value: Follow up respectfully without manually typing each student's pending months or payment UPI ID.",
      navTab: 1,
      render: () => `
        <div class="app-card" style="background:var(--app-elevated)">
          <strong style="display:block;font-size:12px;margin-bottom:8px">Send WhatsApp Fee Reminder</strong>
          <div class="app-action-row" style="grid-template-columns:1fr 1fr;margin-bottom:8px">
            <div class="app-mini-btn">Selected Month</div>
            <div class="app-mini-btn accent">Consolidated (2 mo)</div>
          </div>
          <div class="app-field" style="font-size:9.5px;line-height:1.45;color:var(--app-muted)">
            <strong style="color:var(--app-text);display:block;margin-bottom:3px">Hello Rohan D,</strong>
            Pending fee reminder from <strong style="color:var(--app-text)">Apex Sports Academy</strong> (Football):<br>
            &bull; Nov 2026: &#8377;1,000<br>
            &bull; Dec 2026: &#8377;1,000<br>
            <strong style="color:var(--app-accent)">Total Pending: &#8377;2,000</strong><br>
            UPI ID: apexsports@upi
          </div>
        </div>
        <div class="app-cta-btn">Open WhatsApp to Review &amp; Send</div>
      `
    },
    insights: {
      module: "Monthly Insights",
      title: "6-month collection trends and active roster metrics",
      summary:
        "Built from MonthlyInsightsScreen: compare each coaching group's collection efficiency across the past 6 months alongside Active vs Inactive member distribution.",
      annotations: [
        {
          title: "6-Month Collection Trend",
          text: "Spot seasonal drops and fee recovery spikes across the last six billing cycles for every batch."
        },
        {
          title: "Active vs Inactive Split",
          text: "See active billable strength separately from paused members so growth comparisons remain accurate."
        }
      ],
      value:
        "Practical value: Academy owners make smarter batch scheduling and pricing decisions backed by clean trends.",
      navTab: 2,
      render: () => `
        <div class="app-sec-head" style="padding-top:4px">
          <span>&#8592; Monthly Insights</span>
          <span class="app-month-pill">Dec 2026</span>
        </div>
        <div class="app-card" style="display:flex;align-items:center;justify-content:space-between">
          <div>
            <strong style="display:block;font-size:13px">Football Batch</strong>
            <span style="color:var(--app-accent);font-size:10.5px;font-weight:600">Collected: &#8377;26,000</span><br>
            <span style="color:var(--app-amber);font-size:10px">Pending: &#8377;8,000</span>
          </div>
          <div class="app-ring-wrap" style="width:58px;height:58px">
            <svg viewBox="0 0 64 64" style="width:58px;height:58px">
              <circle cx="32" cy="32" r="25" fill="none" stroke="var(--app-track)" stroke-width="7"></circle>
              <circle cx="32" cy="32" r="25" fill="none" stroke="var(--app-accent)" stroke-width="7" stroke-linecap="round" stroke-dasharray="120 157"></circle>
            </svg>
            <span class="app-ring-pct" style="font-size:12px">76%</span>
          </div>
        </div>
        <div class="app-card" style="display:flex;flex-direction:column;gap:7px">
          <strong style="font-size:11px">6-Month Collection Trend</strong>
          <div class="app-bar-row"><span>Jul</span><div class="app-progress-bar" style="margin:0"><div class="app-progress-fill" style="width:88%"></div></div><span>&#8377;30k</span></div>
          <div class="app-bar-row"><span>Aug</span><div class="app-progress-bar" style="margin:0"><div class="app-progress-fill" style="width:94%"></div></div><span>&#8377;32k</span></div>
          <div class="app-bar-row"><span>Sep</span><div class="app-progress-bar" style="margin:0"><div class="app-progress-fill" style="width:82%"></div></div><span>&#8377;28k</span></div>
          <div class="app-bar-row"><span>Oct</span><div class="app-progress-bar" style="margin:0"><div class="app-progress-fill" style="width:91%"></div></div><span>&#8377;31k</span></div>
          <div class="app-bar-row"><span>Nov</span><div class="app-progress-bar" style="margin:0"><div class="app-progress-fill" style="width:85%"></div></div><span>&#8377;29k</span></div>
          <div class="app-bar-row"><span>Dec</span><div class="app-progress-bar" style="margin:0"><div class="app-progress-fill" style="width:76%"></div></div><span>&#8377;26k</span></div>
        </div>
      `
    },
    drawer: {
      module: "Onboarding, Sync & Controls",
      title: "Dark / Light themes, cloud sync safety & full owner controls",
      summary:
        "Built from FeeitDrawer, EditProfileScreen, CloudSyncStatusBar & AuthGate: switch Dark/Light themes, retry or roll back offline mutations, contact Help Center, submit feedback, or permanently delete academy data.",
      annotations: [
        {
          title: "Dark & Light Theme Toggle",
          text: "Switch instantly between high-contrast outdoor Light Mode and battery-friendly Dark Charcoal Mode."
        },
        {
          title: "Verified Account Deletion & Offline Retry",
          text: "Non-blocking sync bar handles weak field connectivity, while password-confirmed deletion gives owners complete data control."
        }
      ],
      value:
        "Practical value: Reliable on dusty grounds with weak reception and respectful of academy data ownership.",
      navTab: 0,
      render: () => `
        <div class="app-card" style="background:var(--app-elevated)">
          <strong style="display:block;font-size:13.5px">Aravind Kumar</strong>
          <span style="color:var(--app-muted);font-size:10px">+91 90000 11223 &middot; Apex Sports Academy</span>
          <div style="margin-top:9px;display:inline-block;padding:5px 10px;border-radius:8px;border:1px solid var(--app-border);font-size:10px;font-weight:600">Edit Profile &amp; UPI</div>
        </div>
        <div class="app-list-item"><span>About Feeit &amp; Help Center</span><span style="color:var(--app-accent)">&rsaquo;</span></div>
        <div class="app-list-item"><span>Send Feedback</span><span style="color:var(--app-accent)">&rsaquo;</span></div>
        <div class="app-list-item"><span>Dark / Light Theme</span><span class="app-chip chip-paid">Toggleable</span></div>
        <div class="app-list-item"><span>Cloud Sync &amp; Retry Guard</span><span class="app-chip chip-paid">Active</span></div>
        <div class="app-list-item" style="border-color:rgba(207,119,119,0.45)"><span style="color:var(--app-danger)">Permanent Account Deletion</span><span style="color:var(--app-danger)">&rsaquo;</span></div>
      `
    }
  };

  function renderTourScreen(key, isLight) {
    const data = TOUR_SCREENS[key] || TOUR_SCREENS.home;
    const screen = document.getElementById("tour-phone-screen");
    const body = document.getElementById("tour-phone-body");
    const navTabs = document.querySelectorAll("#tour-bottom-nav .app-nav-tab");
    const modEl = document.getElementById("tour-module");
    const titleEl = document.getElementById("tour-title");
    const sumEl = document.getElementById("tour-summary");
    const ann1T = document.getElementById("tour-ann1-title");
    const ann1B = document.getElementById("tour-ann1-body");
    const ann2T = document.getElementById("tour-ann2-title");
    const ann2B = document.getElementById("tour-ann2-body");
    const valEl = document.getElementById("tour-value");

    if (!screen || !body) return;

    screen.classList.toggle("is-light", Boolean(isLight));
    body.innerHTML = data.render();

    navTabs.forEach((el, idx) => {
      el.classList.toggle("is-active", idx === data.navTab);
    });

    if (modEl) modEl.textContent = data.module;
    if (titleEl) titleEl.textContent = data.title;
    if (sumEl) sumEl.textContent = data.summary;
    if (ann1T) ann1T.textContent = data.annotations[0].title;
    if (ann1B) ann1B.textContent = data.annotations[0].text;
    if (ann2T) ann2T.textContent = data.annotations[1].title;
    if (ann2B) ann2B.textContent = data.annotations[1].text;
    if (valEl) valEl.textContent = data.value;
  }

  function initTour() {
    const tabs = document.querySelectorAll(".tour-tab");
    const themeBtn = document.getElementById("tour-theme-toggle");
    const themeLabel = document.getElementById("tour-theme-label");
    let currentKey = "home";
    let isLight = false;

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentKey = btn.getAttribute("data-screen") || "home";
        tabs.forEach((t) => {
          const active = t === btn;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderTourScreen(currentKey, isLight);
      });
    });

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        isLight = !isLight;
        themeBtn.setAttribute("aria-pressed", isLight ? "true" : "false");
        if (themeLabel) {
          themeLabel.textContent = isLight ? "Light Mode Preview" : "Dark Mode Preview";
        }
        renderTourScreen(currentKey, isLight);
      });
    }

    renderTourScreen(currentKey, isLight);
  }

  function initHeroParallax() {
    const wrap = document.querySelector(".hero-stage-wrap");
    const stage = document.getElementById("hero-stage");
    const phone = document.getElementById("hero-phone");
    if (!wrap || !stage || !phone) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;

    wrap.addEventListener("pointermove", (event) => {
      const rect = wrap.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateY = (-10 + x * 14).toFixed(2);
      const rotateX = (4 - y * 10).toFixed(2);
      phone.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    });

    wrap.addEventListener("pointerleave", () => {
      phone.style.transform = "";
    });
  }

  function initFaq() {
    const triggers = document.querySelectorAll(".faq-trigger");
    triggers.forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        if (!item) return;
        const willOpen = !item.classList.contains("is-open");
        item.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      });
    });
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-nav");
    if (!toggle || !drawer) return;

    const close = () => {
      drawer.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };

    toggle.addEventListener("click", () => {
      const open = !drawer.classList.contains("is-open");
      drawer.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", close);
    });
  }

  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTour();
    initHeroParallax();
    initFaq();
    initMobileMenu();
    initReveal();
  });
})();
