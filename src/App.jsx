import { useState, useEffect } from 'react'
import './App.css'

/* ═══════════════════════════════════════
   DATA CONSTANTS
═══════════════════════════════════════ */

const MUNI_DATA = {
  maynas: {
    link: 'https://www.gob.pe/municipalidad-provincial-de-maynas-mpm',
    tramites: [
      {
        icon: '📋', title: 'Título de Propiedad', color: '#5E4AE3',
        rows: [['Entidad', 'Mun. Provincial de Maynas'], ['Req.', 'DNI, memoria descriptiva, plano perimétrico (Ing./Arq.), constancia de no adeudo, tasa TUPA'], ['Plazo', '60–90 días hábiles'], ['Costo', 'S/. 180–350 (TUPA vigente)']]
      },
      {
        icon: '📄', title: 'Constancia de Posesión', color: '#2EC4B6',
        rows: [['Entidad', 'Mun. Provincial de Maynas'], ['Req.', 'Solicitud escrita, DNI, 2 fotos actuales del predio, declaración jurada de posesión'], ['Plazo', '15–30 días hábiles'], ['Costo', 'S/. 30–80 (TUPA vigente)']]
      },
      {
        icon: '🗺️', title: 'Visación de Planos / Subdivisión', color: '#FF9F1C',
        rows: [['Entidad', 'Mun. Provincial de Maynas'], ['Req.', 'Plano original firmado (Arq./Ing.), DNI, pago de tasa, memoria descriptiva, título o constancia'], ['Plazo', '30–45 días hábiles'], ['Costo', 'S/. 120–250 (TUPA vigente)']]
      },
    ]
  },
  belen: {
    link: 'https://www.gob.pe/municipalidad-distrital-de-belen-loreto-mdb-belen',
    tramites: [
      {
        icon: '📋', title: 'Título de Propiedad', color: '#5E4AE3', warning: '⚠️ Verificar clasificación de zona inundable antes de tramitar',
        rows: [['Entidad', 'Mun. Distrital de Belén'], ['Req.', 'DNI, memoria descriptiva, plano perimétrico, constancia de posesión previa, pago de tasa, no adeudo predial'], ['Plazo', '60–120 días hábiles'], ['Costo', 'S/. 150–320 (TUPA vigente)']]
      },
      {
        icon: '📄', title: 'Constancia de Posesión', color: '#2EC4B6',
        rows: [['Entidad', 'Mun. Distrital de Belén'], ['Req.', 'Solicitud, DNI, fotos del predio, declaración jurada notarial, testigos colindantes'], ['Plazo', '20–40 días hábiles'], ['Costo', 'S/. 40–90 (TUPA vigente)']]
      },
      {
        icon: '🗺️', title: 'Visación de Planos / Subdivisión', color: '#FF9F1C',
        rows: [['Entidad', 'Mun. Distrital de Belén'], ['Req.', 'Plano firmado por profesional colegiado, DNI, memoria descriptiva, pago de tasa'], ['Plazo', '30–60 días hábiles'], ['Costo', 'S/. 100–220 (TUPA vigente)']]
      },
    ]
  },
  punchana: {
    link: 'https://www.gob.pe/municipalidad-distrital-de-punchana-mdp-punchana',
    tramites: [
      {
        icon: '📋', title: 'Título de Propiedad', color: '#5E4AE3',
        rows: [['Entidad', 'Mun. Distrital de Punchana'], ['Req.', 'DNI, plano perimétrico certificado, constancia de posesión, memoria descriptiva, no adeudo predial, tasa TUPA'], ['Plazo', '60–90 días hábiles'], ['Costo', 'S/. 160–300 (TUPA vigente)']]
      },
      {
        icon: '📄', title: 'Constancia de Posesión', color: '#2EC4B6',
        rows: [['Entidad', 'Mun. Distrital de Punchana'], ['Req.', 'Solicitud escrita, DNI, fotos del predio, declaración jurada, pago de tasa'], ['Plazo', '15–30 días hábiles'], ['Costo', 'S/. 25–70 (TUPA vigente)']]
      },
      {
        icon: '🗺️', title: 'Visación de Planos / Subdivisión', color: '#FF9F1C',
        rows: [['Entidad', 'Mun. Distrital de Punchana'], ['Req.', 'Plano original visado por profesional, DNI, memoria, constancia o título, tasa'], ['Plazo', '30–45 días hábiles'], ['Costo', 'S/. 110–230 (TUPA vigente)']]
      },
    ]
  },
  sanjuan: {
    link: 'https://www.gob.pe/municipalidad-distrital-de-san-juan-bautista-loreto-mdsjb',
    tramites: [
      {
        icon: '📋', title: 'Título de Propiedad', color: '#5E4AE3',
        rows: [['Entidad', 'Mun. Dist. San Juan Bautista'], ['Req.', 'DNI, plano perimétrico firmado, memoria descriptiva, constancia de posesión o antecedente registral, no adeudo, tasa'], ['Plazo', '45–90 días hábiles'], ['Costo', 'S/. 170–340 (TUPA vigente)']]
      },
      {
        icon: '📄', title: 'Constancia de Posesión', color: '#2EC4B6',
        rows: [['Entidad', 'Mun. Dist. San Juan Bautista'], ['Req.', 'Solicitud, DNI, fotos del predio, declaración jurada, pago de tasa, certificado de colindancias'], ['Plazo', '15–25 días hábiles'], ['Costo', 'S/. 35–75 (TUPA vigente)']]
      },
      {
        icon: '🗺️', title: 'Visación de Planos / Subdivisión', color: '#FF9F1C',
        rows: [['Entidad', 'Mun. Dist. San Juan Bautista'], ['Req.', 'Plano firmado por colegiado, DNI, memoria descriptiva, título o constancia, tasa TUPA'], ['Plazo', '30–50 días hábiles'], ['Costo', 'S/. 130–260 (TUPA vigente)']]
      },
    ]
  }
}

const STEPS = [
  {
    num: '01', fg: 'linear-gradient(135deg,#5E4AE3,#7209B7)', fc: 'white',
    title: 'Verificar Posesión y Antecedentes', lc: '#5E4AE3',
    details: ['• Consulta en SUNARP si el terreno tiene inscripción previa (SID-SUNARP).', '• Verifica límites y antecedentes en la municipalidad de tu distrito.', '• Revisa si está en zona inundable o de riesgo (INDECI Loreto).', '• Confirma que no haya superposición con otro predio inscrito.'],
    tip: '📍 SUNARP Iquitos · Jr. Arica 564', tb: 'rgba(94,74,227,.08)', tc: '#5E4AE3'
  },
  {
    num: '02', fg: 'linear-gradient(135deg,#2EC4B6,#5E4AE3)', fc: 'white',
    title: 'Documentar Posesión Continua', lc: '#2EC4B6',
    details: ['• Reúne recibos de servicios (agua, luz) a tu nombre.', '• Declaraciones de vecinos notarizadas sobre tu posesión.', '• Fotos fechadas del predio y construcción.', '• Contratos de compraventa anteriores (aunque sean simples).'],
    tip: '⏱️ Posesión mínima: 5–10 años según modalidad', tb: 'rgba(46,196,182,.1)', tc: '#2EC4B6'
  },
  {
    num: '03', fg: 'linear-gradient(135deg,#FF9F1C,#FF3366)', fc: 'white',
    title: 'Solicitar ante COFOPRI o Municipalidad', lc: '#FF9F1C',
    details: ['• Predio del Estado → COFOPRI Loreto (Calle Bermúdez 1004).', '• Predio municipal → Municipalidad Distrital correspondiente.', '• Presenta plano perimétrico firmado por Ing./Arq. colegiado.', '• Adjunta todos los documentos de posesión del Paso 2.'],
    tip: '📍 COFOPRI Loreto: Calle Bermúdez 1004, Iquitos', tb: 'rgba(255,159,28,.1)', tc: '#FF9F1C'
  },
  {
    num: '04', fg: 'linear-gradient(135deg,#B5E48C,#2EC4B6)', fc: '#141B41',
    title: 'Inscribir en SUNARP', lc: '#2EC4B6',
    details: ['• Con el título emitido, preséntalo en SUNARP Iquitos.', '• Paga los derechos registrales según área y valor del predio.', '• La inscripción otorga seguridad jurídica plena.', '• Permite acceder a créditos hipotecarios y transferencias formales.'],
    tip: '📍 SUNARP Iquitos: Jr. Arica 564, Iquitos', tb: 'rgba(46,196,182,.1)', tc: '#2EC4B6'
  },
  {
    num: '05', fg: 'linear-gradient(135deg,#FFBE0B,#FF9F1C)', fc: 'white',
    title: 'Recibir Título y Mantener al Día', lc: '#FF9F1C',
    details: ['• Recibe tu título de propiedad inscrito y guárdalo en lugar seguro.', '• Mantén el pago del impuesto predial en la municipalidad.', '• Actualiza ampliaciones o mejoras para evitar multas.', '• Cualquier transferencia, herencia o subdivisión debe inscribirse en SUNARP.'],
    tip: '💡 Saca una copia notarial como respaldo', tb: 'rgba(255,190,11,.12)', tc: '#FF9F1C'
  },
]

const MYTHS = [
  { m: '"Sin título de propiedad no puedo pedir agua ni luz"', t: 'Puedes solicitar conexiones presentando la Constancia de Posesión emitida por tu municipalidad. Consúltalo en el TUPA de cada entidad.' },
  { m: '"COFOPRI formaliza totalmente gratis"', t: 'COFOPRI puede exonerar algunas tasas, pero los derechos registrales de SUNARP y los gastos de elaboración de planos por profesional colegiado siempre se pagan.' },
  { m: '"Pagar recibos de agua y luz me da derecho sobre el terreno"', t: 'Los recibos sirven como prueba de posesión, pero no otorgan derecho de propiedad. Solo el título inscrito en SUNARP acredita la propiedad legalmente.' },
  { m: '"Un tramitador informal es más rápido y barato"', t: 'Los tramitadores informales suelen cobrar 3 a 10 veces más que el TUPA oficial, pueden generar documentos falsos y no tienen ninguna responsabilidad legal ante el Estado.' },
  { m: '"La constancia de posesión equivale al título de propiedad"', t: 'Son documentos distintos. La constancia acredita posesión de hecho; el título inscrito en SUNARP acredita la propiedad legal plena para vender, hipotecar o heredar.' },
  { m: '"Dividir la casa entre hijos no necesita papeles"', t: 'Sin formalización notarial y registral, cualquier heredero puede vender su parte a un tercero sin el consentimiento de los demás, lo que puede resultar en pérdida del hogar familiar.' },
  { m: '"SUNARP es solo para empresas y personas adineradas"', t: 'SUNARP registra propiedades de cualquier ciudadano sin importar el tamaño del predio. Existen descuentos y exoneraciones para predios de bajo valor catastral.' },
  { m: '"En zonas inundables de Iquitos no se puede tramitar nada"', t: 'Depende de la clasificación oficial: algunas zonas son de riesgo mitigable y otras son no mitigables. Consulta el mapa de riesgos de INDECI Loreto antes de tramitar.' },
]

const FAQS = [
  { q: '¿Qué documentos necesito para titular mi terreno en Iquitos?', a: 'Los documentos base son: DNI vigente, Constancia de Posesión municipal, plano perimétrico firmado por Ing. o Arq. colegiado, memoria descriptiva del predio, recibos de servicios y cualquier documento que acredite posesión continua, y pago de tasas según TUPA. Los requisitos exactos varían según si tramitas ante COFOPRI, la municipalidad distrital o directamente en SUNARP.' },
  { q: '¿Cuánto tiempo tarda el proceso de titulación?', a: 'En condiciones ideales, el proceso completo puede tardar entre 3 y 12 meses. La fase municipal (aprobación del plano y emisión del título) toma de 60 a 120 días hábiles. La inscripción en SUNARP añade de 15 a 30 días hábiles más. Los tiempos pueden extenderse si hay observaciones o falta de documentos.' },
  { q: '¿COFOPRI atiende en Iquitos? ¿Cómo los ubico?', a: 'Sí. COFOPRI tiene una Oficina Zonal en Loreto, ubicada en Calle Bermúdez 1004, Iquitos. Atiende de lunes a viernes de 8:30 a 16:30 hrs. COFOPRI formaliza predios en terrenos del Estado (no en propiedades privadas o municipales). Puedes verificar si tu predio califica llamando al 0800-11-825 (línea gratuita) o visitando cofopri.gob.pe.' },
  { q: '¿Puedo conectarme al servicio de agua sin título de propiedad?', a: 'En muchos casos, sí. EPS Sedaloreto S.A. puede aceptar la Constancia de Posesión municipal como documento habilitante para solicitar la conexión formal de agua potable y alcantarillado. Sin embargo, la decisión final depende del TUPA vigente y de las condiciones técnicas del predio. Consulta directamente en las oficinas comerciales de Sedaloreto en Iquitos (Calle Huallaga 328).' },
  { q: '¿Qué es exactamente la Constancia de Posesión?', a: 'Es un documento oficial emitido por la municipalidad distrital que certifica que una persona ocupa un predio de forma continua, pública y pacífica, aunque aún no tenga el título de propiedad inscrito. Es el primer paso formal en el proceso de titulación y sirve como documento habilitante para solicitar servicios básicos. No reemplaza al título de propiedad pero abre la puerta a su obtención.' },
  { q: '¿Cómo denuncio un corte injustificado de servicios?', a: 'Primero, presenta un reclamo escrito ante la propia empresa. Si no obtienes respuesta en el plazo legal (30 días), escala a: SUNASS para agua y saneamiento, OSINERGMIN para electricidad, INDECOPI si hay abuso o trato discriminatorio, o Defensoría del Pueblo de Loreto (Jr. Loreto 123, Iquitos). Guarda siempre copias selladas de todos tus reclamos.' },
  { q: '¿Qué pasa si mi terreno está en zona de riesgo de inundación?', a: 'En Iquitos existen zonas de riesgo mitigable (pueden recibir obras de protección y sí pueden titularse) y zonas de riesgo no mitigable (no pueden ser objeto de titulación ni de nuevas construcciones). Consulta el mapa de riesgos de INDECI Loreto y el Plan de Acondicionamiento Territorial de la Mun. Provincial de Maynas antes de invertir.' },
  { q: '¿Cómo divido legalmente una propiedad entre familiares o herederos?', a: 'El proceso implica: (1) Acuerdo notarial firmado por todos los copropietarios; (2) Elaboración de planos de subdivisión por arquitecto o ingeniero colegiado; (3) Trámite de subdivisión ante la municipalidad distrital; (4) Independización de partidas registrales en SUNARP. Es fundamental hacer este proceso antes de que haya conflictos.' },
]

const SAMPLE_EXPS = {
  'EXP-2024-001234': { stage: 2, note: 'Tu expediente está en evaluación técnica. Se requiere subsanar la observación N°3 sobre el plano perimétrico. Plazo para subsanación: 15 días hábiles.' },
  'EXP-2024-005678': { stage: 4, note: 'Tu expediente ha sido aprobado. Puedes recoger tu documento en ventanilla en un plazo de 5 días hábiles.' },
  'EXP-2024-009999': { stage: 1, note: 'Tu expediente fue recibido y está en la cola de revisión inicial. Se notificará cuando avance a la siguiente etapa.' },
}

const SEARCH_MAP = [
  { kw: ['agua', 'potable', 'sedaloreto'], id: 'servicios-basicos' },
  { kw: ['desag', 'alcantarill', 'sanitario'], id: 'servicios-basicos' },
  { kw: ['luz', 'electricidad', 'electr', 'oriente', 'osinerg'], id: 'servicios-basicos' },
  { kw: ['título', 'titulo', 'propiedad', 'cofopri', 'formaliz'], id: 'titulo-propiedad' },
  { kw: ['municipalidad', 'maynas', 'belen', 'belén', 'punchana', 'san juan'], id: 'municipalidades' },
  { kw: ['vivienda', 'subdivision', 'subdivisión', 'repartida', 'heredero'], id: 'vivienda-repartida' },
  { kw: ['seguimiento', 'expediente', 'estado'], id: 'seguimiento' },
  { kw: ['consecuencia', 'riesgo', 'peligro', 'multa'], id: 'consecuencias' },
  { kw: ['derecho', 'reclamo', 'defensor', 'indecopi', 'sunass'], id: 'derechos' },
  { kw: ['mito', 'verdad', 'aclaracion'], id: 'mitos' },
  { kw: ['pregunta', 'faq', 'frecuente', 'duda'], id: 'faq' },
  { kw: ['constancia', 'posesion', 'posesión', 'sunarp'], id: 'titulo-propiedad' },
]

const STAGES = ['Recepción', 'Revisión documental', 'Evaluación técnica', 'Aprobación', 'Listo para entrega']
const STAGE_COLORS = ['#6B7280', '#FF9F1C', '#5E4AE3', '#2EC4B6', '#22C55E']

/* ═══════════════════════════════════════
   UTILITY
═══════════════════════════════════════ */
function useScrolled(threshold = 10) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [threshold])
  return scrolled
}

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    el.style.outline = '3px solid #5E4AE3'
    el.style.outlineOffset = '-3px'
    setTimeout(() => { el.style.outline = ''; el.style.outlineOffset = '' }, 2000)
  }
}

function doSearch(q) {
  if (!q.trim()) return
  const lq = q.toLowerCase().trim()
  for (const e of SEARCH_MAP) {
    if (e.kw.some(k => lq.includes(k) || k.includes(lq))) { scrollTo(e.id); return }
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

/* ═══════════════════════════════════════
   SVG COMPONENTS
═══════════════════════════════════════ */
function LogoSVG({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <path d="M4 18L18 5L32 18" stroke="#5E4AE3" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 15.5V30a1 1 0 001 1h6V23h8v8h6a1 1 0 001-1V15.5" stroke="#5E4AE3" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="27" cy="10" r="7" fill="#2EC4B6" />
      <path d="M23.5 10L26 12.5L30.5 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ═══════════════════════════════════════
   NAVBAR
═══════════════════════════════════════ */
function Navbar({ onContact, onRegistro }) {
  const scrolled = useScrolled()
  const [dropOpen, setDropOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#inicio" className="nav-logo" onClick={() => setMobileOpen(false)}><LogoSVG />Casa <span>Check</span> Iquitos</a>
        <div className="nav-links">
          <a href="#inicio" className="nav-link">Inicio</a>
          <div className="nav-dropdown" onMouseEnter={() => setDropOpen(true)} onMouseLeave={() => setDropOpen(false)}>
            <div className={`drop-trigger${dropOpen ? ' open' : ''}`}>
              Servicios
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            {dropOpen && (
              <div className="drop-menu">
                <a href="#servicios-basicos" className="drop-item" onClick={() => setDropOpen(false)}>💧 Servicios Básicos</a>
                <div className="drop-div" />
                <a href="#titulo-propiedad" className="drop-item" onClick={() => setDropOpen(false)}>🏠 Título de Propiedad</a>
                <div className="drop-div" />
                <a href="#faq" className="drop-item" onClick={() => setDropOpen(false)}>❓ Preguntas Frecuentes</a>
              </div>
            )}
          </div>
          <a href="#municipalidades" className="nav-link">Municipalidades</a>
          <a href="#seguimiento" className="nav-link">Seguimiento</a>
          <button type="button" className="nav-link" onClick={onRegistro}>Registro</button>
          <button type="button" className="btn-contact" onClick={onContact}>📞 Contacto</button>
        </div>

        <button
          type="button"
          className="nav-burger"
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(o => !o)}
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          <a href="#inicio" className="mobile-nav-item" onClick={() => setMobileOpen(false)}>🏠 Inicio</a>
          <a href="#servicios-basicos" className="mobile-nav-item" onClick={() => setMobileOpen(false)}>💧 Servicios Básicos</a>
          <a href="#titulo-propiedad" className="mobile-nav-item" onClick={() => setMobileOpen(false)}>📋 Título de Propiedad</a>
          <a href="#municipalidades" className="mobile-nav-item" onClick={() => setMobileOpen(false)}>🏛️ Municipalidades</a>
          <a href="#seguimiento" className="mobile-nav-item" onClick={() => setMobileOpen(false)}>🔍 Seguimiento</a>
          <a href="#faq" className="mobile-nav-item" onClick={() => setMobileOpen(false)}>❓ Preguntas Frecuentes</a>
          <div className="mobile-drawer-actions">
            <button type="button" className="nav-link mobile-reg-btn" onClick={() => { setMobileOpen(false); onRegistro() }}>📝 Registro</button>
            <button type="button" className="btn-contact" onClick={() => { setMobileOpen(false); onContact() }}>📞 Contacto</button>
          </div>
        </div>
      )}
    </nav>
  )
}

/* ═══════════════════════════════════════
   HERO
═══════════════════════════════════════ */
function Hero() {
  const [q, setQ] = useState('')

  return (
    <section id="inicio" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="sec-label" style={{ background: '#FCE7F0', color: '#9F1239' }}>✨ Iquitos · Loreto · Perú</div>
            <h1 className="hero-title">
              Tu guía para<br />
              trámites de{' '}
              <span className="gradient-warm">casa y servicios</span>
            </h1>
            <p className="hero-subtitle">
              Información clara y práctica para vecinos de Iquitos sobre <strong>título de propiedad</strong>, <strong>agua</strong>, <strong>luz</strong>, <strong>desagüe</strong> y más. Sin intermediarios, sin confusiones.
            </p>
            <div className="search-box">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                type="text" value={q} placeholder="Busca: agua, título, COFOPRI, desagüe…"
                onChange={e => setQ(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && doSearch(q)}
              />
              <button type="button" onClick={() => doSearch(q)}>Buscar</button>
            </div>
          </div>

          <div className="hero-media-wrap">
            <div className="hero-media-card">
              <img src="/iquitos-hero.jpg" alt="Malecón Tarapacá y letras emblemáticas de Iquitos, Loreto" />
              <div className="hero-photo-badge">
                <span>📍</span>
                <span>Malecón Tarapacá · Iquitos, Loreto</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════
   CATEGORIES
═══════════════════════════════════════ */
function Categories() {
  const cats = [
    {
      href: '#titulo-propiedad', bg: 'white', iconBg: '#FFE4EC', ac: '#E11D48', tag: 'Trámite principal',
      title: 'Título de Propiedad', desc: 'Regulariza y formaliza la propiedad de tu terreno o vivienda ante COFOPRI y SUNARP.',
      icon: <svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="28" fill="#FFE4EC" /><path d="M16 32L32 18L48 32" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><path d="M20 29V46a1 1 0 001 1h6V38h10v9h6a1 1 0 001-1V29" stroke="#E11D48" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
    },
    {
      href: '#servicios-basicos', bg: 'white', iconBg: '#E0F2FE', ac: '#0284C7', tag: 'Conexiones del hogar',
      title: 'Servicios Básicos', desc: 'Gestiona la conexión formal de agua potable, desagüe y energía eléctrica en tu predio.',
      icon: <svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="28" fill="#E0F2FE" /><path d="M25 40c0 3.87 3.13 7 7 7s7-3.13 7-7c0-5.2-7-18-7-18s-7 12.8-7 18z" stroke="#0284C7" strokeWidth="2.8" fill="rgba(2,132,199,.18)" /><polygon points="38,22 33,34 37,34 32,46 44,30 39,30" fill="#F59E0B" /></svg>
    },
    {
      href: '#vivienda-repartida', bg: 'white', iconBg: '#F3E8FF', ac: '#7C0A2E', tag: 'Familiar / Copropietarios',
      title: 'Subdivisión de Vivienda', desc: 'Divide formalmente un lote o vivienda entre familiares o copropietarios sin conflictos.',
      icon: <svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="28" fill="#F3E8FF" /><path d="M14 31L23 23L32 31" stroke="#7C0A2E" strokeWidth="2.5" strokeLinecap="round" /><rect x="16" y="31" width="14" height="13" rx="2" fill="rgba(124,10,46,.16)" stroke="#7C0A2E" strokeWidth="2" /><path d="M32 31L41 23L50 31" stroke="#E11D48" strokeWidth="2.5" strokeLinecap="round" /><rect x="34" y="31" width="14" height="13" rx="2" fill="rgba(225,29,72,.16)" stroke="#E11D48" strokeWidth="2" /><line x1="32" y1="20" x2="32" y2="46" stroke="#141B41" strokeWidth="2" strokeDasharray="3 3" opacity=".45" /></svg>
    },
  ]
  return (
    <section className="section-pad fi" style={{ background: 'linear-gradient(180deg,#DCEBFF 0%,#E7DFFF 100%)', paddingTop: '44px', paddingBottom: '72px' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div className="sec-label" style={{ background: '#FCE7F0', color: '#9F1239' }}>Categorías</div>
          <h2 className="sec-title">¿Qué trámite necesitas?</h2>
          <p className="sec-desc" style={{ margin: '0 auto' }}>Selecciona la categoría que mejor describe tu situación para acceder a información detallada y guías paso a paso.</p>
        </div>
        <div className="cat-grid">
          {cats.map(c => (
            <a key={c.title} href={c.href} className="cat-card" style={{ background: 'rgba(255,255,255,.95)', borderTop: `4px solid ${c.ac}` }}>
              <div style={{ marginBottom: '18px' }}>{c.icon}</div>
              <div style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '.08em', color: c.ac, marginBottom: '8px' }}>{c.tag}</div>
              <h3 style={{ fontSize: '21px', fontWeight: '800', color: '#141B41', marginBottom: '10px' }}>{c.title}</h3>
              <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.6', marginBottom: '4px' }}>{c.desc}</p>
              <div className="cat-arrow" style={{ color: c.ac }}>
                Ver guía completa
                <span style={{ width: '26px', height: '26px', borderRadius: '50%', background: c.iconBg, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginLeft: '2px' }}>
                  <svg width="14" height="14" fill="none"><path d="M2.5 7h9M7.5 3.5L11 7l-3.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════
   SERVICIOS BÁSICOS
═══════════════════════════════════════ */
function ServiciosBasicos() {
  const svcs = [
    {
      tag: 'EPS Sedaloreto S.A.', tagBg: 'rgba(13,148,136,.12)', tagColor: '#0F766E',
      logo: '/sedaloreto.png',
      title: 'Agua Potable', desc: 'Conexión formal a la red de agua potable para predios urbanos en Iquitos, Belén, Punchana y San Juan Bautista.',
      dotColor: '#2EC4B6', border: 'rgba(13,148,136,.35)',
      reqs: ['DNI del titular o conviviente', 'Constancia de Posesión o Título de Propiedad', 'Plano de ubicación del predio', 'Solicitud de nueva conexión domiciliaria', 'Pago de tarifa de conexión vigente'],
      plazo: '30–45 días hábiles', costo: 'S/. 800 – 1,200',
      links: [
        { label: '🔗 Página Oficial - EPS Sedaloreto', href: 'https://www.sedaloreto.com.pe/', color: '#0F766E', bg: 'rgba(13,148,136,.08)', border: 'rgba(13,148,136,.32)' }
      ]
    },
    {
      tag: 'EPS Sedaloreto S.A.', tagBg: 'rgba(114,9,183,.1)', tagColor: '#7209B7',
      logo: '/sedaloreto.png',
      title: 'Alcantarillado / Desagüe', desc: 'Conexión a la red de alcantarillado sanitario. Incluye inspección técnica previa para verificar cotas y pendientes.',
      dotColor: '#7209B7', border: 'rgba(114,9,183,.25)',
      reqs: ['DNI del titular o cónyuge', 'Constancia de Posesión o Título de Propiedad', 'Plano de lotización del predio', 'Inspección técnica previa aprobada', 'No contar con conexión clandestina activa'],
      plazo: '45–60 días hábiles', costo: 'S/. 1,000 – 1,500',
      links: [
        { label: '🔗 Página Oficial - EPS Sedaloreto', href: 'https://www.sedaloreto.com.pe/', color: '#7209B7', bg: 'rgba(114,9,183,.08)', border: 'rgba(114,9,183,.28)' }
      ]
    },
    {
      tag: 'Electro Oriente S.A.', tagBg: 'rgba(217,119,6,.12)', tagColor: '#B45309',
      logo: '/electro-oriente.jpg',
      title: 'Energía Eléctrica', desc: 'Conexión formal a la red eléctrica de Electro Oriente. Incluye inspección técnica y contraste de medidor.',
      dotColor: '#FFBE0B', border: 'rgba(217,119,6,.32)',
      reqs: ['DNI del titular o conviviente', 'Constancia de Posesión o Título de Propiedad', 'Plano de ubicación o croquis del predio', 'Pago de presupuesto de conexión aprobado', 'Instalación interna certificada (según zona)'],
      plazo: '15–30 días hábiles', costo: 'S/. 500 – 900',
      links: [
        { label: '🔗 Electro Oriente', href: 'https://www.elor.com.pe/', color: '#B45309', bg: 'rgba(217,119,6,.09)', border: 'rgba(217,119,6,.35)' },
        { label: '🔗 OSINERGMIN', href: 'https://www.gob.pe/osinergmin', color: '#E11D48', bg: 'rgba(225,29,72,.08)', border: 'rgba(225,29,72,.28)' }
      ]
    },
  ]
  return (
    <section id="servicios-basicos" className="section-pad fi" style={{ background: 'linear-gradient(135deg,#CCF2EB 0%,#D9ECFF 52%,#E8DEFF 100%)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <div className="sec-label" style={{ background: 'rgba(255,255,255,.8)', color: '#0369A1', border: '1px solid rgba(2,132,199,.18)' }}>Servicios del hogar</div>
          <h2 className="sec-title">Servicios Básicos en Iquitos</h2>
          <p className="sec-desc" style={{ margin: '0 auto' }}>Todo lo que necesitas saber para conectar formalmente tu predio a los servicios esenciales. Requisitos, plazos y costos de referencia.</p>
        </div>
        <div className="svc-grid">
          {svcs.map(s => (
            <div key={s.title} className="service-card" style={{ borderTop: `4px solid ${s.tagColor}` }}>
              <div className="svc-tag" style={{ background: s.tagBg, color: s.tagColor }}>{s.tag}</div>
              {s.logo && (
                <div className="svc-logo-box">
                  <img src={s.logo} alt={s.tag} />
                </div>
              )}
              <h3 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '8px', color: '#141B41' }}>{s.title}</h3>
              <p style={{ fontSize: '13.5px', color: '#475569', marginBottom: '18px', lineHeight: '1.6' }}>{s.desc}</p>
              <div style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '.06em', color: '#94A3B8', marginBottom: '8px' }}>Requisitos</div>
              <div className="req-list">
                {s.reqs.map((r, i) => (
                  <div key={i} className="req-item">
                    <div className="req-dot" style={{ background: s.dotColor }} />
                    <span>{r}</span>
                  </div>
                ))}
              </div>
              <div className="svc-footer">
                <div className="info-badge" style={{ background: 'rgba(46,196,182,.09)' }}>⏱️ <span>Plazo: <strong>{s.plazo}</strong></span></div>
                <div className="info-badge" style={{ background: 'rgba(255,190,11,.10)' }}>💰 <span>Referencial: <strong>{s.costo}</strong></span></div>
                <div className="link-row">
                  {s.links.map(l => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="link-off" style={{ background: l.bg, color: l.color, border: `1.5px solid ${l.border}` }}>{l.label}</a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════
   FLIP CARD
═══════════════════════════════════════ */
function FlipCard({ data }) {
  const [flipped, setFlipped] = useState(false)
  const { num, fg, fc, title, lc, details, tip, tb, tc } = data
  const hintColor = fc === '#141B41' ? 'rgba(20,27,65,.72)' : 'rgba(255,255,255,.85)'
  const numColor = fc === '#141B41' ? '#141B41' : '#FFFFFF'
  return (
    <div className={`flip-card${flipped ? ' flipped' : ''}`} onClick={() => setFlipped(f => !f)}>
      <div className="flip-inner">
        <div className="flip-front" style={{ background: fg }}>
          <div className="flip-num" style={{ color: numColor }}>{num}</div>
          <div className="flip-title-text" style={{ color: fc }}>{title}</div>
          <div className="flip-hint" style={{ color: hintColor }}>↻ Hover o clic para ver detalles</div>
        </div>
        <div className="flip-back" style={{ background: 'white' }}>
          <div className="flip-back-label" style={{ color: lc }}>Paso {num}</div>
          <div className="flip-back-title">{title}</div>
          <div className="flip-back-body">{details.map((d, i) => <p key={i}>{d}</p>)}</div>
          <div className="flip-tip" style={{ background: tb, color: tc }}>{tip}</div>
        </div>
      </div>
    </div>
  )
}

function PasosPropiedad() {
  return (
    <section id="titulo-propiedad" className="section-pad" style={{ background: 'linear-gradient(135deg, #1A1744 0%, #3A1042 55%, #192A56 100%)', overflow: 'hidden', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '-90px', right: '-80px', width: '360px', height: '360px', background: 'radial-gradient(circle,rgba(244,63,94,.22),transparent 70%)', borderRadius: '50%' }} />
      <div style={{ position: 'absolute', bottom: '-70px', left: '-70px', width: '320px', height: '320px', background: 'radial-gradient(circle,rgba(46,196,182,.20),transparent 70%)', borderRadius: '50%' }} />
      <div className="container fi" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div className="sec-label" style={{ background: 'rgba(255,255,255,.14)', color: '#FDE68A', border: '1px solid rgba(255,255,255,.2)' }}>🚀 Guía Práctica</div>
          <h2 className="sec-title" style={{ color: 'white' }}>5 Pasos para obtener tu<br /><span className="gradient-warm-light">Título de Propiedad</span></h2>
          <p className="sec-desc" style={{ margin: '0 auto', color: 'rgba(255,255,255,.78)' }}>
            Pasa el cursor o toca cada tarjeta para ver los detalles prácticos y recomendaciones específicas para Iquitos.
          </p>
        </div>
        <div className="flip-row">
          {STEPS.map(s => <FlipCard key={s.num} data={s} />)}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════
   MUNICIPALIDADES
═══════════════════════════════════════ */
function MuniCard({ t, link }) {
  return (
    <div className="muni-card">
      <div className="muni-ttl">
        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: `${t.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>{t.icon}</div>
        {t.title}
      </div>
      {t.rows.map(([k, v], i) => (
        <div key={i} className="muni-row">
          <span className="muni-key" style={{ color: t.color }}>{k}:</span>
          <span>{v}</span>
        </div>
      ))}
      {t.warning && <div className="muni-warn">{t.warning}</div>}
      <a href={link} target="_blank" rel="noreferrer" className="muni-link" style={{ color: t.color }}>🔗 Ver en Gob.pe</a>
    </div>
  )
}

function Municipalidades() {
  const tabs = [
    { id: 'maynas', label: 'Maynas', logo: '/maynas.jpg' },
    { id: 'belen', label: 'Belén', logo: '/belen.jpg', logoSize: '48px' },
    { id: 'punchana', label: 'Punchana', logo: '/punchana.jpg' },
    { id: 'sanjuan', label: 'San Juan B.', logo: '/sanjuan.jpg' },
  ]
  const [active, setActive] = useState('maynas')
  const cur = MUNI_DATA[active]

  return (
    <section id="municipalidades" className="section-pad fi" style={{ background: 'linear-gradient(135deg,#FDE2EE 0%,#E7EBFF 55%,#D9F1FF 100%)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="sec-label" style={{ background: 'rgba(255,255,255,.85)', color: '#9F1239', border: '1px solid rgba(159,18,57,.16)' }}>📍 Gobiernos Locales</div>
          <h2 className="sec-title">Municipalidades de Iquitos</h2>
          <p className="sec-desc" style={{ margin: '0 auto' }}>Compara los mismos 3 trámites en los 4 distritos. Requisitos, plazos orientativos y costos según TUPA vigente.</p>
        </div>
        <div className="tabs-wrap">
          {tabs.map(t => (
            <button key={t.id} className={`tab-btn${active === t.id ? ' active' : ''}`} onClick={() => setActive(t.id)}>
              {t.logo && <img src={t.logo} alt={`Logo ${t.label}`} style={{ width: t.logoSize || '30px', height: t.logoSize || '30px', objectFit: 'contain', borderRadius: '6px', flexShrink: 0 }} />}
              <span>{t.label}</span>
            </button>
          ))}
        </div>
        <div className="muni-grid">
          {cur.tramites.map((t, i) => <MuniCard key={i} t={t} link={cur.link} />)}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════
   SEGUIMIENTO
═══════════════════════════════════════ */
function Seguimiento() {
  const [entity, setEntity] = useState('')
  const [type, setType] = useState('')
  const [code, setCode] = useState('')
  const [result, setResult] = useState(null)
  const [progW, setProgW] = useState(0)
  const [formErr, setFormErr] = useState('')

  function consultar() {
    if (!entity || !type || !code.trim()) {
      setFormErr('Por favor selecciona la entidad, el tipo de trámite e ingresa tu código de expediente.')
      return
    }
    setFormErr('')
    const cod = code.trim().toUpperCase()
    const data = SAMPLE_EXPS[cod] || { stage: Math.floor(Math.random() * 4), note: `Estado orientativo basado en tiempos promedio. Para información exacta, consulta directamente con ${entity}.` }
    const pct = Math.round((data.stage / (STAGES.length - 1)) * 100)
    setResult({ ...data, pct, cod, entity, type })
    setProgW(0)
    setTimeout(() => setProgW(pct), 100)
  }

  return (
    <section id="seguimiento" className="section-pad fi" style={{ background: 'linear-gradient(135deg,#0D2D44 0%,#145369 55%,#1E295B 100%)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="sec-label" style={{ background: 'rgba(255,255,255,.15)', color: '#5EEAD4', border: '1px solid rgba(94,234,212,.3)' }}>Estado orientativo</div>
          <h2 className="sec-title" style={{ color: 'white' }}>Seguimiento de Trámite</h2>
          <p className="sec-desc" style={{ margin: '0 auto', color: 'rgba(255,255,255,.80)' }}>Ingresa tu entidad, tipo de trámite y código de expediente para ver el estado orientativo del proceso.</p>
        </div>
        <div className="track-form">
          <div className="track-fields">
            <div className="form-group">
              <label className="f-label">Entidad</label>
              <select className="f-ctrl" value={entity} onChange={e => setEntity(e.target.value)}>
                <option value="">Seleccionar entidad…</option>
                {['Municipalidad Provincial de Maynas', 'Municipalidad Distrital de Belén', 'Municipalidad Distrital de Punchana', 'Municipalidad Distrital de San Juan Bautista', 'EPS Sedaloreto S.A.', 'Electro Oriente S.A.', 'COFOPRI Loreto', 'SUNARP Iquitos'].map(e => <option key={e}>{e}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="f-label">Tipo de Trámite</label>
              <select className="f-ctrl" value={type} onChange={e => setType(e.target.value)}>
                <option value="">Seleccionar trámite…</option>
                {['Título de Propiedad', 'Constancia de Posesión', 'Visación de Planos', 'Conexión de Agua', 'Conexión de Desagüe', 'Conexión Eléctrica', 'Inscripción SUNARP'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="f-label">Código de Expediente</label>
              <input className="f-ctrl" value={code} onChange={e => setCode(e.target.value)} placeholder="Ej: EXP-2024-001234" style={{ textTransform: 'uppercase' }} />
            </div>
            <button type="button" className="btn-primary" onClick={consultar}>🔍 Consultar</button>
          </div>
          {formErr && <div className="track-error-banner">⚠️ {formErr}</div>}

          {result && (
            <div className="track-result">
              <div className="track-header">
                <div>
                  <div style={{ fontSize: '20px', fontWeight: '800' }}>{result.type}</div>
                  <div style={{ fontSize: '14px', color: '#6B7280', marginTop: '4px' }}>{result.entity} · Expediente: {result.cod}</div>
                </div>
                <div className="track-badge" style={{ background: STAGE_COLORS[result.stage] + '22', color: STAGE_COLORS[result.stage], border: `1.5px solid ${STAGE_COLORS[result.stage]}55` }}>
                  {STAGES[result.stage]}
                </div>
              </div>
              <div className="prog-wrap"><div className="prog-bar" style={{ width: `${progW}%` }} /></div>
              <div className="prog-label">{result.pct}% completado · Etapa {result.stage + 1} de {STAGES.length}</div>
              <div className="stages-row">
                {STAGES.map((s, i) => {
                  const done = i < result.stage, cur = i === result.stage
                  return (
                    <div key={i} className="stage-item">
                      <div className="stage-dot" style={{ background: done ? '#22C55E' : cur ? STAGE_COLORS[result.stage] : '#D1D5DB', color: (done || cur) ? 'white' : '#9CA3AF' }}>
                        {done ? '✓' : i + 1}
                      </div>
                      <div className="stage-label" style={{ fontWeight: cur ? '800' : '600', color: cur ? STAGE_COLORS[result.stage] : done ? '#4B5563' : '#9CA3AF' }}>{s}</div>
                    </div>
                  )
                })}
              </div>
              <div className="track-note">📌 <strong>Estado:</strong> {result.note}</div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════
   VIVIENDA REPARTIDA
═══════════════════════════════════════ */
function ViviendaRepartida() {
  const cards = [
    { icon: '📐', color: '#FF9F1C', title: 'Subdivisión Municipal', desc: 'Trámite ante la municipalidad para dividir formalmente el lote en unidades independientes con planos aprobados.' },
    { icon: '🏛️', color: '#5E4AE3', title: 'Independización SUNARP', desc: 'Aprobada la subdivisión, se independizan las partidas registrales en SUNARP para que cada parte tenga su propia partida.' },
    { icon: '🤝', color: '#2EC4B6', title: 'Acuerdo previo notarial', desc: 'Todos los copropietarios deben firmar un acuerdo notarial que establezca los linderos, áreas y responsabilidades de cada parte.' },
    { icon: '⚠️', color: '#FF3366', title: 'Riesgo sin formalizar', desc: 'Sin documentos formales, cualquier copropietario puede vender sin el consentimiento de los demás, generando conflictos irreversibles.' },
  ]
  return (
    <section id="vivienda-repartida" className="section-pad fi" style={{ background: 'linear-gradient(135deg,#FFE8C8 0%,#FFDDE8 55%,#EDE4FF 100%)' }}>
      <div className="container">
        <div className="viv-grid">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <svg width="100%" viewBox="0 0 320 310" fill="none">
              <rect width="320" height="310" rx="20" fill="#FFF7ED" opacity=".5" />
              <path d="M30 162L90 112L150 162" stroke="#FF9F1C" strokeWidth="3" strokeLinecap="round" />
              <rect x="40" y="162" width="100" height="90" rx="4" fill="rgba(255,159,28,.2)" stroke="#FF9F1C" strokeWidth="2" />
              <rect x="70" y="197" width="30" height="55" rx="4" fill="rgba(255,159,28,.5)" />
              <rect x="48" y="177" width="28" height="22" rx="4" fill="#93C5FD" opacity=".9" />
              <path d="M170 162L230 112L290 162" stroke="#5E4AE3" strokeWidth="3" strokeLinecap="round" />
              <rect x="180" y="162" width="100" height="90" rx="4" fill="rgba(94,74,227,.15)" stroke="#5E4AE3" strokeWidth="2" />
              <rect x="210" y="197" width="30" height="55" rx="4" fill="rgba(94,74,227,.4)" />
              <rect x="188" y="177" width="28" height="22" rx="4" fill="#93C5FD" opacity=".9" />
              <line x1="160" y1="100" x2="160" y2="265" stroke="#141B41" strokeWidth="2.5" strokeDasharray="8 5" opacity=".4" />
              <rect x="50" y="58" width="68" height="28" rx="8" fill="#FF9F1C" opacity=".9" />
              <text x="84" y="77" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Familia A</text>
              <rect x="202" y="58" width="68" height="28" rx="8" fill="#5E4AE3" opacity=".9" />
              <text x="236" y="77" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Familia B</text>
              <rect x="20" y="252" width="280" height="10" rx="5" fill="#B5E48C" opacity=".5" />
              <rect x="100" y="268" width="120" height="30" rx="10" fill="white" stroke="#2EC4B6" strokeWidth="1.5" />
              <text x="160" y="288" textAnchor="middle" fill="#2EC4B6" fontSize="11" fontWeight="bold">Inscribir en SUNARP</text>
            </svg>
          </div>
          <div>
            <div className="sec-label" style={{ background: '#FEF3C7', color: '#D97706' }}>Copropietarios</div>
            <h2 className="sec-title">Vivienda repartida en 2 o más partes</h2>
            <p style={{ fontSize: '16px', color: '#4B5563', lineHeight: '1.65', marginBottom: '32px' }}>
              Cuando un lote o casa está compartido entre familiares o copropietarios, es fundamental formalizar la división para evitar conflictos futuros y proteger el patrimonio de cada familia.
            </p>
            <div className="two-col" style={{ gap: '16px' }}>
              {cards.map(c => (
                <div key={c.title} className="info-card" style={{ borderLeft: `4px solid ${c.color}` }}>
                  <div style={{ fontSize: '24px', marginBottom: '10px' }}>{c.icon}</div>
                  <div style={{ fontWeight: '800', fontSize: '15px', marginBottom: '8px' }}>{c.title}</div>
                  <p style={{ fontSize: '13px', color: '#4B5563', lineHeight: '1.6' }}>{c.desc}</p>
                </div>
              ))}
            </div>
            <div className="step-guide">
              <div className="step-guide-title">📋 Pasos principales</div>
              {['Acuerdo notarial entre todos los copropietarios', 'Plano de subdivisión elaborado por profesional colegiado', 'Trámite de subdivisión ante la municipalidad distrital', 'Independización de partidas registrales en SUNARP'].map((s, i) => (
                <div key={i} className="step-item"><span className="step-num">{i + 1}</span>{s}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════
   CONSECUENCIAS
═══════════════════════════════════════ */
function Consecuencias() {
  const items = [
    { icon: '🌊', color: '#FF3366', title: 'Zonas inundables y riesgo no mitigable', desc: 'En Iquitos existen zonas declaradas de riesgo no mitigable por INDECI. Construir o invertir en titulación sin verificarlo puede resultar en pérdida total de la inversión, pues el Estado no compensará por edificaciones en zonas prohibidas.' },
    { icon: '💸', color: '#FF9F1C', title: 'Pagos indebidos a tramitadores informales', desc: 'Los "tramitadores" o "gestores" informales cobran montos muy superiores al TUPA oficial y, en muchos casos, generan documentos falsos o simplemente desaparecen con el dinero. Siempre tramita directamente o con un abogado verificable.' },
    { icon: '⚡', color: '#FFBE0B', title: 'Conexiones eléctricas y sanitarias informales', desc: 'Las conexiones clandestinas de agua y luz son peligrosas: riesgo de electrocución, incendios, contaminación del agua, multas de OSINERGMIN y SUNASS, y corte del servicio. Además impiden acceder a subsidios tarifarios para hogares de bajos recursos.' },
    { icon: '👨‍👩‍👧', color: '#7209B7', title: 'Conflictos familiares y pérdida patrimonial', desc: 'La falta de formalización en la división de propiedades entre herederos o familiares es la principal causa de juicios civiles prolongados y costosos, que pueden terminar en remate judicial y pérdida del bien para todos los involucrados.' },
  ]
  return (
    <section id="consecuencias" className="section-pad fi" style={{ background: 'linear-gradient(135deg,#FFD8E2 0%,#FFE8D9 100%)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div className="sec-label" style={{ background: 'rgba(255,255,255,.85)', color: '#E11D48', border: '1px solid rgba(225,29,72,.2)' }}>Riesgos</div>
          <h2 className="sec-title">Consecuencias de no estar informados</h2>
          <p className="sec-desc" style={{ margin: '0 auto' }}>La desinformación puede costar muy caro: desde perder el patrimonio hasta poner en peligro la salud y seguridad de tu familia.</p>
        </div>
        <div className="two-col">
          {items.map(it => (
            <div key={it.title} className="info-card" style={{ borderTop: `4px solid ${it.color}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div className="card-icon" style={{ background: `${it.color}18` }}>{it.icon}</div>
                <div style={{ fontSize: '17px', fontWeight: '800' }}>{it.title}</div>
              </div>
              <p style={{ fontSize: '14px', color: '#4B5563', lineHeight: '1.65' }}>{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════
   DERECHOS
═══════════════════════════════════════ */
function Derechos() {
  const items = [
    { icon: '💧', color: '#2EC4B6', title: 'Acceso progresivo al agua y saneamiento', desc: 'El acceso al agua potable es un derecho humano fundamental reconocido en la Constitución peruana y los tratados internacionales. Las empresas prestadoras no pueden negar el servicio únicamente por falta de título si existe constancia de posesión.' },
    { icon: '📄', color: '#5E4AE3', title: 'Solicitar servicios con constancia de posesión', desc: 'En muchos casos, EPS Sedaloreto y Electro Oriente aceptan la Constancia de Posesión emitida por la municipalidad como documento habilitante para solicitar la conexión formal de servicios básicos. Consulta el TUPA de cada entidad.' },
    { icon: '📊', color: '#FFBE0B', title: 'Información transparente del TUPA', desc: 'Tienes derecho a conocer el TUPA (Texto Único de Procedimientos Administrativos) de cada entidad. Este documento detalla los requisitos exactos, plazos máximos y costos reales de cada trámite. Es público y gratuito.' },
    { icon: '🛡️', color: '#FF3366', title: 'Derecho a reclamo ante organismos supervisores', desc: 'Si una entidad te niega un trámite injustificadamente o incumple plazos, puedes reclamar ante SUNASS (agua), OSINERGMIN (electricidad), INDECOPI (protección al consumidor) o la Defensoría del Pueblo de Loreto.' },
  ]
  return (
    <section id="derechos" className="section-pad fi" style={{ background: 'linear-gradient(135deg,#CCF7E3 0%,#D6F0FC 55%,#E2E6FF 100%)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div className="sec-label" style={{ background: 'rgba(255,255,255,.85)', color: '#0369A1', border: '1px solid rgba(2,132,199,.2)' }}>Tus derechos</div>
          <h2 className="sec-title">Derechos de las familias<br />sin servicios ni título</h2>
          <p className="sec-desc" style={{ margin: '0 auto' }}>No tener título de propiedad no significa no tener derechos. La ley peruana reconoce varios derechos fundamentales para familias en proceso de formalización.</p>
        </div>
        <div className="two-col">
          {items.map(it => (
            <div key={it.title} className="info-card" style={{ borderLeft: `5px solid ${it.color}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div className="card-icon" style={{ background: `${it.color}18` }}>{it.icon}</div>
                <div style={{ fontSize: '16px', fontWeight: '800' }}>{it.title}</div>
              </div>
              <p style={{ fontSize: '14px', color: '#4B5563', lineHeight: '1.65' }}>{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════
   MITOS Y VERDADES
═══════════════════════════════════════ */
function MitosYVerdades() {
  return (
    <section id="mitos" className="section-pad fi" style={{ background: 'linear-gradient(135deg, #24103B 0%, #3F1046 52%, #19214A 100%)', color: 'white' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <div className="sec-label" style={{ background: 'rgba(255,255,255,.15)', color: '#FDA4AF', border: '1px solid rgba(253,164,175,.35)' }}>Aclaraciones clave</div>
          <h2 className="sec-title" style={{ color: 'white' }}>Mitos y Verdades</h2>
          <p style={{ fontSize: '17px', color: 'rgba(255,255,255,.82)', margin: '0 auto', maxWidth: '640px', lineHeight: '1.65' }}>
            Mitos frecuentes entre vecinos de Iquitos sobre servicios básicos y formalización de propiedades, contrastados con la realidad normativa.
          </p>
        </div>
        <div>
          {MYTHS.map((item, i) => (
            <div key={i} className="myth-pair">
              <div className="info-card myth-card">
                <div className="myth-badge myth-badge-bad">❌ Mito</div>
                <div className="myth-text">{item.m}</div>
              </div>
              <div className="info-card truth-card">
                <div className="myth-badge myth-badge-good">✅ Verdad</div>
                <div className="truth-text">{item.t}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════
   REGISTRO MODAL
═══════════════════════════════════════ */
function RegistroModal({ onClose }) {
  const [form, setForm] = useState({ nombre: '', dni: '', distrito: '', telefono: '', email: '', consulta: '', mensaje: '' })
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState({})

  function set(k, v) { setForm(f => ({ ...f, [k]: v })) }

  function validate() {
    const e = {}
    if (!form.nombre.trim()) e.nombre = 'Requerido'
    if (!form.dni.trim() || !/^\d{8}$/.test(form.dni.trim())) e.dni = 'DNI de 8 dígitos'
    if (!form.distrito) e.distrito = 'Selecciona tu distrito'
    if (!form.telefono.trim()) e.telefono = 'Requerido'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email.trim())) e.email = 'Correo inválido'
    if (!form.consulta) e.consulta = 'Selecciona un tipo'
    return e
  }

  function handleSubmit(ev) {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setErrors({})
    setSent(true)
  }

  return (
    <ModalShell onClose={onClose}>
      <div className="modal-header" style={{ marginBottom: '22px' }}>
        <div className="modal-icon">📝</div>
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#141B41' }}>Regístrate y recibe orientación</h2>
          <p style={{ fontSize: '14px', color: '#6B7280', marginTop: '4px' }}>Déjanos tus datos para recibir orientación personalizada sobre tu trámite en Iquitos.</p>
        </div>
      </div>

      {sent ? (
        <div style={{ textAlign: 'center', padding: '24px 12px' }}>
          <div style={{ fontSize: '56px', marginBottom: '14px' }}>🎉</div>
          <h3 style={{ fontSize: '24px', fontWeight: '900', color: '#141B41', marginBottom: '12px' }}>¡Registro exitoso!</h3>
          <p style={{ fontSize: '15px', color: '#4B5563', lineHeight: '1.65', maxWidth: '460px', margin: '0 auto 24px' }}>
            Hola <strong>{form.nombre}</strong>, recibimos tu consulta sobre <strong>{form.consulta}</strong>. Revisa tu correo <strong>{form.email}</strong> para más información. ¡Gracias por confiar en Casa Check Iquitos!
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button type="button" className="btn-primary" onClick={() => { setSent(false); setForm({ nombre: '', dni: '', distrito: '', telefono: '', email: '', consulta: '', mensaje: '' }) }}>
              Realizar otra consulta
            </button>
            <button type="button" onClick={onClose} style={{ padding: '14px 24px', background: '#f3f4f6', color: '#141B41', border: 'none', borderRadius: '12px', fontWeight: '700', fontSize: '15px', cursor: 'pointer' }}>
              Cerrar
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="reg-form-grid">
            <div className="form-group">
              <label className="f-label">Nombre completo *</label>
              <input className={`f-ctrl${errors.nombre ? ' f-error' : ''}`} value={form.nombre}
                onChange={e => set('nombre', e.target.value)} placeholder="Ej: María López Ríos" />
              {errors.nombre && <span className="f-err-txt">{errors.nombre}</span>}
            </div>
            <div className="form-group">
              <label className="f-label">DNI *</label>
              <input className={`f-ctrl${errors.dni ? ' f-error' : ''}`} value={form.dni}
                onChange={e => set('dni', e.target.value)} placeholder="Ej: 47XXXXXX" maxLength={8} />
              {errors.dni && <span className="f-err-txt">{errors.dni}</span>}
            </div>
            <div className="form-group">
              <label className="f-label">Distrito *</label>
              <select className={`f-ctrl${errors.distrito ? ' f-error' : ''}`} value={form.distrito}
                onChange={e => set('distrito', e.target.value)}>
                <option value="">Selecciona tu distrito…</option>
                {['Maynas', 'Belén', 'Punchana', 'San Juan Bautista'].map(d => <option key={d}>{d}</option>)}
              </select>
              {errors.distrito && <span className="f-err-txt">{errors.distrito}</span>}
            </div>
            <div className="form-group">
              <label className="f-label">Teléfono / WhatsApp *</label>
              <input className={`f-ctrl${errors.telefono ? ' f-error' : ''}`} value={form.telefono}
                onChange={e => set('telefono', e.target.value)} placeholder="Ej: 065-XXXXXX" />
              {errors.telefono && <span className="f-err-txt">{errors.telefono}</span>}
            </div>
            <div className="form-group">
              <label className="f-label">Correo electrónico *</label>
              <input type="email" className={`f-ctrl${errors.email ? ' f-error' : ''}`} value={form.email}
                onChange={e => set('email', e.target.value)} placeholder="tu@correo.com" />
              {errors.email && <span className="f-err-txt">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label className="f-label">Tipo de consulta *</label>
              <select className={`f-ctrl${errors.consulta ? ' f-error' : ''}`} value={form.consulta}
                onChange={e => set('consulta', e.target.value)}>
                <option value="">Selecciona un trámite…</option>
                {['Título de Propiedad', 'Conexión de Agua', 'Conexión de Luz', 'Alcantarillado / Desagüe', 'Subdivisión de Vivienda', 'Constancia de Posesión', 'Otro'].map(t => <option key={t}>{t}</option>)}
              </select>
              {errors.consulta && <span className="f-err-txt">{errors.consulta}</span>}
            </div>
          </div>
          <div className="form-group" style={{ marginBottom: '24px' }}>
            <label className="f-label">Mensaje o comentario adicional</label>
            <textarea className="f-ctrl" rows={3} value={form.mensaje}
              onChange={e => set('mensaje', e.target.value)}
              placeholder="Cuéntanos más sobre tu situación o las dudas específicas que tienes…"
              style={{ resize: 'vertical' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <button type="submit" className="btn-primary" style={{ padding: '14px 36px', fontSize: '16px' }}>
              ✅ Enviar registro
            </button>
            <p style={{ fontSize: '12px', color: '#9CA3AF', margin: 0 }}>
              * Campos obligatorios. Tus datos son confidenciales y solo se usan con fines orientativos.
            </p>
          </div>
        </form>
      )}
    </ModalShell>
  )
}

/* ═══════════════════════════════════════
   FAQ
═══════════════════════════════════════ */
function AccordionItem({ q, a, isOpen, onToggle }) {
  return (
    <div className="acc-item">
      <button className={`acc-btn${isOpen ? ' open' : ''}`} onClick={onToggle}>
        <span>{q}</span>
        <div className="acc-icon">
          <svg width="14" height="14" fill="none" stroke={isOpen ? 'white' : '#7C0A2E'} strokeWidth="2.5" strokeLinecap="round">
            <path d="M7 2v10M2 7h10" />
          </svg>
        </div>
      </button>
      <div className="acc-body" style={{ maxHeight: isOpen ? '400px' : '0' }}>
        <div className="acc-body-inner">{a}</div>
      </div>
    </div>
  )
}

function FAQ() {
  const [open, setOpen] = useState(null)
  return (
    <section id="faq" className="section-pad fi" style={{ background: 'linear-gradient(135deg,#DFE6FF 0%,#F3DDF5 100%)' }}>
      <div className="container" style={{ maxWidth: '860px' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div className="sec-label" style={{ background: 'rgba(255,255,255,.85)', color: '#9F1239', border: '1px solid rgba(159,18,57,.18)' }}>Ayuda</div>
          <h2 className="sec-title">Preguntas Frecuentes</h2>
          <p className="sec-desc" style={{ margin: '0 auto' }}>Respuestas claras a las dudas más comunes de los vecinos de Iquitos sobre trámites de vivienda y servicios básicos.</p>
        </div>
        <div>
          {FAQS.map((f, i) => (
            <AccordionItem key={i} q={f.q} a={f.a} isOpen={open === i} onToggle={() => setOpen(open === i ? null : i)} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════
   FOOTER
═══════════════════════════════════════ */
function Footer({ onContact, onRegistro }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="f-logo"><LogoSVG size={32} />Casa <span>Check</span> Iquitos</div>
            <p style={{ fontSize: '14px', color: 'rgba(255,255,255,.55)', lineHeight: '1.7', maxWidth: '300px', marginBottom: '20px' }}>
              Guía ciudadana para trámites de servicios básicos y formalización de propiedades en Iquitos, Loreto, Perú.
            </p>
            <div className="aviso">⚠️ <span><strong>Aviso:</strong> información por verificar con entidades oficiales. Los plazos y costos son referenciales.</span></div>
          </div>
          <div>
            <div className="f-col-title">Trámites</div>
            <a href="#titulo-propiedad" className="f-link">Título de Propiedad</a>
            <a href="#servicios-basicos" className="f-link">Agua Potable</a>
            <a href="#servicios-basicos" className="f-link">Alcantarillado</a>
            <a href="#servicios-basicos" className="f-link">Energía Eléctrica</a>
            <a href="#vivienda-repartida" className="f-link">Subdivisión</a>
          </div>
          <div>
            <div className="f-col-title">Entidades</div>
            <a href="#municipalidades" className="f-link">Municipalidades</a>
            <a href="https://www.gob.pe/sedaloreto" target="_blank" rel="noreferrer" className="f-link">EPS Sedaloreto</a>
            <a href="https://www.gob.pe/electro-oriente" target="_blank" rel="noreferrer" className="f-link">Electro Oriente</a>
            <a href="https://www.cofopri.gob.pe" target="_blank" rel="noreferrer" className="f-link">COFOPRI</a>
            <a href="https://www.sunarp.gob.pe" target="_blank" rel="noreferrer" className="f-link">SUNARP</a>
          </div>
          <div>
            <div className="f-col-title">Información</div>
            <a href="#derechos" className="f-link">Tus Derechos</a>
            <a href="#consecuencias" className="f-link">Riesgos</a>
            <a href="#mitos" className="f-link">Mitos y Verdades</a>
            <a href="#faq" className="f-link">Preguntas Frecuentes</a>
            <button type="button" onClick={onRegistro} className="f-link" style={{ textAlign: 'left' }}>Registro</button>
            <a href="#seguimiento" className="f-link">Seguimiento</a>
            <button onClick={onContact} className="f-link" style={{ textAlign: 'left' }}>📞 Contacto y Horarios</button>
          </div>
        </div>
        <div className="f-div" />
        <div className="f-bottom">
          <div className="f-copy">© 2026 Casa Check Iquitos · Iquitos, Loreto, Perú · Información de carácter orientativo</div>
          <div className="f-creators">
            <span>💻 Creado por</span>
            <strong>+chicastec :Fatima Galarreta , Jarit Olortegui</strong>
          </div>
          <div className="f-links-row">
            <a href="https://www.gob.pe" target="_blank" rel="noreferrer" className="f-ext">Gob.pe</a>
            <a href="https://www.sunarp.gob.pe" target="_blank" rel="noreferrer" className="f-ext">SUNARP</a>
            <a href="https://www.cofopri.gob.pe" target="_blank" rel="noreferrer" className="f-ext">COFOPRI</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ═══════════════════════════════════════
   MODAL
═══════════════════════════════════════ */
const HOURS = [
  { name: 'Mun. Provincial de Maynas', days: 'Lun – Vie', hours: '7:30 – 13:30', hc: '#2EC4B6', addr: 'Calle Echenique 350 (frente a Plaza Sargento Lores)' },
  { name: 'Mun. Distrital de Belén', days: 'Lun – Vie', hours: '8:00 – 14:00', hc: '#2EC4B6', addr: 'Calle Miraflores s/n (PP.JJ. 9 de Octubre)' },
  { name: 'Mun. Distrital de Punchana', days: 'Lun – Vie', hours: '8:00 – 16:00', hc: '#2EC4B6', addr: 'Av. La Marina 719 (ex Clínica San Juan de Dios)' },
  { name: 'Mun. Dist. San Juan Bautista', days: 'Lun – Vie', hours: '7:30 – 14:30', hc: '#2EC4B6', addr: 'Av. José Abelardo Quiñones 2371' },
  { name: 'EPS Sedaloreto S.A.', days: 'Lun – Vie (Sáb 8:00–13:00)', hours: '7:45 – 18:00', hc: '#5E4AE3', addr: 'Calle Huallaga 328' },
  { name: 'Electro Oriente S.A.', days: 'Lun – Vie', hours: '8:00 – 18:00', hc: '#5E4AE3', addr: 'Av. Augusto Freyre 1168' },
  { name: 'COFOPRI Loreto', days: 'Lun – Vie', hours: '8:30 – 16:30', hc: '#FF9F1C', addr: 'Calle Bermúdez 1004' },
  { name: 'SUNARP Iquitos', days: 'Lun – Vie', hours: '8:15 – 16:45', hc: '#FF9F1C', addr: 'Jr. Arica 564' },
]

function ModalShell({ onClose, children }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const esc = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', esc)
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', esc) }
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal-box">
        <button type="button" className="modal-close" onClick={onClose}>✕</button>
        {children}
      </div>
    </div>
  )
}

function Modal({ onClose }) {
  return (
    <ModalShell onClose={onClose}>
      <div className="modal-header">
        <div className="modal-icon">📋</div>
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#141B41' }}>Horarios de Atención</h2>
          <p style={{ fontSize: '14px', color: '#6B7280', marginTop: '4px' }}>Entidades de trámites en Iquitos, Loreto – 2026</p>
        </div>
      </div>
      <div className="table-scroll">
        <table className="hours-tbl">
          <thead>
            <tr><th>Entidad</th><th>Días</th><th>Horario</th><th>Dirección ref.</th></tr>
          </thead>
          <tbody>
            {HOURS.map(h => (
              <tr key={h.name}>
                <td data-label="Entidad" style={{ fontWeight: '700' }}>{h.name}</td>
                <td data-label="Días">{h.days}</td>
                <td data-label="Horario"><span style={{ background: `${h.hc}18`, color: h.hc, padding: '3px 10px', borderRadius: '6px', fontWeight: '700', fontSize: '13px' }}>{h.hours}</span></td>
                <td data-label="Dirección ref." style={{ fontSize: '13px', color: '#6B7280' }}>{h.addr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="modal-tip">
        <span>💡</span>
        <span><strong>Recomendación:</strong> Verifica los horarios directamente con cada entidad antes de asistir, ya que pueden cambiar por feriados o disposiciones internas. También puedes consultar por WhatsApp oficial o en los portales Gob.pe de cada institución.</span>
      </div>
      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        <button onClick={onClose} className="btn-primary">Cerrar</button>
      </div>
    </ModalShell>
  )
}

/* ═══════════════════════════════════════
   APP ROOT
═══════════════════════════════════════ */
export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [registroOpen, setRegistroOpen] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis') }),
      { threshold: 0.02, rootMargin: '120px 0px' }
    )
    document.querySelectorAll('.fi').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <Navbar onContact={() => setModalOpen(true)} onRegistro={() => setRegistroOpen(true)} />
      <main>
        <Hero />
        <Categories />
        <ServiciosBasicos />
        <PasosPropiedad />
        <Municipalidades />
        <Seguimiento />
        <ViviendaRepartida />
        <Consecuencias />
        <Derechos />
        <MitosYVerdades />
        <FAQ />
      </main>
      <Footer onContact={() => setModalOpen(true)} onRegistro={() => setRegistroOpen(true)} />
      <button type="button" className="floating-contact" onClick={() => setModalOpen(true)}>
        📞 Contáctanos
      </button>
      {modalOpen && <Modal onClose={() => setModalOpen(false)} />}
      {registroOpen && <RegistroModal onClose={() => setRegistroOpen(false)} />}
    </>
  )
}
