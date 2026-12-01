'use client';

import type { FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { contactUrl, projectTypes, quoteMessage, whatsAppUrl } from '../lib/studio';

export function QuoteForm() {
  function openWhatsApp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = form.elements.namedItem('nome') as HTMLInputElement;
    const brief = form.elements.namedItem('projeto') as HTMLTextAreaElement;
    name.setCustomValidity(name.value.trim() ? '' : 'Informe seu nome.');
    brief.setCustomValidity(brief.value.trim() ? '' : 'Conte um pouco sobre seu projeto.');
    if (form.reportValidity()) window.location.assign(whatsAppUrl(quoteMessage(fields)));
  }

  return (
    <>
      <noscript>
        <style>{'.quote-form{display:none}'}</style>
        <p className="quote-form-fallback"><a className="button button-primary" href={contactUrl}>Solicitar orçamento no WhatsApp</a></p>
      </noscript>
      <form className="quote-form" method="post" aria-label="Formulário de orçamento" onSubmit={openWhatsApp}>
        <div className="form-pair">
          <label className="form-field">
            <span>Seu nome</span>
            <input name="nome" autoComplete="name" placeholder="Como podemos chamar você?" maxLength={90} required onInput={event => event.currentTarget.setCustomValidity('')} />
          </label>
          <label className="form-field">
            <span>Empresa <span className="optional">(opcional)</span></span>
            <input name="empresa" autoComplete="organization" placeholder="Nome da empresa" maxLength={100} />
          </label>
        </div>
        <label className="form-field select-field">
          <span>Tipo de projeto</span>
          <select name="tipo" defaultValue="" required>
            <option value="" disabled>Selecione uma opção</option>
            {projectTypes.map(type => <option key={type}>{type}</option>)}
          </select>
        </label>
        <label className="form-field">
          <span>Conte um pouco sobre o projeto</span>
          <textarea name="projeto" placeholder="O que seu site precisa fazer?" rows={4} maxLength={900} required onInput={event => event.currentTarget.setCustomValidity('')} />
        </label>
        <button className="button button-primary form-submit" type="submit"><MessageCircle size={19} aria-hidden="true" /> Enviar pelo WhatsApp</button>
        <small className="form-note">O WhatsApp abre com a mensagem pronta para você revisar e enviar.</small>
      </form>
    </>
  );
}
