document.addEventListener('DOMContentLoaded', () => {
    const saveBtn = document.getElementById('saveSettingsBtn');
    const cancelBtn = document.getElementById('cancelSettingsBtn');

    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            if (window.showYStatusPopup) showYStatusPopup('تم إلغاء التغييرات');
        });
    }

    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            let isValid = true;
            let firstErrorInput = null;

            const validateField = (id, minVal = 0) => {
                const input = document.getElementById(id);
                if (!input) return true;

                const val = input.value.trim();
                const numVal = parseInt(val);

                input.style.borderColor = '';

                if (val === '' || isNaN(numVal) || numVal < minVal) {
                    input.style.borderColor = 'var(--y-color-danger)';
                    if (!firstErrorInput) firstErrorInput = input;
                    return false;
                }
                return true;
            };

            isValid &= validateField('defaultSubscriptionDays', 1);
            isValid &= validateField('gracePeriodDays', 0);
            isValid &= validateField('invoicePaymentDays', 1);
            isValid &= validateField('maxStoresPerUser', 1);

            if (isValid) {
                if (window.showYStatusPopup) showYStatusPopup('تم حفظ إعدادات النظام بنجاح');
            } else {
                if (firstErrorInput) firstErrorInput.focus();
                alert('يرجى التأكد من إدخال أرقام صحيحة في جميع الحقول المطلوبة');
            }
        });
    }
});