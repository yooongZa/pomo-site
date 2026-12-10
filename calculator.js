// Round cumulative pours so the three displayed amounts add up to the total.
(() => {
  const calculator = document.getElementById('calculator');
  const recipe = calculator.querySelector('select');
  const dose = calculator.querySelector('input');
  const output = calculator.querySelector('output');
  const error = document.getElementById('dose-error');
  const fields = output.querySelectorAll('[data-value]');
  function update() {
    const grams = dose.valueAsNumber;
    const valid = Number.isFinite(grams) && dose.validity.valid;
    dose.setAttribute('aria-invalid', String(!valid));
    error.hidden = valid;
    output.hidden = !valid;
    if (!valid) return;
    const { coffee, water, first, second, temp } = recipe.selectedOptions[0].dataset;
    const scale = amount => Math.round(grams * amount / Number(coffee));
    const total = scale(water);
    const bloom = scale(first);
    const afterSecond = scale(Number(first) + Number(second));
    const values = {
      total, temp, bloom, pour1: afterSecond - bloom, pour2: total - afterSecond,
      ratio: (Number(water) / Number(coffee)).toFixed(2),
    };
    for (const field of fields) field.textContent = values[field.dataset.value];
  }
  dose.addEventListener('input', update);
  recipe.addEventListener('change', () => {
    dose.value = recipe.selectedOptions[0].dataset.coffee;
    update();
  });
  window.addEventListener('pageshow', update);
  update();
})();
