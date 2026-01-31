
document.addEventListener('DOMContentLoaded', function () {
    const selectAllCheckboxes = document.querySelectorAll('[id^="selectAll"]');

    selectAllCheckboxes.forEach(selectAllCheckbox => {
        if (!selectAllCheckbox) return;


        const container = selectAllCheckbox.closest('table') || selectAllCheckbox.closest('.white-card');
        if (!container) return;


        const getRowCheckboxes = () => {
            if (container.tagName === 'TABLE') {
                return container.querySelectorAll('tbody .custom-checkbox');
            }

            return Array.from(container.querySelectorAll('.custom-checkbox')).filter(cb => cb !== selectAllCheckbox);
        };


        selectAllCheckbox.addEventListener('change', function () {
            const rowCheckboxes = getRowCheckboxes();
            const isChecked = this.checked;

            rowCheckboxes.forEach(checkbox => {
                checkbox.checked = isChecked;
            });
        });


        const updateSelectAllState = () => {
            const rowCheckboxes = getRowCheckboxes();
            const checkedCount = Array.from(rowCheckboxes).filter(cb => cb.checked).length;

            if (checkedCount === 0) {
                selectAllCheckbox.checked = false;
                selectAllCheckbox.indeterminate = false;
            } else if (checkedCount === rowCheckboxes.length) {
                selectAllCheckbox.checked = true;
                selectAllCheckbox.indeterminate = false;
            } else {
                selectAllCheckbox.checked = false;
                selectAllCheckbox.indeterminate = true;
            }
        };


        const rowCheckboxes = getRowCheckboxes();
        rowCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', updateSelectAllState);
        });
    });
});
