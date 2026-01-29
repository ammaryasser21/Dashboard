document.addEventListener('DOMContentLoaded', () => {
    const toggleTriggers = document.querySelectorAll('.toggle-trigger');
    toggleTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const targetId = trigger.getAttribute('data-target');
            const target = document.getElementById(targetId);
            
            if (target) {
                target.classList.toggle('is-open');
                trigger.classList.toggle('is-active');
            }
        });
    });

    const validator = initFormValidation('#paymentsForm', [], () => {
        showYStatusPopup('تم إرسال البيانات بنجاح');
    });

    if (!validator) return;

    validator.addField('#taxNumber', [
        { rule: 'required', errorMessage: 'الرقم الضريبي مطلوب' }
    ]);
    validator.addField('#personalEmail', [
        { rule: 'required', errorMessage: 'البريد الإلكتروني الشخصي مطلوب' },
        { rule: 'email', errorMessage: 'صيغة البريد الإلكتروني غير صحيحة' }
    ]);
    validator.addField('#technicalEmail', [
        { rule: 'required', errorMessage: 'البريد الإلكتروني التقني مطلوب' },
        { rule: 'email', errorMessage: 'صيغة البريد الإلكتروني غير صحيحة' }
    ]);
    validator.addField('#phoneNumber', [
        { rule: 'required', errorMessage: 'رقم الجوال مطلوب' },
        {
            rule: 'customRegexp',
            value: /^(009665|9665|\+9665|05|5)([0-9]{8})$/,
            errorMessage: 'رقم الجوال غير صحيح (يجب أن يبدأ بـ 05 أو 966)'
        }
    ]);
    validator.addField('#authorizedPhoneNumber', [
        { rule: 'required', errorMessage: 'رقم الجوال المفوض مطلوب' },
        {
            rule: 'customRegexp',
            value: /^(009665|9665|\+9665|05|5)([0-9]{8})$/,
            errorMessage: 'رقم الجوال غير صحيح (يجب أن يبدأ بـ 05 أو 966)'
        }
    ]);
    const nationalAddressFields = [
        { selector: '#national-address-building', rules: [{ rule: 'required', errorMessage: 'رقم المبنى و اسم الشارع مطلوب' }] },
        { selector: '#national-address-district', rules: [{ rule: 'required', errorMessage: 'اسم الحي مطلوب' }] },
        { selector: '#national-address-city', rules: [{ rule: 'required', errorMessage: 'اسم المدينة مطلوب' }] },
        { selector: '#national-address-postal', rules: [{ rule: 'required', errorMessage: 'الرمز البريدي مطلوب' }, { rule: 'number', errorMessage: 'يجب أن يكون رقماً' }] }
    ];

    const nationalAddressFileInput = document.getElementById('national-address');
    const nationalAddressWrapper = nationalAddressFileInput?.closest('[data-file-upload]');
    const nationalAddressRemoveBtn = nationalAddressWrapper?.querySelector('[data-file-remove]');
    
    const hasFileUploaded = () => {
        return nationalAddressFileInput && 
               nationalAddressFileInput.files && 
               nationalAddressFileInput.files.length > 0;
    };
    
    const hasAddressFieldsFilled = () => {
        const building = document.getElementById('national-address-building')?.value?.trim();
        const district = document.getElementById('national-address-district')?.value?.trim();
        const city = document.getElementById('national-address-city')?.value?.trim();
        const postal = document.getElementById('national-address-postal')?.value?.trim();
        return !!(building && district && city && postal);
    };
    
    const updateNationalAddressFieldsValidation = () => {
        const hasFile = hasFileUploaded();
        
        nationalAddressFields.forEach(({ selector, rules }) => {
            try {
                validator.removeField(selector);
            } catch (_) {
            }
            
            if (!hasFile) {
                validator.addField(selector, rules);
            }
        });
    };
    
    const updateNationalAddressFileValidation = () => {
        const hasFile = hasFileUploaded();
        const hasFields = hasAddressFieldsFilled();
        
        try {
            validator.removeField('#national-address');
        } catch (_) {
        }
        
        if (!hasFields) {
            validator.addField('#national-address', [
                validationRules.minFilesCount(1, 'يرجى إرفاق ملف العنوان الوطني أو ملء الحقول')
            ]);
        }
    };
    
    const updateNationalAddressValidation = () => {
        updateNationalAddressFieldsValidation();
        updateNationalAddressFileValidation();
    };

    updateNationalAddressValidation();

    if (nationalAddressRemoveBtn) {
        nationalAddressRemoveBtn.addEventListener('click', () => {
            setTimeout(() => {
                updateNationalAddressValidation();
            }, 100);
        });
    }
    
    validator.addField('#iban-number', [
        validationRules.minFilesCount(1, 'يرجى إرفاق ملف رقم الآيبان')
    ]);
    
    ['#national-address-building', '#national-address-district', '#national-address-city', '#national-address-postal'].forEach(selector => {
        const field = document.querySelector(selector);
        if (field) {
            field.addEventListener('input', () => {
                updateNationalAddressFileValidation();
            });
            field.addEventListener('blur', () => {
                updateNationalAddressFileValidation();
            });
        }
    });
    
    if (nationalAddressFileInput) {
        nationalAddressFileInput.addEventListener('change', () => {
            updateNationalAddressValidation();
        });
    }

    const fileFieldMap = {
        individual: ['#freelance-license'],
        institution: ['#commercial-reg-inst'],
        company: ['#commercial-reg-comp', '#articles-of-assoc']
    };

    const removeFileFields = () => {
        Object.values(fileFieldMap).flat().forEach((selector) => {
            try {
                validator.removeField(selector);
            } catch (_) {
                console.error(`Field ${selector} not found`);
            }
        });
    };

    const addFileFields = (type) => {
        const fields = fileFieldMap[type] || [];
        fields.forEach((selector) => {
            validator.addField(selector, [
                validationRules.minFilesCount(1, 'يرجى إرفاق الملف المطلوب')
            ]);
        });
    };

    const updateFileRules = () => {
        const selected = document.querySelector('input[name="entity_type"]:checked');
        const type = selected ? selected.value : 'individual';
        removeFileFields();
        addFileFields(type);
    };

    updateFileRules();
    document.querySelectorAll('input[name="entity_type"]').forEach((input) => {
        input.addEventListener('change', updateFileRules);
    });
});
