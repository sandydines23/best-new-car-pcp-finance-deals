// ---- PCP monthly payment calculator (illustrative estimate only) ----
(function () {
  const price = document.getElementById('calc-price');
  const deposit = document.getElementById('calc-deposit');
  const gmfv = document.getElementById('calc-gmfv');
  const apr = document.getElementById('calc-apr');
  const term = document.getElementById('calc-term');
  const termValue = document.getElementById('calc-term-value');

  const outMonthly = document.getElementById('calc-monthly');
  const outFinanced = document.getElementById('calc-financed');
  const outInterest = document.getElementById('calc-interest');
  const outTotalReturn = document.getElementById('calc-total-return');
  const outTotalOwn = document.getElementById('calc-total-own');

  if (!price || !deposit || !gmfv || !apr || !term) return;

  const gbp = (n) => '£' + Math.round(n).toLocaleString('en-GB');

  function calculate() {
    const p = Math.max(0, parseFloat(price.value) || 0);
    const d = Math.max(0, Math.min(parseFloat(deposit.value) || 0, p));
    const g = Math.max(0, Math.min(parseFloat(gmfv.value) || 0, p - d));
    const annualRate = Math.max(0, parseFloat(apr.value) || 0) / 100;
    const months = parseInt(term.value, 10) || 36;

    termValue.textContent = months;

    const financed = p - d;
    const amortBase = Math.max(0, financed - g);
    const monthlyRate = annualRate / 12;

    let amortPayment;
    if (monthlyRate === 0) {
      amortPayment = amortBase / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      amortPayment = (amortBase * monthlyRate * factor) / (factor - 1);
    }

    // PCP payments also cover interest on the GMFV portion held over the term
    const gmfvInterest = g * monthlyRate;
    const monthlyPayment = amortPayment + gmfvInterest;

    const totalReturn = monthlyPayment * months + d;
    const totalOwn = totalReturn + g;
    const totalInterest = totalOwn - p;

    outMonthly.textContent = gbp(monthlyPayment);
    outFinanced.textContent = gbp(financed);
    outInterest.textContent = gbp(Math.max(0, totalInterest));
    outTotalReturn.textContent = gbp(totalReturn);
    outTotalOwn.textContent = gbp(totalOwn);
  }

  [price, deposit, gmfv, apr, term].forEach((el) => {
    el.addEventListener('input', calculate);
  });
  calculate();
})();

// ---- Comparison table filter pills (if present) ----
(function () {
  const buttons = document.querySelectorAll('.filter-bar button');
  const rows = document.querySelectorAll('.deals-table tbody tr');
  if (!buttons.length || !rows.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const filter = btn.dataset.filter;
      rows.forEach((row) => {
        const cats = (row.dataset.category || '').split(' ');
        row.style.display = filter === 'all' || cats.includes(filter) ? '' : 'none';
      });
    });
  });
})();
