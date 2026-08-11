// Drill-down content for the decision drawer, keyed by action id.
// tone drives the badge color (green = recommended, blue = optional, red = not recommended).
export const ACTIONS = {
  ar: {
    tier: 'Recommended',
    tone: 'green',
    title: 'Accelerate top 12 AR accounts',
    sections: [
      {
        label: 'Why this is recommended',
        type: 'p',
        text: 'Twelve enterprise accounts hold ₹71 Cr of overdue balance. Collection effort here has the highest liquidity leverage of any available lever and directly closes the projected Week-3 gap — before any borrowing is considered.',
      },
      {
        label: 'Background signals',
        type: 'ul',
        items: [
          'DSO trending 51 days vs 45-day target',
          'Zenith Retail receipt (₹18 Cr) may slip 21 days',
          'July collections trailed forecast by ₹8 Cr',
          'Probability of collection ≥ 82% on all 12 accounts',
        ],
      },
      {
        label: 'Predicted outcome',
        type: 'table',
        rows: [
          ['Net cash gap', '−₹60 Cr', 'g', '→ ₹0'],
          ['Collection efficiency', '78%', 'g', '→ 85%'],
          ['DSO', '51 days', 'g', '→ 47 days'],
        ],
      },
      {
        label: 'Risk & owner',
        type: 'p',
        text: 'Low execution risk. Owner: Collections Head. First impact in 7 days. Confidence 91%.',
      },
    ],
  },
  loanb: {
    tier: 'Recommended',
    tone: 'green',
    title: 'Repay Loan B partially',
    sections: [
      {
        label: 'Why this is recommended',
        type: 'p',
        text: 'Loan B carries 10.8% — the most expensive material facility. ₹75 Cr of idle cash is currently earning under 2.1%, so repaying reduces a negative carry and restores covenant headroom before the 2027 maturity wall.',
      },
      {
        label: 'Background signals',
        type: 'ul',
        items: [
          'DSCR trending toward covenant floor at current burn',
          'Loan B matures Dec 2027 into uncertain rates',
          'Surplus cash sits idle at 1.8–2.1%',
        ],
      },
      {
        label: 'Predicted outcome',
        type: 'table',
        rows: [
          ['Interest cost', '₹42 Cr', 'g', '→ ₹36.6 Cr'],
          ['Liquidity buffer', '31%', 'r', '→ 28%'],
          ['Covenant headroom', 'Tight', 'g', '→ Restored'],
        ],
      },
      {
        label: 'Trade-off & owner',
        type: 'p',
        text: 'Buffer reduces but stays above the 28% floor. Owner: Treasurer. Immediate. Confidence 88%.',
      },
    ],
  },
  sweep: {
    tier: 'Recommended',
    tone: 'green',
    title: 'Sweep idle bank cash into treasury fund',
    sections: [
      {
        label: 'Why this is recommended',
        type: 'p',
        text: 'Operating balances at HDFC Main earn 2.1% while the Citi treasury tier earns 5.2%. Sweeping idle cash lifts blended yield with no impact on liquidity, since the treasury fund offers same-week redemption.',
      },
      {
        label: 'Predicted outcome',
        type: 'table',
        rows: [
          ['Blended return', '7.6%', 'g', '→ 8.2%'],
          ['Liquidity impact', 'None — same-week redemption', '', ''],
        ],
      },
      {
        label: 'Risk & owner',
        type: 'p',
        text: 'Very low risk. Owner: Treasury. Immediate. Confidence 90%.',
      },
    ],
  },
  apdelay: {
    tier: 'Can take',
    tone: 'blue',
    title: 'Delay low-priority vendor payments',
    sections: [
      {
        label: 'Why this is optional',
        type: 'p',
        text: "₹25 Cr of AP is deferrable without relationship risk. It frees liquidity but isn't strictly needed once the recommended actions close the gap — so it's a lever, not a requirement.",
      },
      {
        label: 'Predicted outcome',
        type: 'table',
        rows: [
          ['Liquidity freed', '₹0', 'g', '→ +₹18 Cr'],
          ['Relationship risk', 'Neutral — within agreed terms', '', ''],
        ],
      },
      {
        label: 'Owner',
        type: 'p',
        text: 'AP Lead. Effect immediate. Confidence 93%.',
      },
    ],
  },
  taxres: {
    tier: 'Can take',
    tone: 'blue',
    title: 'Increase September tax reserve',
    sections: [
      {
        label: 'Why this is optional',
        type: 'p',
        text: 'Pre-funding the Sep 15 corporate tax instalment smooths a Week-3 dip. Prudent, but discretionary if collections land on schedule.',
      },
      {
        label: 'Predicted outcome',
        type: 'table',
        rows: [
          ['Tax reserve', '₹44 Cr', 'g', '→ ₹50 Cr'],
          ['Week-3 buffer', 'At risk', 'g', '→ Protected'],
        ],
      },
      {
        label: 'Owner',
        type: 'p',
        text: 'Tax Lead. By Sep 10. Confidence 92%.',
      },
    ],
  },
  revolver: {
    tier: 'Not recommended',
    tone: 'red',
    title: 'Draw the revolver facility',
    sections: [
      {
        label: 'Why this is not recommended',
        type: 'p',
        text: 'Borrowing to cover the gap adds interest cost when internal levers already close it at zero cost. The enterprise holds a ₹98 Cr projected surplus once recommended actions execute — external funding is unnecessary and dilutive to returns.',
      },
      {
        label: 'Predicted outcome',
        type: 'table',
        rows: [
          ['Interest cost', '₹42 Cr', 'r', '→ ₹46.3 Cr'],
          ['Funding requirement', '₹0', 'r', '→ ₹40 Cr debt'],
        ],
      },
      {
        label: 'Verdict',
        type: 'p',
        text: 'Rejected by the optimizer — cheaper internal path exists. Shown for transparency. Confidence 86%.',
      },
    ],
  },
  dividend: {
    tier: 'Not recommended',
    tone: 'red',
    title: 'Accelerate the dividend payout',
    sections: [
      {
        label: 'Why this is not recommended',
        type: 'p',
        text: 'Bringing the dividend forward pulls cash out exactly when the Week-3 buffer is already at risk, breaching the 28% liquidity floor with no offsetting benefit.',
      },
      {
        label: 'Predicted outcome',
        type: 'table',
        rows: [
          ['Liquidity buffer', '31%', 'r', '→ 25%'],
          ['Week-3 position', 'Tight', 'r', '→ Breach'],
        ],
      },
      {
        label: 'Verdict',
        type: 'p',
        text: 'Rejected — no schedule benefit, elevates liquidity risk. Confidence 84%.',
      },
    ],
  },
};

export const TONE_BADGE = {
  green: 'bg-greenbg text-green',
  blue: 'bg-bluebg text-blue',
  red: 'bg-redbg text-red',
};
