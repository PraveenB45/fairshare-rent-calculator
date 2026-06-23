document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('calculator-form');
    
    // Inputs
    const rentInput = document.getElementById('rent');
    const foodInput = document.getElementById('food');
    const electricitySpentInput = document.getElementById('electricity-spent');
    const chargePerUnitInput = document.getElementById('charge-per-unit');
    const personsInput = document.getElementById('persons');
    
    // Results DOM
    const placeholderState = document.getElementById('placeholder-state');
    const resultsState = document.getElementById('results-state');
    
    const valPerPerson = document.getElementById('val-per-person');
    const valRoommatesCount = document.getElementById('val-roommates-count');
    
    const barRent = document.getElementById('bar-rent');
    const barFood = document.getElementById('bar-food');
    const barElectricity = document.getElementById('bar-electricity');
    
    const pctRent = document.getElementById('pct-rent');
    const pctFood = document.getElementById('pct-food');
    const pctElectricity = document.getElementById('pct-electricity');
    
    const totalRentCost = document.getElementById('total-rent-cost');
    const rentSub = document.getElementById('rent-sub');
    
    const totalFoodCost = document.getElementById('total-food-cost');
    const foodSub = document.getElementById('food-sub');
    
    const totalElectricityCost = document.getElementById('total-electricity-cost');
    const electricitySub = document.getElementById('electricity-sub');
    
    const grandTotalCost = document.getElementById('grand-total-cost');
    
    // Calculate and update function
    const calculateExpenses = () => {
        // Parse values (defaulting to 0 if empty/invalid)
        const rent = parseFloat(rentInput.value) || 0;
        const food = parseFloat(foodInput.value) || 0;
        const electricitySpent = parseFloat(electricitySpentInput.value) || 0;
        const chargePerUnit = parseFloat(chargePerUnitInput.value) || 0;
        const persons = parseInt(personsInput.value) || 1;
        
        // Prevent negative values or invalid persons count in calculation
        if (rent < 0 || food < 0 || electricitySpent < 0 || chargePerUnit < 0) {
            return; // Don't calculate if there are negative numbers
        }
        if (persons < 1) {
            return;
        }

        // Logic
        const totalElectricity = electricitySpent * chargePerUnit;
        const grandTotal = rent + food + totalElectricity;
        const perPerson = grandTotal / persons;
        
        // Detailed individual shares
        const rentShare = rent / persons;
        const foodShare = food / persons;
        const elecShare = totalElectricity / persons;
        
        // Calculate percentages for the progress bar
        let rentPct = 0;
        let foodPct = 0;
        let elecPct = 0;
        
        if (grandTotal > 0) {
            rentPct = (rent / grandTotal) * 100;
            foodPct = (food / grandTotal) * 100;
            elecPct = (totalElectricity / grandTotal) * 100;
        } else {
            // Equal division if grand total is zero
            rentPct = 33.33;
            foodPct = 33.33;
            elecPct = 33.34;
        }
        
        // Update DOM
        valPerPerson.textContent = perPerson.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        valRoommatesCount.textContent = persons;
        
        // Update Ratio Bar styles
        barRent.style.width = `${rentPct}%`;
        barFood.style.width = `${foodPct}%`;
        barElectricity.style.width = `${elecPct}%`;
        
        // Update Ratio Bar labels
        pctRent.textContent = `${Math.round(rentPct)}%`;
        pctFood.textContent = `${Math.round(foodPct)}%`;
        pctElectricity.textContent = `${Math.round(elecPct)}%`;
        
        // Update Detailed list
        totalRentCost.textContent = `$${rent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        rentSub.textContent = `Each pays: $${rentShare.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        
        totalFoodCost.textContent = `$${food.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        foodSub.textContent = `Each pays: $${foodShare.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        
        totalElectricityCost.textContent = `$${totalElectricity.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        electricitySub.textContent = `${electricitySpent} units @ $${chargePerUnit.toFixed(2)}/unit (Each pays: $${elecShare.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })})`;
        
        grandTotalCost.textContent = `$${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        
        // Transitions
        if (placeholderState.style.display !== 'none') {
            placeholderState.style.display = 'none';
            resultsState.classList.remove('hidden');
        }
    };
    
    // Listen to form submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validate inputs before running
        let isValid = true;
        
        // Check roommates (must be >= 1)
        const persons = parseInt(personsInput.value);
        if (isNaN(persons) || persons < 1) {
            shakeElement(personsInput);
            isValid = false;
        }
        
        // Validate positive numbers
        [rentInput, foodInput, electricitySpentInput, chargePerUnitInput].forEach(input => {
            const val = parseFloat(input.value);
            if (val < 0) {
                shakeElement(input);
                isValid = false;
            }
        });
        
        if (isValid) {
            calculateExpenses();
        }
    });

    // Support real-time calculation as user types once the first calculation has run
    const inputs = [rentInput, foodInput, electricitySpentInput, chargePerUnitInput, personsInput];
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            // Only update dynamically if results are already visible
            if (!resultsState.classList.contains('hidden')) {
                const rent = parseFloat(rentInput.value);
                const food = parseFloat(foodInput.value);
                const elecSpent = parseFloat(electricitySpentInput.value);
                const rate = parseFloat(chargePerUnitInput.value);
                const roommates = parseInt(personsInput.value);

                // Quick validate to prevent flickering bad results
                if (rent >= 0 && food >= 0 && elecSpent >= 0 && rate >= 0 && roommates >= 1) {
                    calculateExpenses();
                }
            }
        });
    });
    
    // Visual Shake Feedback for error cases
    function shakeElement(element) {
        element.style.animation = 'none';
        element.offsetHeight; // trigger reflow
        element.style.animation = 'shake 0.4s ease';
        element.focus();
        
        // Temporary red glow border
        element.style.borderColor = '#ef4444';
        setTimeout(() => {
            element.style.borderColor = '';
            element.style.animation = '';
        }, 400);
    }
});

// Inject keyframes style programmatically for shake animation
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%, 60% { transform: translateX(-6px); }
    40%, 80% { transform: translateX(6px); }
}
`;
document.head.appendChild(styleSheet);
