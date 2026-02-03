document.addEventListener('DOMContentLoaded', () => {
    initFormValidation('#websiteForm', 'website', (event) => {
        showYStatusPopup('تم إنشاء الموقع بنجاح');
        setTimeout(() => window.location.href = '../websites/index.html', 1500);
    });
});