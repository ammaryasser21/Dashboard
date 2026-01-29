/**
 * Yamamah Dashboard Validation Utility
 * Powered by Just-Validate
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

window.initFormValidation = function(form, rules, onSuccess) {
    if (!window.JustValidate) {
        console.error('JustValidate library not loaded');
        return;
    }

    const validator = new JustValidate(form, validationConfig);

    rules.forEach(rule => {
        validator.addField(rule.selector, rule.rules, rule.config);
    });

    if (onSuccess) {
        validator.onSuccess(onSuccess);
    }

    return validator;
};

const messages = {
    required: 'هذا الحقل مطلوب',
    email: 'البريد الإلكتروني غير صحيح',
    number: 'يجب أن يكون رقماً',
    minLength: (min) => `يجب أن يكون على الأقل ${min} حروف`,
    maxLength: (max) => `يجب أن لا يتجاوز ${max} حروف`,
    url: 'رابط غير صحيح',
};

window.validationRules = {
    required: {
        rule: 'required',
        errorMessage: messages.required,
    },
    email: {
        rule: 'email',
        errorMessage: messages.email,
    },
    number: {
        rule: 'number',
        errorMessage: messages.number,
    },
    url: {
        rule: 'customRegexp',
        value: /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i,
        errorMessage: messages.url,
    },
    minLength: (min) => ({
        rule: 'minLength',
        value: min,
        errorMessage: messages.minLength(min),
    }),
    maxLength: (max) => ({
        rule: 'maxLength',
        value: max,
        errorMessage: messages.maxLength(max),
    }),
    minFilesCount: (count, message) => ({
        rule: 'minFilesCount',
        value: count,
        errorMessage: message || `يرجى اختيار على الأقل ${count} ملفات`,
    }),
};
