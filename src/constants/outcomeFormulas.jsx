// Outcome text generators for each Home-page inline slider, mirroring the
// mockup's INUM formula map exactly.
export const OUTCOME_FORMULAS = {
  ar: (v) => ({
    tone: 'pos',
    node: (
      <>
        <b>Closes the ₹60 Cr gap</b> &middot; collection efficiency +{Math.round((v / 28) * 7)}% &middot; confidence 91%
      </>
    ),
  }),
  loanb: (v) => ({
    tone: 'pos',
    node: (
      <>
        Interest saving <b>₹{(v * 0.108).toFixed(1)} Cr/yr</b> &middot; buffer 31% → {31 - Math.round((v / 24) * 5)}% &middot;
        confidence 88%
      </>
    ),
  }),
  sweep: (v) => ({
    tone: 'pos',
    node: (
      <>
        Blended return <b>+{((v / 30) * 0.6).toFixed(1)}%</b> &middot; no liquidity impact &middot; confidence 90%
      </>
    ),
  }),
  apdelay: (v) => ({
    tone: '',
    node: (
      <>
        Frees <b>₹{Math.round(v)} Cr</b> liquidity &middot; relationship risk neutral &middot; confidence 93%
      </>
    ),
  }),
  taxres: (v) => ({
    tone: '',
    node: (
      <>
        Reserve ₹{44 + Number(v)} Cr &middot; avoids Week-3 buffer dip &middot; confidence 92%
      </>
    ),
  }),
  revolver: (v) => ({
    tone: 'neg',
    node: (
      <>
        Adds <b>₹{(v * 0.108).toFixed(1)} Cr/yr</b> interest &middot; unnecessary given ₹98 Cr surplus
      </>
    ),
  }),
  dividend: (v) => ({
    tone: 'neg',
    node: (
      <>
        Buffer falls to <b>{31 - Math.round((v / 8) * 6)}%</b> — breaches the 28% floor in Week 3
      </>
    ),
  }),
};
