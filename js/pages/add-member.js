document.addEventListener('DOMContentLoaded', () => {
    initFormValidation('#addMemberForm', 'member', (event) => {
        showYStatusPopup('تم إضافة العضو بنجاح');

        setTimeout(() => window.location.href = '../members/index.html', 1500);
    });
});