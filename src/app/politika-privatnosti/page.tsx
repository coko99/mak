import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageContent } from "@/components/layout/PageHero";
import { PageHero } from "@/components/layout/PageHero";
import { CartProvider } from "@/components/CartProvider";
import { Toaster } from "@/components/ui/sonner";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Politika privatnosti",
  description: `Politika privatnosti i kolačića sajta ${COMPANY.brand}.`,
};

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="font-heading text-2xl font-medium text-[#111111]">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-base leading-8 text-[#5c5348]">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  const updated = "6. jul 2026.";

  return (
    <CartProvider>
      <Header />
      <PageHero
        label="Pravna obaveštenja"
        title="Politika privatnosti"
        description="Informacije o obradi ličnih podataka i korišćenju kolačića u skladu sa važećim propisima Republike Srbije i Opštom uredbom o zaštiti podataka (GDPR)."
        breadcrumbs={[
          { label: "Početna", href: "/" },
          { label: "Politika privatnosti" },
        ]}
      />
      <PageContent narrow>
        <p className="text-sm text-[#5c5348]">
          Poslednje ažuriranje: <strong className="text-[#111111]">{updated}</strong>
        </p>

        <nav className="premium-panel mt-8 text-sm">
          <p className="text-gold-label">Sadržaj</p>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-[#5c5348]">
            <li>
              <a href="#uvod" className="hover:text-[#D6B25E]">
                Uvod
              </a>
            </li>
            <li>
              <a href="#rukovalac" className="hover:text-[#D6B25E]">
                Rukovalac podataka
              </a>
            </li>
            <li>
              <a href="#podaci" className="hover:text-[#D6B25E]">
                Koje podatke prikupljamo
              </a>
            </li>
            <li>
              <a href="#svrha" className="hover:text-[#D6B25E]">
                Svrha i pravni osnov
              </a>
            </li>
            <li>
              <a href="#kolacici" className="hover:text-[#D6B25E]">
                Kolačići i lokalno skladištenje
              </a>
            </li>
            <li>
              <a href="#deljenje" className="hover:text-[#D6B25E]">
                Deljenje podataka
              </a>
            </li>
            <li>
              <a href="#cuvanje" className="hover:text-[#D6B25E]">
                Rok čuvanja
              </a>
            </li>
            <li>
              <a href="#prava" className="hover:text-[#D6B25E]">
                Vaša prava
              </a>
            </li>
            <li>
              <a href="#kontakt" className="hover:text-[#D6B25E]">
                Kontakt
              </a>
            </li>
          </ol>
        </nav>

        <div className="mt-12 space-y-12">
          <Section id="uvod" title="1. Uvod">
            <p>
              {COMPANY.legalName} ({COMPANY.brand}) poštuje vašu privatnost i
              obrađuje lične podatke transparentno, zakonito i u skladu sa
              Zakonom o zaštiti podataka o ličnosti Republike Srbije i Opštom
              uredbom EU 2016/679 (GDPR), kada je primenjiva.
            </p>
            <p>
              Ova politika objašnjava koje podatke prikupljamo kada koristite
              naš sajt, zašto ih koristimo, koliko dugo ih čuvamo i koja prava
              imate.
            </p>
          </Section>

          <Section id="rukovalac" title="2. Rukovalac podataka">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Naziv:</strong> {COMPANY.legalName}
              </li>
              <li>
                <strong>PIB:</strong> {COMPANY.pib}
              </li>
              <li>
                <strong>Matični broj:</strong> {COMPANY.mb}
              </li>
              <li>
                <strong>Sedište:</strong> Kruševac, Republika Srbija
              </li>
              <li>
                <strong>Email:</strong>{" "}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-[#111111] underline underline-offset-2 hover:text-[#D6B25E]"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li>
                <strong>Telefon:</strong>{" "}
                <a
                  href={COMPANY.phoneHref}
                  className="text-[#111111] underline underline-offset-2 hover:text-[#D6B25E]"
                >
                  {COMPANY.phone}
                </a>
              </li>
            </ul>
          </Section>

          <Section id="podaci" title="3. Koje podatke prikupljamo">
            <p>Možemo obraditi sledeće kategorije podataka:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Podaci za porudžbinu:</strong> ime i prezime, telefon,
                email, grad, adresa, napomena, izabrani proizvodi i cene.
              </li>
              <li>
                <strong>Komunikacioni podaci:</strong> sadržaj poruka koje nam
                pošaljete putem emaila ili telefona.
              </li>
              <li>
                <strong>Tehnički podaci:</strong> IP adresa, tip uređaja,
                pregledač, vreme pristupa — u okviru hosting logova i
                bezbednosnih zapisa.
              </li>
              <li>
                <strong>Podaci o saglasnosti:</strong> vaš izbor u vezi sa
                kolačićima (datum i tip saglasnosti).
              </li>
              <li>
                <strong>Admin pristup:</strong> email i autentifikacioni
                podaci isključivo za ovlašćene zaposlene/partnere u admin
                panelu.
              </li>
            </ul>
            <p>
              Ne prikupljamo namerno podatke dece mladje od 15 godina. Ako
              smatrate da smo takve podatke primili, kontaktirajte nas radi
              brisanja.
            </p>
          </Section>

          <Section id="svrha" title="4. Svrha i pravni osnov obrade">
            <ul className="list-disc space-y-3 pl-5">
              <li>
                <strong>Realizacija porudžbine</strong> — prijem, obrada i
                potvrda porudžbine, komunikacija sa kupcem (ugovor / predugovorne
                radnje).
              </li>
              <li>
                <strong>Slanje obaveštenja emailom</strong> — potvrda
                porudžbine kupcu i obaveštenje firmi (ugovor / legitimni
                interes).
              </li>
              <li>
                <strong>Funkcionisanje sajta</strong> — korpa, bezbednost,
                održavanje (legitiman interes / neophodni kolačići).
              </li>
              <li>
                <strong>Analitika</strong> — samo uz vašu saglasnost, radi
                poboljšanja korisničkog iskustva.
              </li>
              <li>
                <strong>Zakonske obaveze</strong> — računovodstvo i poreski
                propisi, kada je primenjivo.
              </li>
            </ul>
          </Section>

          <Section id="kolacici" title="5. Kolačići i lokalno skladištenje">
            <p>
              Kolačići su male tekstualne datoteke koje pregledač čuva na vašem
              uređaju. Pored kolačića, sajt koristi i{" "}
              <strong>localStorage</strong> za pamćenje korpe.
            </p>

            <div className="overflow-x-auto">
              <table className="legal-table mt-4 w-full min-w-[32rem] text-sm">
                <thead>
                  <tr>
                    <th>Naziv / tip</th>
                    <th>Svrha</th>
                    <th>Trajanje</th>
                    <th>Kategorija</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>mak-cookie-consent</td>
                    <td>Čuva vaš izbor o kolačićima</td>
                    <td>12 meseci</td>
                    <td>Neophodni</td>
                  </tr>
                  <tr>
                    <td>mak-cart (localStorage)</td>
                    <td>Proizvodi u korpi</td>
                    <td>Do brisanja u pregledaču</td>
                    <td>Neophodni</td>
                  </tr>
                  <tr>
                    <td>Supabase auth (admin)</td>
                    <td>Prijava u admin panel</td>
                    <td>Sesija / do odjave</td>
                    <td>Neophodni (admin)</td>
                  </tr>
                  <tr>
                    <td>Analitički kolačići</td>
                    <td>Statistika poseta (samo uz saglasnost)</td>
                    <td>Prema provajderu</td>
                    <td>Analitički</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              Neophodne kolačiće ne možete isključiti jer su potrebni za rad
              sajta. Analitičke kolačiće možete prihvatiti ili odbiti putem
              banera pri prvoj poseti ili kasnije brisanjem saglasnosti u
              pregledaču (localStorage ključ:{" "}
              <code className="text-sm text-[#111111]">mak-cookie-consent</code>
              ).
            </p>
            <p>
              Više o upravljanju kolačićima u vašem pregledaču: Chrome, Firefox,
              Safari, Edge — sekcija Privatnost / Kolačići.
            </p>
          </Section>

          <Section id="deljenje" title="6. Deljenje podataka sa trećim licima">
            <p>
              Podatke delimo samo sa pouzdanim pružaocima usluga, u meri
              potrebnoj za rad sajta:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Supabase</strong> — baza podataka, autentifikacija,
                skladištenje slika (EU/SAD prema njihovim uslovima i SCC
                mehanizmima).
              </li>
              <li>
                <strong>Resend</strong> — slanje email obaveštenja o
                porudžbinama.
              </li>
              <li>
                <strong>Vercel</strong> — hosting sajta i tehnički logovi.
              </li>
            </ul>
            <p>
              Sa ovim partnerima imamo ugovorne odnose ili standardne uslove
              koji uključuju mere zaštite podataka. Ne prodajemo vaše lične
              podatke trećim licima.
            </p>
          </Section>

          <Section id="cuvanje" title="7. Rok čuvanja podataka">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Porudžbine:</strong> dok traje poslovni odnos i u
                rokovima propisanim računovodstvenim i poreskim propisima
                (obično do 5–10 godina, prema vrsti dokumenta).
              </li>
              <li>
                <strong>Marketing / analitika:</strong> do povlačenja
                saglasnosti ili najduže 12 meseci.
              </li>
              <li>
                <strong>Logovi hostinga:</strong> u skladu sa politikom
                provajdera, obično do 30–90 dana.
              </li>
              <li>
                <strong>Saglasnost za kolačiće:</strong> 12 meseci, nakon
                čega se ponovo traži izbor.
              </li>
            </ul>
          </Section>

          <Section id="prava" title="8. Vaša prava">
            <p>U skladu sa važećim propisima imate pravo da:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>zatražite pristup svojim podacima;</li>
              <li>ispravite netačne ili nepotpune podatke;</li>
              <li>zatražite brisanje („pravo na zaborav“), kada je primenjivo;</li>
              <li>ogranite obradu ili uložite prigovor;</li>
              <li>zatražite prenosivost podataka;</li>
              <li>povučete saglasnost u bilo kom trenutku (bez uticaja na
                raniju zakonitu obradu);</li>
              <li>podnesete pritužbu Povereniku za informacije od javnog
                značaja i zaštitu podataka o ličnosti Republike Srbije (
                <a
                  href="https://www.poverenik.rs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#111111] underline underline-offset-2 hover:text-[#D6B25E]"
                >
                  www.poverenik.rs
                </a>
                ).
              </li>
            </ul>
          </Section>

          <Section id="kontakt" title="9. Kontakt za pitanja o privatnosti">
            <p>
              Za ostvarivanje prava ili pitanja u vezi sa ovom politikom
              pišite na{" "}
              <a
                href={`mailto:${COMPANY.email}`}
                className="text-[#111111] underline underline-offset-2 hover:text-[#D6B25E]"
              >
                {COMPANY.email}
              </a>{" "}
              ili nas pozovite na{" "}
              <a
                href={COMPANY.phoneHref}
                className="text-[#111111] underline underline-offset-2 hover:text-[#D6B25E]"
              >
                {COMPANY.phone}
              </a>
              . Odgovor možete očekivati u roku od 30 dana.
            </p>
            <p>
              Zadržavamo pravo da ažuriramo ovu politiku. O značajnim
              promenama obavestićemo putem sajta. Nastavak korišćenja sajta
              nakon objave smatra se prihvatanjem ažurirane verzije, osim
              kada je potrebna nova saglasnost.
            </p>
            <Link href="/kontakt" className="btn-gold-dark mt-4 inline-flex">
              Kontaktirajte nas
            </Link>
          </Section>
        </div>
      </PageContent>
      <Footer />
      <Toaster />
    </CartProvider>
  );
}
