import { useState, useEffect } from 'react';
import './Kviz.css';

const KITERJESZTESEK = ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.jfif', '.svg'];
const IDO_KORLAT = 15;

const OraIkon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2.5 2.5" />
    <path d="M9 2h6" />
    <path d="M12 2v3" />
  </svg>
);

export default function Kviz() {
  const [kerdesek, setKerdesek] = useState([]);
  const [aktualisIndex, setAktualisIndex] = useState(0);
  const [pontszam, setPontszam] = useState(0);
  const [kivalasztott, setKivalasztott] = useState(null);
  const [idoLejart, setIdoLejart] = useState(false);
  const [hatralevoIdo, setHatralevoIdo] = useState(IDO_KORLAT);
  const [vege, setVege] = useState(false);
  const [betoltes, setBetoltes] = useState(true);
  const [extIndex, setExtIndex] = useState(0);

  const kerdesekBetoltese = () => {
    setBetoltes(true);
    fetch('http://localhost:3000/api/kerdesek')
      .then((res) => res.json())
      .then((data) => {
        setKerdesek(data.slice(0, 5));
        setAktualisIndex(0);
        setPontszam(0);
        setKivalasztott(null);
        setIdoLejart(false);
        setHatralevoIdo(IDO_KORLAT);
        setExtIndex(0);
        setVege(false);
        setBetoltes(false);
      })
      .catch(() => setBetoltes(false));
  };

  useEffect(() => {
    kerdesekBetoltese();
  }, []);

  useEffect(() => {
    if (betoltes || vege || kivalasztott || idoLejart || kerdesek.length === 0) return;

    if (hatralevoIdo <= 0) {
      setIdoLejart(true);
      return;
    }

    const idozito = setTimeout(() => {
      setHatralevoIdo((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(idozito);
  }, [hatralevoIdo, betoltes, vege, kivalasztott, idoLejart, kerdesek.length]);

  const valaszKezeles = (betujel) => {
    if (kivalasztott || idoLejart) return;

    setKivalasztott(betujel);
    if (betujel === kerdesek[aktualisIndex].helyes_valasz) {
      setPontszam((prev) => prev + 1);
    }
  };

  const kovetkezoKerdes = () => {
    if (aktualisIndex + 1 < kerdesek.length) {
      setAktualisIndex(aktualisIndex + 1);
      setKivalasztott(null);
      setIdoLejart(false);
      setHatralevoIdo(IDO_KORLAT);
      setExtIndex(0);
    } else {
      setVege(true);
    }
  };

  if (betoltes) return <h2>Betöltés...</h2>;
  if (kerdesek.length === 0) return <h2>Nincsenek kérdések az adatbázisban!</h2>;

  const aktualis = kerdesek[aktualisIndex];
  const lezarva = !!kivalasztott || idoLejart;

  const alapNev = aktualis.kep_url
    ? aktualis.kep_url.replace(/\.(jpg|jpeg|png|webp|avif|jfif|svg)$/i, '')
    : null;

  const aktualisKepForras =
    alapNev && extIndex < KITERJESZTESEK.length
      ? `${alapNev}${KITERJESZTESEK[extIndex]}`
      : null;

  const gombSzin = (betu) => {
    if (!lezarva) return '';
    if (betu === aktualis.helyes_valasz) return 'helyes';
    if (betu === kivalasztott) return 'rossz';
    return '';
  };

  return vege ? (
    <div className="eredmeny">
      <h2>Vége a kvíznek!</h2>
      <p className="pont-szoveg">
        Elért pontszám: <strong>{pontszam} / {kerdesek.length}</strong>
      </p>
      <button className="ujra-gomb" onClick={kerdesekBetoltese}>Új játék</button>
    </div>
  ) : (
    <div className="kviz-doboz">
      <div className="info">
        <span>Kérdés: {aktualisIndex + 1} / {kerdesek.length}</span>
        <span className={`ido-jelzo ${hatralevoIdo <= 5 && !lezarva ? 'surgos' : ''}`}>
          <OraIkon /> {hatralevoIdo} mp
        </span>
        <span>Pontszám: {pontszam}</span>
      </div>

      {idoLejart && (
        <div className="azonnali-uzenet rossz">
          ⏰ Lejárt az idő! A helyes válasz zölddel jelölve.
        </div>
      )}

      {aktualisKepForras && (
        <div className="kviz-kep-keret">
          <img
            src={aktualisKepForras}
            alt="Focis illusztráció"
            className="kviz-kep"
            onError={() => setExtIndex((prev) => prev + 1)}
          />
        </div>
      )}

      <h2>{aktualis.kerdes}</h2>

      <div className="valaszok-racs">
        {['A', 'B', 'C', 'D'].map((betu) => (
          <button
            key={betu}
            className={`valasz-gomb ${gombSzin(betu)}`}
            onClick={() => valaszKezeles(betu)}
            disabled={lezarva}
          >
            <strong>{betu}:</strong> {aktualis[`valasz_${betu.toLowerCase()}`]}
          </button>
        ))}
      </div>

      {lezarva && (
        <div className="kovetkezo-sor">
          <button className="kovetkezo-gomb" onClick={kovetkezoKerdes}>
            Következő
          </button>
        </div>
      )}
    </div>
  );
}
