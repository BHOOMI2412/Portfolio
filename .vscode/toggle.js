document.addEventListener('DOMContentLoaded', () => {
    const toggleDropdownBtn = document.getElementById('toggleDropdownBtn');
    const myDropdown = document.getElementById('myDropdown');
    const input1 = document.getElementById('input1');
    const input2 = document.getElementById('input2');
    const saveBtn = document.getElementById('saveBtn');

    // Load saved values from local storage on page load
    const savedInput1 = localStorage.getItem('dropdownInput1');
    const savedInput2 = localStorage.getItem('dropdownInput2');

    if (savedInput1) {
        input1.value = savedInput1;
    }
    if (savedInput2) {
        input2.value = savedInput2;
    }

    // Toggle dropdown visibility
    toggleDropdownBtn.addEventListener('click', () => {
        myDropdown.classList.toggle('show');
    });

    // Save input values to local storage
    saveBtn.addEventListener('click', () => {
        localStorage.setItem('dropdownInput1', input1.value);
        localStorage.setItem('dropdownInput2', input2.value);
        alert('Values saved to local storage!');
    });
});