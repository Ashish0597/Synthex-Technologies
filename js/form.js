/* Shared by the Home form and the Contact form (same fields -> one EmailJS template).
   Template variables: {{from_name}} {{company}} {{reply_to}} {{interest}} {{message}} {{source_page}} {{subject}} */
async function sendInquiry(form, toast) {
  const g = (id) => ((form.querySelector('#' + id) || {}).value || '').trim();
  const data = { name: g('fullNameInput'), company: g('companyNameInput'), email: g('emailInput'), interest: g('interestSelect'), message: g('messageInput') };
  if (!data.name || !/^\S+@\S+\.\S+$/.test(data.email)) { toast('Please enter your name and a valid email address.'); return false; }
  const hp = form.querySelector('[name=_gotcha]'); if (hp && hp.value) return true;
  const C = window.SYNTHEX_CONFIG || {}, E = C.emailjs || {};
  const subject = 'Website enquiry — ' + (data.interest || 'General');
  const source = /contact\.html$/.test(location.pathname) ? 'Contact page' : 'Home page';
  if (E.serviceId && E.templateId && E.publicKey) {
    try {
      const r = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: E.serviceId, template_id: E.templateId, user_id: E.publicKey,
          template_params: { from_name: data.name, company: data.company || '-', reply_to: data.email, interest: data.interest || '-', message: data.message || '-', source_page: source, subject: subject }
        })
      });
      if (!r.ok) throw new Error(await r.text());
      return true;
    } catch (err) { toast('Could not send right now. Please email ' + C.toEmail); return false; }
  }
  const body = `Name: ${data.name}\nCompany: ${data.company}\nEmail: ${data.email}\nInterested in: ${data.interest}\n\n${data.message}`;
  window.location.href = `mailto:${C.toEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; return true;
}
function inquiryMessage() {
  const E = (window.SYNTHEX_CONFIG && window.SYNTHEX_CONFIG.emailjs) || {};
  return (E.serviceId && E.templateId && E.publicKey) ? 'Thank you! We will be in touch shortly.' : 'Opening your email app to send your message…';
}
