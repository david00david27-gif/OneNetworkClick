"use client";

import React, { useMemo, useState } from "react";

type Service = {
  title: string;
  text: string;
  bullets: string[];
};

type Plan = {
  name: string;
  price: string;
  subtitle: string;
  features: string[];
  highlighted?: boolean;
};

const services: Service[] = [
  {
    title: "Administrare retele",
    text: "Configurare, optimizare si mentenanta pentru retele locale stabile si sigure.",
    bullets: [
      "Configurare routere, switch-uri si access point-uri",
      "Segmentare retea si optimizare trafic",
      "Diagnostice pentru conexiuni instabile",
      "Extindere acoperire Wi-Fi",
    ],
  },
  {
    title: "Suport IT pentru firme",
    text: "Asistenta rapida pentru utilizatori, statii de lucru, imprimante si probleme software.",
    bullets: [
      "Remote support si interventii la sediu",
      "Instalare si configurare aplicatii",
      "Resetari parole si management conturi",
      "Rezolvare erori frecvente Windows si Office",
    ],
  },
  {
    title: "Servere si stocare",
    text: "Implementare si administrare pentru infrastructura locala si centralizarea datelor.",
    bullets: [
      "NAS si partajari de fisiere",
      "Permisiuni si acces securizat",
      "Backup local si extern",
      "Monitorizare spatiu si sanatate discuri",
    ],
  },
  {
    title: "Securitate IT",
    text: "Masuri preventive pentru reducerea riscurilor si cresterea sigurantei operationale.",
    bullets: [
      "Antivirus si politici de actualizare",
      "Restrictii de acces pe utilizatori",
      "Recomandari pentru protectia datelor",
      "Audit de baza pentru vulnerabilitati comune",
    ],
  },
  {
    title: "Camere IP si infrastructura",
    text: "Instalare si integrare echipamente pentru supraveghere, conectivitate si alimentare sigura.",
    bullets: [
      "Configurare camere si NVR",
      "Cablu, patch panel, rack si UPS",
      "Acces local si remote",
      "Documentare simpla pentru utilizatori",
    ],
  },
  {
    title: "Mentenanta preventiva",
    text: "Verificari periodice pentru reducerea timpilor morti si prevenirea blocajelor.",
    bullets: [
      "Curatare software si hardware",
      "Verificare backup si jurnal erori",
      "Testare imprimante si periferice",
      "Recomandari pentru inlocuiri si upgrade",
    ],
  },
];

const plans: Plan[] = [
  {
    name: "Basic",
    price: "",
    subtitle: "Pentru birouri mici",
    features: [
      "Suport remote in program",
      "Asistenta pentru utilizatori",
      "Verificari lunare preventive",
      "Interventii la sediu contra cost",
    ],
  },
  {
    name: "Business",
    price: "",
    subtitle: "Pentru firme cu activitate constanta",
    highlighted: true,
    features: [
      "Suport remote prioritar",
      "Vizite programate la sediu",
      "Administrare imprimante si retea",
      "Monitorizare si recomandari periodice",
      "Raport lunar de interventii",
    ],
  },
  {
    name: "Custom",
    price: "oferta personalizata",
    subtitle: "Pentru clinici, institutii si companii cu infrastructura complexa",
    features: [
      "Plan adaptat pe numar de utilizatori",
      "Politici de backup si securitate",
      "Administrare echipamente multiple",
      "Disponibilitate extinsa",
    ],
  },
];

const faq = [
  {
    q: "Lucrati doar in Bucuresti?",
    a: "Putem oferi atat interventii locale, cat si suport remote pentru multe tipuri de incidente IT.",
  },
  {
    q: "Oferiti abonamente lunare?",
    a: "Da. Putem construi pachete de mentenanta pentru firme mici, medii sau infrastructuri mai complexe.",
  },
  {
    q: "Puteti prelua si retele existente?",
    a: "Da. Facem evaluare initiala, documentam ce exista si propunem un plan de stabilizare si optimizare.",
  },
  {
    q: "Asigurati si interventii urgente?",
    a: "Da, in functie de tipul incidentului si disponibilitate, putem interveni remote sau la sediu.",
  },
];

export default function Page() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const year = useMemo(() => new Date().getFullYear(), []);
  const [form, setForm] = useState({
  name: "",
  phone: "",
  email: "",
  users: "",
  message: "",
});

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.containerWide}>
          <div style={styles.navbar}>
            <div style={{display:"flex",alignItems:"center",gap:"152px"}}>
  <div
  style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    marginTop: "20px"
  }}
>
  <img
    src="/logo.png"
    style={{
      height: "330px",
      width: "auto"
    }}
  />
</div>
  <div>
    <div style={styles.logo}></div>
    <div style={styles.logoSub}></div>
  </div>
</div>

            <nav style={styles.navLinks}>
              <a href="#servicii" style={styles.navLink}>Servicii</a>
              <a href="#avantaje" style={styles.navLink}>Avantaje</a>
              <a href="#abonamente" style={styles.navLink}>Abonamente</a>
              <a href="#faq" style={styles.navLink}>FAQ</a>
              <a href="#contact" style={styles.navLink}>Contact</a>
              <a
  href="https://wa.me/40758907167?text=Buna%20ziua%2C%20as%20dori%20o%20oferta%20pentru%20servicii%20IT."
  target="_blank"
  rel="noopener noreferrer"
  style={styles.whatsappHeaderBtn}
>
  WhatsApp
</a>
            </nav>
          </div>

          <div style={styles.heroGrid}>
            <div>
              <div style={styles.pill}></div>
              <h1 style={styles.heroTitle}>
  PARTENERUL TAU PENTRU <span style={styles.heroAccent}>IT • RETEA • SUPORT TEHNIC</span>
</h1>
              <p style={styles.heroText}>
                Implementam, administram si optimizam infrastructura IT astfel incat echipa ta sa lucreze fara intreruperi. Oferim suport pentru statii de lucru, imprimante, retea, servere, camere IP si securitate de baza.
              </p>

              <div style={styles.ctaRow}>
                <a href="#contact" style={styles.primaryBtn}>Solicita o oferta</a>
                <a href="#servicii" style={styles.secondaryBtn}>Vezi serviciile</a>
              </div>

              <div style={styles.metricsRow}>
                {[
                  ["Raspuns rapid", "pentru incidente si solicitari"],
                  ["Mentenanta preventiva", "pentru reducerea blocajelor"],
                  ["Interventii remote / onsite", "adaptate situatiei"],
                ].map(([title, text]) => (
                  <div key={title} style={styles.metricCard}>
                    <div style={styles.metricTitle}>{title}</div>
                    <div style={styles.metricText}>{text}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.heroPanel}>
              <div style={styles.heroPanelTop}>Ce putem prelua imediat</div>
              {[
                "Probleme imprimante si scanare",
                "Erori Windows si configurari utilizatori",
                "Retea lenta, instabila sau fara acces",
                "Instalare calculatoare si periferice",
                "Politici simple de backup si securitate",
                "Monitorizare echipamente si mentenanta",
              ].map((item) => (
                <div key={item} style={styles.checkItem}>
                  <div style={styles.checkDot}>✓</div>
                  <div>{item}</div>
                </div>
              ))}

              <div style={styles.heroInfoBox}>
                <div style={styles.heroInfoTitle}>Model de colaborare</div>
                <div style={styles.heroInfoText}>
                  Suport punctual, abonament lunar sau pachet personalizat pentru organizatii cu mai multe echipamente si utilizatori.
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="servicii" style={styles.section}>
        <div style={styles.container}>
          <div style={styles.sectionHead}>
            <div style={styles.sectionEyebrow}>Servicii</div>
            <h2 style={styles.sectionTitle}>Acoperim cele mai importante zone din infrastructura IT</h2>
            <p style={styles.sectionText}>
              Ne ocupam de suportul zilnic, administrarea echipamentelor si stabilizarea retelei, astfel incat activitatea sa continue fara blocaje inutile.
            </p>
          </div>

          <div style={styles.serviceGrid}>
            {services.map((service) => (
              <div key={service.title} style={styles.serviceCard}>
                <h3 style={styles.serviceTitle}>{service.title}</h3>
                <p style={styles.serviceText}>{service.text}</p>
                <div style={styles.bulletWrap}>
                  {service.bullets.map((bullet) => (
                    <div key={bullet} style={styles.bulletItem}>• {bullet}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="avantaje" style={styles.altSection}>
        <div style={styles.container}>
          <div style={styles.twoCol}>
            <div>
              <div style={styles.sectionEyebrow}>Avantaje</div>
              <h2 style={styles.sectionTitle}>De ce aleg firmele un partener IT dedicat</h2>
              <p style={styles.sectionText}>
                In loc sa rezolvi haotic fiecare incident, ai un flux clar de interventie, documentare si preventie. Scazi timpii morti, reduci problemele recurente si ai mai multa vizibilitate asupra infrastructurii tale.
              </p>
            </div>

            <div style={styles.advantageList}>
              {[
                "Centralizare solicitari si interventii",
                "Rezolvare mai rapida a problemelor recurente",
                "Configurari standardizate pe echipamente",
                "Plan clar pentru backup si securitate",
                "Recomandari pentru upgrade si inlocuire",
                "Comunicare simpla cu utilizatorii finali",
              ].map((item) => (
                <div key={item} style={styles.advantageCard}>{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.sectionHead}>
            <div style={styles.sectionEyebrow}>Cum lucram</div>
            <h2 style={styles.sectionTitle}>Un proces simplu si usor de urmarit</h2>
          </div>

          <div style={styles.processGrid}>
            {[
              {
                no: "01",
                title: "Evaluare initiala",
                text: "Discutam problemele curente, numarul de utilizatori, echipamentele si nevoile reale.",
              },
              {
                no: "02",
                title: "Plan de interventie",
                text: "Stabilim prioritatile: retea, imprimante, statii, servere, securitate sau documentare.",
              },
              {
                no: "03",
                title: "Implementare si suport",
                text: "Aplicam solutiile, standardizam configurari si preluam solicitarile tehnice.",
              },
              {
                no: "04",
                title: "Monitorizare si optimizare",
                text: "Urmarim problemele recurente si propunem imbunatatiri pentru stabilitate.",
              },
            ].map((item) => (
              <div key={item.no} style={styles.processCard}>
                <div style={styles.processNo}>{item.no}</div>
                <h3 style={styles.processTitle}>{item.title}</h3>
                <p style={styles.processText}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="abonamente" style={styles.altSection}>
        <div style={styles.container}>
          <div style={styles.sectionHead}>
            <div style={styles.sectionEyebrow}>Abonamente</div>
            <h2 style={styles.sectionTitle}>Alege forma potrivita de colaborare</h2>
            <p style={styles.sectionText}>
              Putem lucra pe baza de interventii punctuale sau pe abonament lunar, in functie de complexitatea infrastructurii si de volumul de solicitari.
            </p>
          </div>

          <div style={styles.planGrid}>
            {plans.map((plan) => (
              <div
                key={plan.name}
                style={{
                  ...styles.planCard,
                  ...(plan.highlighted ? styles.planCardHighlighted : {}),
                }}
              >
                <div style={styles.planName}>{plan.name}</div>
                <div style={styles.planPrice}>{plan.price}</div>
                <div style={styles.planSubtitle}>{plan.subtitle}</div>
                <div style={styles.planFeatures}>
                  {plan.features.map((feature) => (
                    <div key={feature} style={styles.planFeature}>✓ {feature}</div>
                  ))}
                </div>
                <a href="#contact" style={plan.highlighted ? styles.planBtnDark : styles.planBtnLight}>
                  Solicita detalii
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" style={styles.section}>
        <div style={styles.containerNarrow}>
          <div style={styles.sectionHead}>
            <div style={styles.sectionEyebrow}>FAQ</div>
            <h2 style={styles.sectionTitle}>Intrebari frecvente</h2>
          </div>

          <div style={styles.faqWrap}>
            {faq.map((item, index) => {
              const open = openFaq === index;
              return (
                <div key={item.q} style={styles.faqItem}>
                  <button
                    onClick={() => setOpenFaq(open ? null : index)}
                    style={styles.faqButton}
                  >
                    <span>{item.q}</span>
                    <span style={styles.faqPlus}>{open ? "−" : "+"}</span>
                  </button>
                  {open && <div style={styles.faqAnswer}>{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" style={styles.contactSection}>
        <div style={styles.container}>
          <div style={styles.contactGrid}>
            <div>
              <div style={styles.sectionEyebrowLight}>Contact</div>
              <h2 style={styles.contactTitle}>Ai nevoie de suport IT sau administrare retea?</h2>
              <p style={styles.contactText}>
                Trimite-ne cateva detalii despre activitatea ta, numarul de utilizatori si tipul problemelor intalnite. Putem reveni cu o propunere adaptata infrastructurii tale.
              </p>

              <div style={styles.contactInfoList}>
                <div><strong>Telefon:</strong> 0758907167</div>
                <div><strong>Email:</strong> contact@it.ro</div>
                <div><strong>Program:</strong> Luni - Vineri, 08:00 - 20:00</div>
                <div><strong>Locatie:</strong> Bucuresti</div>
              </div>
            </div>

            <div style={styles.formCard}>
              <h3 style={styles.formTitle}>Solicita o oferta</h3>
              <div style={styles.formGrid}>
               <input
  type="text"
  placeholder="Nume companie / persoana"
  style={styles.input}
  onChange={(e) => setForm({ ...form, name: e.target.value })}
/>
                <input
  type="text"
  placeholder="Telefon"
  style={styles.input}
  onChange={(e) => setForm({ ...form, phone: e.target.value })}
/>
              
  
                <input
  type="text"
  placeholder="Numar estimativ de utilizatori"
  style={styles.input}
  onChange={(e) => setForm({ ...form, users: e.target.value })}
/>
                <textarea
                  placeholder="Descrie pe scurt nevoia ta: suport IT, retea, imprimante, mentenanta, camere IP etc."
                  style={styles.textarea}
                />
                <button
  style={styles.submitBtn}
  onClick={async () => {
    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("Solicitarea a fost trimisa!");
    } else {
      alert("Eroare la trimitere!");
    }
  }}
>
  Trimite solicitarea
</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        <div style={styles.containerWideFooter}>
          <div>© {year} One Network Click. Toate drepturile rezervate.</div>
          <div style={styles.footerLinks}>
            <a href="#servicii" style={styles.footerLink}>Servicii</a>
            <a href="#abonamente" style={styles.footerLink}>Abonamente</a>
            <a href="#contact" style={styles.footerLink}>Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    background: "#f8fbff",
    color: "#0f172a",
    fontFamily: "Arial, sans-serif",
    margin: 0,
  },
 header: {
  backgroundImage: "linear-gradient(to right, rgba(5,10,25,0.9) 0%, rgba(5,10,25,0.7) 40%, rgba(5,10,25,0.3) 100%), url('/fundal.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  color: "#ffffff",
  padding: "10px 20px 90px",

  },
  containerWide: {
    maxWidth: "1280px",
    margin: "0 auto",
  },
  containerWideFooter: {
    maxWidth: "1280px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    gap: "16px",
    flexWrap: "wrap",
  },
  container: {
    maxWidth: "1180px",
    margin: "0 auto",
  },
  containerNarrow: {
    maxWidth: "920px",
    margin: "0 auto",
  },
  navbar: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "20px",
  flexWrap: "wrap",
  marginBottom: "56px",
  marginTop: "-130px"
},
  logo: {
    fontSize: "28px",
    fontWeight: 800,
    letterSpacing: "0.5px",
  },
  logoSub: {
    fontSize: "18px",
    color: "#bfdbfe",
    marginTop: "4px",
  },
  navLinks: {
    display: "flex",
    gap: "18px",
    flexWrap: "wrap",
  },
  navLink: {
  color: "#eff6ff",
  textDecoration: "none",
  fontSize: "20px",
  fontWeight: 700,
  letterSpacing: "0.5px",
},
heroGrid: {
  display: "grid",
  gridTemplateColumns: "1fr 650px",
  gap: "22px",
  marginTop: "-100px",
  marginLeft: "40px",
  alignItems: "start",
},
  pill: {
    display: "inline-block",
    padding: "9px 14px",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.15)",
    fontSize: "13px",
    marginBottom: "18px",
  },
heroTitle: {
  fontSize: "44px",
  fontWeight: 900,
  letterSpacing: "1px",
  lineHeight: 1.2,
  margin: "0 0 20px",
  textTransform: "uppercase",
  color: "#ffffff",
  marginTop: "-40px",
  textShadow: "0px 8px 35px rgba(0,0,0,0.85), 0px 2px 10px rgba(0,0,0,0.7)",
  maxWidth: "1000px",
},
  heroAccent: {
    color: "#93c5fd",
  },
 heroText: {
    fontSize: "18px",
    lineHeight: 1.75,
    color: "#dbeafe",
    maxWidth: "760px",
    marginBottom: "24px",
  },
  ctaRow: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
    marginBottom: "28px",
  },
  primaryBtn: {
    textDecoration: "none",
    background: "#fff",
    color: "#1d4ed8",
    padding: "14px 22px",
    borderRadius: "12px",
    fontWeight: 700,
  },
  secondaryBtn: {
    textDecoration: "none",
    color: "#1d4ed8",
    border: "1px solid rgba(255,255,255,0.28)",
    padding: "14px 22px",
    borderRadius: "12px",
    fontWeight: 700,
    background: "rgba(255,255,255,0.06)",
  },
  metricsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "14px",
  },
  metricCard: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(172, 113, 113, 0.12)",
    borderRadius: "16px",
    padding: "16px",
  },
  metricTitle: {
    fontWeight: 700,
    marginBottom: "6px",
  },
  metricText: {
    color: "#dbeafe",
    fontSize: "14px",
    lineHeight: 1.5,
  },
heroPanel: {
  background: "rgba(255,255,255,0.10)",
  border: "1px solid rgba(255,255,255,0.15)",
  borderRadius: "24px",
  padding: "36px",
  backdropFilter: "blur(10px)",
  width: "450px",
  justifySelf: "end",
  boxShadow: "0 12px 32px rgba(0,0,0,0.28)",
},
  heroPanelTop: {
    fontSize: "22px",
    fontWeight: 700,
    marginBottom: "18px",
  },
  checkItem: {
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
    padding: "10px 0",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    color: "#eff6ff",
  },
  checkDot: {
    width: "24px",
    height: "24px",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.16)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    flexShrink: 0,
  },
  heroInfoBox: {
    marginTop: "18px",
    padding: "16px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.08)",
  },
  heroInfoTitle: {
    fontWeight: 700,
    marginBottom: "6px",
  },
  heroInfoText: {
    color: "#dbeafe",
    lineHeight: 1.6,
    fontSize: "14px",
  },
  section: {
    padding: "84px 20px",
  },
  altSection: {
    padding: "84px 20px",
    background: "#eef5ff",
  },
  sectionHead: {
    textAlign: "center",
    marginBottom: "40px",
  },
  sectionEyebrow: {
    color: "#9225eb",
    fontWeight: 1000,
    marginBottom: "10px",
    textTransform: "uppercase",
    fontSize: "21px",
    letterSpacing: "0.8px",
  },
  sectionEyebrowLight: {
    color: "#93c5fd",
    fontWeight: 700,
    marginBottom: "10px",
    textTransform: "uppercase",
    fontSize: "13px",
    letterSpacing: "0.8px",
  },
  sectionTitle: {
    fontSize: "40px",
    margin: "0 0 12px",
  },
  sectionText: {
    color: "#475569",
    fontSize: "17px",
    lineHeight: 1.75,
    maxWidth: "820px",
    margin: "0 auto",
  },
  whatsappHeaderBtn: {
  background: "#25D366",
  color: "#fff",
  textDecoration: "none",
  padding: "10px 16px",
  borderRadius: "999px",
  fontWeight: 600,
  fontSize: "15px",
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  transform: "translateY(-6px)",
  boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
},
  serviceGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "22px",
  },
  serviceCard: {
    background: "#fff",
    borderRadius: "22px",
    padding: "24px",
    border: "1px solid #dbeafe",
    boxShadow: "0 8px 22px rgba(15, 23, 42, 0.05)",
  },
  serviceTitle: {
    fontSize: "24px",
    marginTop: 0,
    marginBottom: "12px",
  },
  serviceText: {
    color: "#475569",
    lineHeight: 1.7,
    marginBottom: "14px",
  },
  bulletWrap: {
    display: "grid",
    gap: "10px",
  },
  bulletItem: {
    color: "#1e293b",
    lineHeight: 1.5,
  },
  twoCol: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "28px",
    alignItems: "start",
  },
  advantageList: {
    display: "grid",
    gap: "14px",
  },
  advantageCard: {
    background: "#fff",
    borderRadius: "16px",
    padding: "16px 18px",
    border: "1px solid #dbeafe",
    boxShadow: "0 5px 14px rgba(37, 99, 235, 0.05)",
  },
  processGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "20px",
  },
  processCard: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "20px",
    padding: "22px",
  },
  processNo: {
    width: "50px",
    height: "50px",
    borderRadius: "999px",
    background: "#2563eb",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 800,
    marginBottom: "16px",
  },
  processTitle: {
    marginTop: 0,
    fontSize: "22px",
  },
  processText: {
    color: "#475569",
    lineHeight: 1.7,
    marginBottom: 0,
  },
  planGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "22px",
  },
  planCard: {
    background: "#fff",
    borderRadius: "22px",
    padding: "26px",
    border: "1px solid #dbeafe",
    boxShadow: "0 8px 22px rgba(15, 23, 42, 0.05)",
  },
  planCardHighlighted: {
    background: "linear-gradient(180deg, #1d4ed8 0%, #133a9a 100%)",
    color: "#fff",
    border: "1px solid #1d4ed8",
  },
  planName: {
    fontSize: "24px",
    fontWeight: 800,
    marginBottom: "8px",
  },
  planPrice: {
    fontSize: "30px",
    fontWeight: 800,
    marginBottom: "8px",
  },
  planSubtitle: {
    fontSize: "15px",
    lineHeight: 1.6,
    marginBottom: "18px",
    opacity: 0.9,
  },
  planFeatures: {
    display: "grid",
    gap: "10px",
    marginBottom: "22px",
  },
  planFeature: {
    lineHeight: 1.6,
  },
  planBtnLight: {
    display: "inline-block",
    textDecoration: "none",
    background: "#2563eb",
    color: "#fff",
    padding: "12px 18px",
    borderRadius: "12px",
    fontWeight: 700,
  },
  planBtnDark: {
    display: "inline-block",
    textDecoration: "none",
    background: "#fff",
    color: "#1d4ed8",
    padding: "12px 18px",
    borderRadius: "12px",
    fontWeight: 700,
  },
  faqWrap: {
    display: "grid",
    gap: "14px",
  },
  faqItem: {
    background: "#fff",
    borderRadius: "18px",
    border: "1px solid #e2e8f0",
    overflow: "hidden",
  },
  faqButton: {
    width: "100%",
    background: "#fff",
    border: "none",
    padding: "18px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "17px",
    fontWeight: 700,
    cursor: "pointer",
    textAlign: "left",
  },
  faqPlus: {
    fontSize: "28px",
    lineHeight: 1,
    color: "#2563eb",
    marginLeft: "16px",
  },
  faqAnswer: {
    padding: "0 20px 18px",
    color: "#475569",
    lineHeight: 1.7,
  },
  contactSection: {
    padding: "84px 20px",
    background: "linear-gradient(135deg, #071226 0%, #0f2c66 50%, #1d4ed8 100%)",
    color: "#fff",
  },
  contactGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "28px",
    alignItems: "start",
  },
  contactTitle: {
    fontSize: "42px",
    margin: "0 0 14px",
  },
  contactText: {
    color: "#dbeafe",
    lineHeight: 1.8,
    fontSize: "17px",
  },
  contactInfoList: {
    marginTop: "24px",
    lineHeight: 2,
    color: "#eff6ff",
  },
  formCard: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.14)",
    borderRadius: "24px",
    padding: "24px",
    backdropFilter: "blur(10px)",
  },
  formTitle: {
    marginTop: 0,
    fontSize: "26px",
  },
  formGrid: {
    display: "grid",
    gap: "14px",
    marginTop: "18px",
  },
  input: {
    width: "100%",
    height: "48px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.18)",
    background: "rgba(255,255,255,0.08)",
    color: "#fff",
    padding: "0 14px",
    outline: "none",
  },
  textarea: {
    width: "100%",
    minHeight: "140px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.18)",
    background: "rgba(255,255,255,0.08)",
    color: "#fff",
    padding: "14px",
    outline: "none",
    resize: "vertical",
  },
  submitBtn: {
    height: "50px",
    borderRadius: "12px",
    border: "none",
    background: "#fff",
    color: "#1d4ed8",
    fontWeight: 800,
    cursor: "pointer",
  },
  footer: {
    padding: "24px 20px",
    background: "#06101f",
    color: "#cbd5e1",
    fontSize: "14px",
  },
  footerLinks: {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap",
  },
  footerLink: {
    color: "#cbd5e1",
    textDecoration: "none",
  },
};
