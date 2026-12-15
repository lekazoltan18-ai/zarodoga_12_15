import { useState, useEffect } from 'react';
import './Bunteto.css';
import blLabda from './ball logo.webp';

const CELPONTOK = [
  'Bal felső',
  'Közép felső',
  'Jobb felső',
  'Bal alsó',
  'Közép alsó',
  'Jobb alsó',
];
const IDO_KORLAT = 15;

const OraIkon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2.5 2.5" />
    <path d="M9 2h6" />
    <path d="M12 2v3" />
  </svg>
);

const LabdaIkon = ({ meret = 32, alsoMargo = '6px' }) => (
  <img
    src={blLabda}
    alt="BL labda"
    style={{
      width: `${meret}px`,
      height: `${meret}px`,
      borderRadius: '50%',
      objectFit: 'cover',
      marginBottom: alsoMargo,
      border: '1.5px solid #00f0ff',
      flexShrink: 0,
    }}
  />
);

const KapusKesztyuIkon = () => (
  <svg
    width="26"
    height="26"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://w3.org"
    style={{ flexShrink: 0 }}
  >
    <path
      d="M7 13V6.5C7 5.67 7.67 5 8.5 5C9.33 5 10 5.67 10 6.5V11M10 11V4.5C10 3.67 10.67 3 11.5 3C12.33 3 13 3.67 13 4.5V11M13 11V5.5C13 4.67 13.67 4 14.5 4C15.33 4 16 4.67 16 5.5V12M16 12V7.5C16 6.67 16.67 6 17.5 6C18.33 6 19 6.67 19 7.5V15C19 18.31 16.31 21 13 21H10.5C7.8 21 5.8 19.3 4.8 16.8L3.4 13.5C3.05 12.68 3.45 11.73 4.28 11.4C5.05 11.1 5.93 11.45 6.3 12.2L7 13.5"
      fill="#ffffff"
      fillOpacity="0.18"
      stroke="#ffffff"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M8.5 18H15.5" stroke="#ffccd5" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export default function Bunteto() {
  const [kerdesek, setKerdesek] = useState([]);
  const [korIndex, setKorIndex] = useState(0);
  const [valasztottIrany, setValasztottIrany] = useState(null);
  const [valasztottBetu, setValasztottBetu] = useState(null);
  const [idoLejart, setIdoLejart] = useState(false);
  const [hatralevoIdo, setHatralevoIdo] = useState(IDO_KORLAT);
  const [lovesek, setLovesek] = useState([]);
  const [vege, setVege] = useState(false);
  const [betoltes, setBetoltes] = useState(true);

  const parbajInditasa = () => {
    setBetoltes(true);
    fetch('http://localhost:3000/api/kerdesek')
      .then((res) => res.json())
      .then((data) => {
        setKerdesek(data.slice(0, 10));
        setKorIndex(0);
        setValasztottIrany(null);
        setValasztottBetu(null);
        setIdoLejart(false);
        setHatralevoIdo(IDO_KORLAT);
        setLovesek([]);
        setVege(false);
        setBetoltes(false);
      })
      .catch(() => setBetoltes(false));
  };

  useEffect(() => {
    parbajInditasa();
  }, []);

  const aktualisJatekos = korIndex % 2 === 0 ? 1 : 2;
  const korSzama = Math.floor(korIndex / 2) + 1;

  useEffect(() => {
    if (betoltes || vege || !valasztottIrany || valasztottBetu || idoLejart) return;

    if (hatralevoIdo <= 0) {
      setIdoLejart(true);
      setLovesek((prev) => [
        ...prev,
        {
          id: korIndex,
          jatekos: aktualisJatekos,
          kor: korSzama,
          irany: valasztottIrany,
          golE: false,
        },
      ]);
      return;
    }

    const idozito = setTimeout(() => {
      setHatralevoIdo((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(idozito);
  }, [hatralevoIdo, betoltes, vege, valasztottIrany, valasztottBetu, idoLejart, korIndex, aktualisJatekos, korSzama]);

  const iranyValasztas = (hely) => {
    setValasztottIrany(hely);
    setHatralevoIdo(IDO_KORLAT);
    setIdoLejart(false);
  };

  const valaszLovesre = (betujel) => {
    if (valasztottBetu || idoLejart) return;

    const aktualis = kerdesek[korIndex];
    const golE = betujel === aktualis.helyes_valasz;
    setValasztottBetu(betujel);

    const ujLoves = {
      id: korIndex,
      jatekos: aktualisJatekos,
      kor: korSzama,
      irany: valasztottIrany,
      golE,
    };

    setLovesek([...lovesek, ujLoves]);
  };

  const kovetkezoLoves = () => {
    setValasztottIrany(null);
    setValasztottBetu(null);
    setIdoLejart(false);
    setHatralevoIdo(IDO_KORLAT);
    if (korIndex + 1 < kerdesek.length) {
      setKorIndex(korIndex + 1);
    } else {
      setVege(true);
    }
  };

  if (betoltes) return <h2>Betöltés...</h2>;
  if (kerdesek.length < 10) return <h2>Legalább 10 kérdés kell az adatbázisba a 2 személyes módhoz!</h2>;

  const jatekos1Lovesek = lovesek.filter((l) => l.jatekos === 1);
  const jatekos2Lovesek = lovesek.filter((l) => l.jatekos === 2);

  const golok1 = jatekos1Lovesek.filter((l) => l.golE).length;
  const golok2 = jatekos2Lovesek.filter((l) => l.golE).length;

  const aktualisKerdes = kerdesek[korIndex];
  const lezarva = !!valasztottBetu || idoLejart;

  const gombSzin = (betujel) => {
    if (!lezarva) return '';
    if (betujel === aktualisKerdes.helyes_valasz) return 'helyes';
    if (betujel === valasztottBetu) return 'rossz';
    return '';
  };

  const gyoztesSzoveg = () => {
    if (golok1 > golok2) return '🏆 Az 1. Játékos nyerte a párbajt!';
    if (golok2 > golok1) return '🏆 A 2. Játékos nyerte a párbajt!';
    return '🤝 Döntetlen lett a büntetőpárbaj!';
  };

  return (
    <div className="bunteto-doboz">
      <div className="bl-penalties-tabla">
        <div className={`bl-csapat-oszlop bal ${!vege && aktualisJatekos === 1 ? 'soron-van' : ''}`}>
          <span className="bl-csapat-nev">1. JÁTÉKOS</span>
          <div className="bl-pottyok-sor">
            {[0, 1, 2, 3, 4].map((idx) => {
              const loves = jatekos1Lovesek[idx];
              const allapot = !loves ? '' : loves.golE ? 'gol' : 'vedes';
              return (
                <div key={idx} className={`bl-potty ${allapot}`}>
                  {loves ? (loves.golE ? '✓' : '✕') : ''}
                </div>
              );
            })}
          </div>
        </div>

        <div className="bl-kozep-allas">
          <div className="bl-penalties-cimke">
            <LabdaIkon meret={15} alsoMargo="0px" />
            <span>PENALTIES</span>
          </div>
          <div className="bl-allas-szamok">
            {golok1} - {golok2}
          </div>
        </div>

        <div className={`bl-csapat-oszlop jobb ${!vege && aktualisJatekos === 2 ? 'soron-van' : ''}`}>
          <span className="bl-csapat-nev">2. JÁTÉKOS</span>
          <div className="bl-pottyok-sor">
            {[0, 1, 2, 3, 4].map((idx) => {
              const loves = jatekos2Lovesek[idx];
              const allapot = !loves ? '' : loves.golE ? 'gol' : 'vedes';
              return (
                <div key={idx} className={`bl-potty ${allapot}`}>
                  {loves ? (loves.golE ? '✓' : '✕') : ''}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {vege ? (
        <div className="eredmeny">
          <h2>{gyoztesSzoveg()}</h2>

          <div className="parbaj-osszesito">
            <div className="jatekos-oszlop">
              <h3>1. Játékos lövései</h3>
              {jatekos1Lovesek.map((l) => (
                <div key={l.id} className={`jelveny ${l.golE ? 'gol' : 'vedes'}`}>
                  {l.kor}. lövés ({l.irany}): {l.golE ? 'GÓL' : 'VÉDÉS'}
                </div>
              ))}
            </div>

            <div className="jatekos-oszlop">
              <h3>2. Játékos lövései</h3>
              {jatekos2Lovesek.map((l) => (
                <div key={l.id} className={`jelveny ${l.golE ? 'gol' : 'vedes'}`}>
                  {l.kor}. lövés ({l.irany}): {l.golE ? 'GÓL' : 'VÉDÉS'}
                </div>
              ))}
            </div>
          </div>

          <button className="ujra-gomb" onClick={parbajInditasa}>Új visszavágó</button>
        </div>
      ) : (
        <div>
          <div
            className={`aktiv-jatekos-sav jatekos-${aktualisJatekos}`}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
          >
            <LabdaIkon meret={24} alsoMargo="0px" />
            <span>Most az <strong>{aktualisJatekos}. Játékos</strong> következik!</span>
          </div>

          {!valasztottIrany ? (
            <>
              <h2>Válaszd ki, hova rúgod a labdát!</h2>
              <div className="kapu-keret">
                {CELPONTOK.map((hely) => (
                  <button
                    key={hely}
                    className="celpont-gomb"
                    onClick={() => iranyValasztas(hely)}
                  >
                    <LabdaIkon meret={32} alsoMargo="6px" />
                    <span>{hely}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div>
              <div className="info">
                <span className="loves-info">Célpont: {valasztottIrany}</span>
                <span className={`ido-jelzo ${hatralevoIdo <= 5 && !lezarva ? 'surgos' : ''}`}>
                  <OraIkon /> {hatralevoIdo} mp
                </span>
              </div>

              <h3>{aktualisKerdes.kerdes}</h3>

              {idoLejart && (
                <div
                  className="loves-visszajelzes vedes-banner"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                >
                  <KapusKesztyuIkon />
                  <span>Lejárt az idő! A kapus kivédte a lövést!</span>
                </div>
              )}

              {valasztottBetu && (
                valasztottBetu === aktualisKerdes.helyes_valasz ? (
                  <div className="bl-tv-gol-banner">
                    <div className="bl-gol-fofelirat">
                      <LabdaIkon meret={40} alsoMargo="0px" />
                      <span>G Ó Ó Ó L !</span>
                    </div>
                                        <div className="bl-gol-alfelirat">
                      {aktualisJatekos}. JÁTÉKOS • {valasztottIrany}
                    </div>
                  </div>
                ) : (
                  <div
                    className="loves-visszajelzes vedes-banner"
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                  >
                    <KapusKesztyuIkon />
                    <span>KIVÉDTE! (A kapus megfogta a {aktualisJatekos}. Játékos lövését!)</span>
                  </div>
                )
              )}

              <div className="loves-valaszok">
                {['A', 'B', 'C', 'D'].map((betu) => (
                  <button
                    key={betu}
                    className={`valasz-gomb ${gombSzin(betu)}`}
                    onClick={() => valaszLovesre(betu)}
                    disabled={lezarva}
                  >
                    <strong>{betu}:</strong> {aktualisKerdes[`valasz_${betu.toLowerCase()}`]}
                  </button>
                ))}
              </div>

              {lezarva && (
                <div className="kovetkezo-sor">
                  <button className="kovetkezo-gomb" onClick={kovetkezoLoves}>
                    Következő
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

