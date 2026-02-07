/**
 * Yamamah Dashboard Validation Engine
 * -----------------------------------
 * - Auto-loads JustValidate library
 * - Contains central Schemas for all forms
 * - Handles custom dropdowns automatically
 */

const validationConfig = {
    errorFieldCssClass: 'is-invalid',
    errorLabelCssClass: 'validation-error-label',
    errorLabelStyle: {
        color: 'var(--y-color-danger)',
        fontSize: 'var(--font-xs)',
        marginTop: 'var(--y-space-4)',
        textAlign: 'right',
        display: 'block'
    },
};

// --- 1. Auto-Load Library ---
function loadJustValidateLib(callback) {
    if (window.JustValidate) {
        callback();
        return;
    }
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/just-validate@latest/dist/just-validate.production.min.js';
    script.onload = callback;
    script.onerror = () => console.error('Error loading JustValidate library');
    document.head.appendChild(script);
}

// --- 2. Common Rules ---
const msg = {
    required: 'هذا الحقل مطلوب',
    email: 'البريد الإلكتروني غير صحيح',
    number: 'يجب أن يكون رقماً صحيحاً',
    url: 'الرابط غير صحيح',
};

window.validationRules = {
    required: { rule: 'required', errorMessage: msg.required },
    email: { rule: 'email', errorMessage: msg.email },
    emailEnglishOnly: {
        rule: 'customRegexp',
        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        errorMessage: 'يجب أن يحتوي البريد الإلكتروني على أحرف إنجليزية فقط'
    },
    strongPassword: {
        rule: 'customRegexp',
        value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        errorMessage: 'كلمة المرور يجب أن تحتوي على حرف كبير وحرف صغير ورقم ورمز على الأقل'
    },
    number: { rule: 'number', errorMessage: msg.number },
    url: {
        rule: 'customRegexp',
        value: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
        errorMessage: msg.url
    },
    saudiMobile: {
        rule: 'customRegexp',
        value: /^(009665|9665|\+9665|05|5)([0-9]{8})$/,
        errorMessage: 'رقم الجوال غير صحيح'
    }
};

// --- 3. Central Schemas (المخططات الموحدة) ---
window.formSchemas = {
    //  تسجيل الدخول
    login: [
        { selector: '#email', rules: [window.validationRules.required, window.validationRules.email] },
        { selector: '#password', rules: [window.validationRules.required] }
    ],
    //  تعديل مستخدم
    user: [
        { selector: '#userName', rules: [window.validationRules.required] },
        { selector: '#userEmail', rules: [window.validationRules.required, window.validationRules.emailEnglishOnly] },
        { selector: '#userPass', rules: [window.validationRules.required, window.validationRules.strongPassword] },
        { selector: '#userRole', rules: [window.validationRules.required] }
    ],
    //  تعديل عضو
    member: [
        { selector: '#fullName', rules: [window.validationRules.required] },
        { selector: '#email', rules: [window.validationRules.required, window.validationRules.email] },
        { selector: '#mobile', rules: [window.validationRules.required, window.validationRules.saudiMobile] },
        { selector: '#accountType', rules: [window.validationRules.required] }
    ],
    //  تعديل قالب
    template: [
        { selector: '#templateName', rules: [window.validationRules.required] },
        { selector: '#templateDesc', rules: [window.validationRules.required] },
        { selector: '#templateCategory', rules: [window.validationRules.required] },
        { selector: '#templatePriceMonth', rules: [window.validationRules.required, window.validationRules.number] },
        { selector: '#templatePriceYear', rules: [window.validationRules.required, window.validationRules.number] },
        { selector: '#templateVersion', rules: [window.validationRules.required] },
        { selector: '#previewUrl', rules: [window.validationRules.required, window.validationRules.url] }
    ],
    //  (Addon)
    addon: [
        { selector: '#addonName', rules: [window.validationRules.required] },
        { selector: '#addonDesc', rules: [window.validationRules.required] },
        { selector: '#addonPrice', rules: [window.validationRules.required, window.validationRules.number] },
        { selector: '#addonCategory', rules: [window.validationRules.required] }
    ],
    //  تعديل موقع
    website: [
        { selector: '#siteName', rules: [window.validationRules.required] },
        // تم الاكتفاء بـ required لأن الحقل هو subdomain وليس رابط كامل
        { selector: '#siteDomain', rules: [window.validationRules.required] },

        // تم تعليق هذه الحقول لأنها غير موجودة في HTML صفحة الإضافة حالياً
        // { selector: '#ownerName', rules: [window.validationRules.required] },
        // { selector: '#ownerEmail', rules: [window.validationRules.required, window.validationRules.email] }
    ]
};

// --- 4. Main Init Function ---
window.initFormValidation = function (formSelector, schemaNameOrRules, onSuccess) {
    loadJustValidateLib(() => {
        const form = document.querySelector(formSelector);
        if (!form) return;

        const validator = new JustValidate(formSelector, validationConfig);

        let rulesToApply = [];
        if (typeof schemaNameOrRules === 'string') {
            rulesToApply = window.formSchemas[schemaNameOrRules] || [];
        } else {
            rulesToApply = schemaNameOrRules;
        }

        rulesToApply.forEach(item => {
            const field = document.querySelector(item.selector);
            if (field) {
                validator.addField(item.selector, item.rules, item.config);
            }
        });

        if (onSuccess) validator.onSuccess(onSuccess);

        validator.onFail((fields) => {
            const firstErrorField = Object.keys(fields)[0];
            if (firstErrorField) {
                const element = document.querySelector(firstErrorField);
                if (element) {
                    const container = element.closest('.form-field') || element;
                    container.scrollIntoView({ behavior: 'smooth', block: 'center' });

                    setTimeout(() => {
                        if (element.type !== 'hidden') {
                            element.focus();
                        } else {
                            const dropdown = element.closest('.form-field')?.querySelector('.dropdown-trigger');
                            if (dropdown) dropdown.focus();
                        }
                    }, 500);
                }
            }
        });

        form.querySelectorAll('.custom-dropdown').forEach(dropdown => {
            const input = dropdown.parentElement.querySelector('input[type="hidden"]');
            if (input) {
                const options = dropdown.querySelectorAll('.dropdown-options li');
                options.forEach(opt => {
                    opt.addEventListener('click', () => {
                        input.value = opt.getAttribute('data-value');
                        // إعادة التحقق يدوياً عند اختيار قيمة من القائمة
                        validator.revalidateField('#' + input.id);

                        const trigger = dropdown.querySelector('.dropdown-trigger span');
                        if (trigger) trigger.textContent = opt.textContent;
                    });
                });
            }
        });
    });
};