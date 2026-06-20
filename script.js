document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('bookingForm');
  const durationInput = document.getElementById('duration');
  const totalAmountDisplay = document.getElementById('totalAmount');

  // Минимальная дата
  const dateInput = document.getElementById('bookingDate');
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
  dateInput.value = today;

  function calculateTotal() {
    // Цена тарифа
    const selectedTariff = form.querySelector('input[name="tariff"]:checked');
    const tariffPrice = parseFloat(selectedTariff.dataset.price) || 0;

    // Часы
    let duration = parseInt(durationInput.value) || 1;
    if (duration < 1) duration = 1;

    // Опции
    let addonsPrice = 0;
    const selectedAddons = form.querySelectorAll('input[name="addons"]:checked');
    selectedAddons.forEach(addon => {
      addonsPrice += parseFloat(addon.dataset.price) || 0;
    });

    // Итого
    const total = (tariffPrice * duration) + addonsPrice;
    totalAmountDisplay.textContent = `${total.toLocaleString('ru-RU')} ₽`;
  }

  form.addEventListener('input', calculateTotal);
  calculateTotal();
});
