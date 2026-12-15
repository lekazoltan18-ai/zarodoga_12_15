import { useState, useEffect } from 'react';
import './KiVagyokEn.css';

const KITERJESZTESEK = ['.png', '.jpg', '.jpeg', '.webp', '.svg', '.avif', '.jfif'];
const IDO_KORLAT = 30;

const OraIkon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2.5 2.5" />
    <path d="M9 2h6" />
    <path d="M12 2v3" />
  </svg>
);

function FelfedettPortre({ alapUtvonal, jatekosNev }) {
  const [extIndex, setExtIndex] = useState(0);

  if (!alapUtvonal || extIndex >= KITERJESZTESEK.length) {
    return (
      <div className="sziluett-kartya">
        <span className="kerdojel">⚽</span>
        <p>{jatekosNev}</p>
      </div>
    );
  }

  return (
    <img
      src={`${alapUtvonal}${KITERJESZTESEK[extIndex]}`}
      alt={jatekosNev}
      className="felfedett-kep"
      onError={() => setExtIndex((prev) => prev + 1)}
    />
  );
}

export default function KiVagyokEn() {
  const [feladvanyok, setFeladvanyok] = useState([]);
  const [index, setIndex] = useState(0);
  const [pontszam, setPontszam] = useState(0);
  const [tipp, setTipp] = useState('');
  const [visszajelzes, setVisszajelzes] = useState(null);
  const [hatralevoIdo, setHatralevoIdo] = useState(IDO_KORLAT);
  const [vege, setVege] = useState(false);
  const [betoltes, setBetoltes] = useState(true);

  const kveBetoltese = () => {
    setBetoltes(true);
    fetch('http://localhost:3000/api/kivagyoken')
      .then((res) => res.json())
      .then((data) => {
        setFeladvanyok(data);
        setIndex(0);
        setPontszam(0);
        setTipp('');
        setVisszajelzes(null);
        setHatralevoIdo(IDO_KORLAT);
        setVege(false);
        setBetoltes(false);
      })
      .catch(() => setBetoltes(false));
  };

  useEffect(() => {
    kveBetoltese();
  }, []);

  useEffect(() => {
    if (betoltes || vege || visszajelzes || feladvanyok.length === 0) return;

    if (hatralevoIdo <= 0) {
      setVisszajelzes({
        tipus: 'rossz',
        szoveg: `⏰ Lejárt az idő! A helyes megfejtés: ${feladvanyok[index].megoldas}`,
      });
      return;
    }

    const idozito = setTimeout(() => {
      setHatralevoIdo((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(idozito);
  }, [hatralevoIdo, betoltes, vege, visszajelzes, feladvanyok, index]);

  const ekezetNelkul = (szoveg) =>
    szoveg.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const tippKuldes = (e) => {
    e.preventDefault();
    if (!tipp.trim() || visszajelzes) return;

    const aktualis = feladvanyok[index];
    const joE = ekezetNelkul(tipp) === ekezetNelkul(aktualis.megoldas);

    if (joE) {
      setPontszam((prev) => prev + 1);
      setVisszajelzes({ tipus: 'jo', szoveg: `Helyes! Valóban ${aktualis.megoldas} története volt!` });
    } else {
      setVisszajelzes({ tipus: 'rossz', szoveg: `Nem talált! A helyes megfejtés: ${aktualis.megoldas}` });
    }
  };

  const kovetkezoTortenet = () => {
    setTipp('');
    setVisszajelzes(null);
    setHatralevoIdo(IDO_KORLAT);
    if (index + 1 < feladvanyok.length) {
      setIndex(index + 1);
    } else {
      setVege(true);
    }
  };

  if (betoltes) return <h2>Betöltés...</h2>;
  if (feladvanyok.length === 0) return <h2>Nincsenek feladványok az adatbázisban!</h2>;

  const aktualis = feladvanyok[index];

  return vege ? (
    <div className="eredmeny">
      <h2>Vége a játéknak!</h2>
      <p className="pont-szoveg">
        Elért pontszám: <strong>{pontszam} / {feladvanyok.length}</strong>
      </p>
      <button className="ujra-gomb" onClick={kveBetoltese}>Új játék</button>
    </div>
  ) : (
    <div className="kve-doboz">
      <div className="info">
        <span>Történet: {index + 1} / {feladvanyok.length}</span>
        <span className={`ido-jelzo ${hatralevoIdo <= 5 && !visszajelzes ? 'surgos' : ''}`}>
          <OraIkon /> {hatralevoIdo} mp
        </span>
        <span>Pontszám: {pontszam}</span>
      </div>

      <h2>Ki vagyok én?</h2>

      <div className="kve-tartalom">
        <div className="rejtely-kep-doboz">
          {!visszajelzes ? (
            <div className="sziluett-kartya">
              <svg
                width="100"
                height="100"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://w3.org"
                style={{ marginBottom: '12px' }}
              >
                <defs>
                  <linearGradient id="kveKartyaGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#00f0ff" />
                    <stop offset="100%" stopColor="#9d4edd" />
                  </linearGradient>
                </defs>
                <circle cx="24" cy="24" r="20" fill="#001875" stroke="url(#kveKartyaGrad)" strokeWidth="2.8" />
                <circle cx="24" cy="17" r="6" stroke="#00f0ff" strokeWidth="2.5" />
                <path
                  d="M13 36C13 30.5 17.8 27 24 27C30.2 27 35 30.5 35 36"
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <p>Tippelj a leírás alapján!</p>
            </div>
          ) : (
            <FelfedettPortre alapUtvonal={aktualis.kep_url} jatekosNev={aktualis.megoldas} />
          )}
        </div>

        <div className="tortenet-kartya">
          <p>{aktualis.tortenet}</p>
        </div>
      </div>

      {visszajelzes && (
        <div className={`kve-visszajelzes ${visszajelzes.tipus}`}>
          {visszajelzes.szoveg}
        </div>
      )}

      {!visszajelzes ? (
        <form onSubmit={tippKuldes} className="tipp-urlap">
          <input
            type="text"
            className="tipp-input"
            placeholder="Írd be a játékos teljes nevét..."
            value={tipp}
            onChange={(e) => setTipp(e.target.value)}
          />
          <button type="submit" className="ujra-gomb">
            Tipp beküldése
          </button>
        </form>
      ) : (
        <div className="kovetkezo-sor">
          <button className="kovetkezo-gomb" onClick={kovetkezoTortenet}>
            Következő
          </button>
        </div>
      )}
    </div>
  );
}
