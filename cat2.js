document.addEventListener('DOMContentLoaded', function() {
    const calculateBtn = document.getElementById('calculateBtn');
    const deleteBtn = document.getElementById('deleteBtn');
    const durationInput = document.getElementById('duration');
    const pricePerDayInput = document.getElementById('pricePerDay');
    const totalAmountInput = document.getElementById('totalAmount');
    const form = document.getElementById('reservationForm');

    calculateBtn.addEventListener('click', function() {
        const duration = parseFloat(durationInput.value);
        const pricePerDay = parseFloat(pricePerDayInput.value);

        if (isNaN(duration) || isNaN(pricePerDay)) {
            alert('Please enter valid numbers for duration and price per day.');
            return;
        }

        const total = duration * pricePerDay;
        totalAmountInput.value = total.toFixed(2);
    });

    deleteBtn.addEventListener('click', function() {
        form.reset();
        totalAmountInput.value = '';
    });
});
