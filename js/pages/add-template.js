document.addEventListener('DOMContentLoaded', () => {
    initFormValidation('#templateForm', 'template', (event) => {
        // const formData = new FormData(event.target);
        showYStatusPopup('تم حفظ القالب بنجاح');

        setTimeout(() => window.location.href = '../templates/index.html', 1500);
    });
});