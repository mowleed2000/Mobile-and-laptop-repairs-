(function () {
    'use strict';

    var whatsappNumber = '447448885755';

    function labelWhatsAppButtons() {
        document.querySelectorAll('form.enquiry-form button[type="submit"]').forEach(function (button) {
            button.innerHTML = '<i class="fa-brands fa-whatsapp"></i> Continue in WhatsApp';
        });
    }

    function fieldLabel(field) {
        if (field.labels && field.labels.length) {
            return field.labels[0].textContent.trim().replace(/\s+/g, ' ');
        }
        if (field.id) {
            var explicitLabel = document.querySelector('label[for="' + field.id + '"]');
            if (explicitLabel) return explicitLabel.textContent.trim().replace(/\s+/g, ' ');
        }
        var nearbyLabel = field.parentElement && field.parentElement.querySelector('label');
        if (nearbyLabel) return nearbyLabel.textContent.trim().replace(/\s+/g, ' ');
        var key = field.name || field.id || 'Details';
        return key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, function (first) { return first.toUpperCase(); });
    }

    function handleEnquiry(event) {
        var form = event.target;
        if (!form || !form.matches('form.enquiry-form')) return;

        event.preventDefault();
        event.stopImmediatePropagation();

        var lines = ['Hello, I would like to make an enquiry.'];
        var subject = form.querySelector('input[name="subject"]');
        if (subject && subject.value.trim()) lines.push('Enquiry: ' + subject.value.trim());

        Array.prototype.forEach.call(form.elements, function (field) {
            if (!field.name && !field.id) return;
            if (field.name === 'access_key' || field.name === 'subject' || field.disabled || field.type === 'submit' || field.type === 'button') return;
            if ((field.type === 'radio' || field.type === 'checkbox') && !field.checked) return;
            if (!String(field.value || '').trim()) return;

            lines.push(fieldLabel(field) + ': ' + String(field.value).trim());
        });

        var url = 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(lines.join('\n'));
        window.open(url, '_blank', 'noopener,noreferrer');
    }

    labelWhatsAppButtons();
    document.addEventListener('DOMContentLoaded', labelWhatsAppButtons, { once: true });
    document.addEventListener('submit', handleEnquiry, true);
    window.handleEnquiry = handleEnquiry;
})();

