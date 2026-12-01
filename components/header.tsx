'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navigation } from '../lib/studio';
import { Brand } from './brand';

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    const desktop = window.matchMedia('(min-width: 841px)');
    function closeOnDesktop() {
      if (desktop.matches) setOpen(false);
    }
    document.addEventListener('keydown', dismissOnEscape);
    document.addEventListener('pointerdown', dismissOutside);
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      document.removeEventListener('keydown', dismissOnEscape);
      document.removeEventListener('pointerdown', dismissOutside);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [open]);

  function followSection(event: React.MouseEvent<HTMLAnchorElement>) {
    const target = document.getElementById(event.currentTarget.hash.slice(1));
    setOpen(false);
    target?.focus({ preventScroll: true });
  }

  return (
    <header className="site-header" ref={header}>
      <div className="container header-inner">
        <div onClick={() => setOpen(false)}><Brand /></div>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="button button-outline desktop-quote" href="#contato">Solicitar orçamento</a>
        <button
          type="button"
          ref={toggle}
          className="menu-toggle"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(previous => !previous)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Navegação móvel" hidden={!open}>
          {navigation.map(item => <a key={item.href} href={item.href} onClick={followSection}>{item.label}</a>)}
          <a className="button button-primary" href="#contato" onClick={followSection}>Solicitar orçamento</a>
        </nav>
      </div>
    </header>
  );
}
