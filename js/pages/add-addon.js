document.addEventListener('DOMContentLoaded', () => {
    initFormValidation('#addonForm', 'addon', (event) => {
        showYStatusPopup('تم حفظ الإضافة بنجاح');
        setTimeout(() => window.location.href = '../addons/index.html', 1500);
    });
});
