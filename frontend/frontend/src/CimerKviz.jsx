import { useState, useEffect } from 'react';
import './CimerKviz.css';

const KITERJESZTESEK = ['.png', '.jpg', '.jpeg', '.webp', '.svg', '.avif', '.jfif'];
const IDO_KORLAT = 25;

const OraIkon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2.5 2.5" />
    <path d="M9 2h6" />
    <path d="M12 2v3" />
  </svg>
);

function KlubCimerKep({ alapUtvonal, klubNev, felfedve }) {
  const [extIndex, setExtIndex] = useState(0);

  if (!alapUtvonal || extIndex >= KITERJESZTESEK.length) {
    return <span style={{ fontSize: '4rem' }}>🛡️</span>;
  }

  return (
    <img
      src={`${alapUtvonal}${KITERJESZTESEK[extIndex]}`}
      alt={klubNev}
      className={`cimer-kviz-kep ${felfedve ? 'felfedve' : ''}`}
      onError={() => setExtIndex((prev) => prev + 1)}
    />
  );
}

export default function CimerKviz() {
  const [klubok, setKlubok] = useState([]);
  const [index, setIndex] = useState(0);
  const [pontszam, setPontszam] = useState(0);
  const [valasztottBetuk, setValasztottBetuk] = useState([]);
  const [kevertBetuk, setKevertBetuk] = useState([]);
  const [mutatTipp, setMutatTipp] = useState(false);
  const [visszajelzes, setVisszajelzes] = useState(null);
  const [hatralevoIdo, setHatralevoIdo] = useState(IDO_KORLAT);
  const [vege, setVege] = useState(false);
  const [betoltes, setBetoltes] = useState(true);

  const tisztaNev = (nev) => nev.toUpperCase().replace(/[^A-ZÁÉÍÓÖŐÚÜŰ]/g, '');

  const korElokeszitese = (klubAdat) => {
    const cel = tisztaNev(klubAdat.klub);
    const extraBetuk = 'ABCDEFGHJKLMNPRSTVZ';
    let betuLista = cel.split('');
    while (betuLista.length < Math.max(12, cel.length + 4)) {
      const veletlen = extraBetuk[Math.floor(Math.random() * extraBetuk.length)];
      betuLista.push(veletlen);
    }
    const kevert = betuLista
      .map((betu, idx) => ({ id: idx, betu, hasznalt: false }))
      .sort(() => Math.random() - 0.5);

    setValasztottBetuk(Array(cel.length).fill(null));
    setKevertBetuk(kevert);
    setMutatTipp(false);
    setVisszajelzes(null);
    setHatralevoIdo(IDO_KORLAT);
  };

  const jatekBetoltese = () => {
    setBetoltes(true);
    fetch('http://localhost:3000/api/parosito')
      .then((res) => res.json())
      .then((data) => {
        setKlubok(data);
        setIndex(0);
        setPontszam(0);
        setVege(false);
        if (data.length > 0) korElokeszitese(data[0]);
        setBetoltes(false);
      })
      .catch(() => setBetoltes(false));
  };

  useEffect(() => {
    jatekBetoltese();
  }, []);

  useEffect(() => {
    if (betoltes || vege || visszajelzes || klubok.length === 0) return;

    if (hatralevoIdo <= 0) {
      setVisszajelzes({
        tipus: 'rossz',
        szoveg: `⏰ Lejárt az idő! A helyes megfejtés: ${klubok[index].klub}`,
      });
      return;
    }

    const idozito = setTimeout(() => {
      setHatralevoIdo((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(idozito);
  }, [hatralevoIdo, betoltes, vege, visszajelzes, klubok, index]);

  const betuKattintas = (kocka) => {
    if (visszajelzes || kocka.hasznalt) return;
    const uresHely = valasztottBetuk.findIndex((x) => x === null);
    if (uresHely === -1) return;

    const ujValasztott = [...valasztottBetuk];
    ujValasztott[uresHely] = kocka;
    setValasztottBetuk(ujValasztott);

    setKevertBetuk((prev) =>
      prev.map((k) => (k.id === kocka.id ? { ...k, hasznalt: true } : k))
    );

    if (!ujValasztott.includes(null)) {
      const beirtSzo = ujValasztott.map((k) => k.betu).join('');
      const helyesSzo = tisztaNev(klubok[index].klub);
      if (beirtSzo === helyesSzo) {
        setPontszam((prev) => prev + 1);
        setVisszajelzes({ tipus: 'jo', szoveg: `Helyes! Ez a(z) ${klubok[index].klub} címere!` });
      } else {
        setVisszajelzes({ tipus: 'rossz', szoveg: `Nem talált! A helyes klub: ${klubok[index].klub}` });
      }
    }
  };

  const rekeszTorles = (rekeszIndex) => {
    if (visszajelzes || !valasztottBetuk[rekeszIndex]) return;
    const toroltKocka = valasztottBetuk[rekeszIndex];

    const ujValasztott = [...valasztottBetuk];
    ujValasztott[rekeszIndex] = null;
    setValasztottBetuk(ujValasztott);

    setKevertBetuk((prev) =>
      prev.map((k) => (k.id === toroltKocka.id ? { ...k, hasznalt: false } : k))
    );
  };

  const egyBetuSegitseg = () => {
    if (visszajelzes) return;
    const cel = tisztaNev(klubok[index].klub);
    const uresIndex = valasztottBetuk.findIndex((x, i) => !x || x.betu !== cel[i]);
    if (uresIndex === -1) return;

    const keresettBetu = cel[uresIndex];
    const elerhetoKocka = kevertBetuk.find((k) => !k.hasznalt && k.betu === keresettBetu);
    if (elerhetoKocka) {
      if (valasztottBetuk[uresIndex]) {
        rekeszTorles(uresIndex);
      }
      const ujValasztott = [...valasztottBetuk];
      ujValasztott[uresIndex] = elerhetoKocka;
      setValasztottBetuk(ujValasztott);
      setKevertBetuk((prev) =>
        prev.map((k) => (k.id === elerhetoKocka.id ? { ...k, hasznalt: true } : k))
      );

      if (!ujValasztott.includes(null)) {
        const beirtSzo = ujValasztott.map((k) => k.betu).join('');
        if (beirtSzo === cel) {
          setPontszam((prev) => prev + 1);
          setVisszajelzes({ tipus: 'jo', szoveg: `Helyes! Ez a(z) ${klubok[index].klub} címere!` });
        }
      }
    }
  };

  const kovetkezoCimer = () => {
    if (index + 1 < klubok.length) {
      const kov = index + 1;
      setIndex(kov);
      korElokeszitese(klubok[kov]);
    } else {
      setVege(true);
    }
  };

  if (betoltes) return <h2>Betöltés...</h2>;
  if (klubok.length === 0) return <h2>Nincsenek klubok az adatbázisban!</h2>;

  const aktualis = klubok[index];

  return vege ? (
    <div className="eredmeny">
      <h2>Vége a Címer Kvíznek!</h2>
      <p className="pont-szoveg">
        Elért pontszám: <strong>{pontszam} / {klubok.length}</strong>
      </p>
      <button className="ujra-gomb" onClick={jatekBetoltese}>Új játék</button>
    </div>
  ) : (
    <div className="cimer-kviz-doboz">
      <div className="info">
        <span>Címer: {index + 1} / {klubok.length}</span>
        <span className={`ido-jelzo ${hatralevoIdo <= 5 && !visszajelzes ? 'surgos' : ''}`}>
          <OraIkon /> {hatralevoIdo} mp
        </span>
        <span>Pontszám: {pontszam}</span>
      </div>

      <h2>Melyik csapat címere ez?</h2>

      <div className="cimer-kirakat">
        <KlubCimerKep
          key={aktualis.id}
          alapUtvonal={aktualis.klub_logo}
          klubNev={aktualis.klub}
          felfedve={!!visszajelzes}
        />
      </div>

      {mutatTipp && aktualis.tipp && (
        <div className="cimer-tipp-sav">💡 Tipp: {aktualis.tipp}</div>
      )}

      {visszajelzes && (
        <div className={`kve-visszajelzes ${visszajelzes.tipus}`}>
          {visszajelzes.szoveg}
        </div>
      )}

      {/* KIRAKO REKESZEK */}
      <div className="kirako-rekeszek">
        {valasztottBetuk.map((kocka, idx) => (
          <button
            key={idx}
            className={`rekesz-gomb ${kocka ? 'kitoltve' : ''}`}
            onClick={() => rekeszTorles(idx)}
            disabled={!!visszajelzes}
          >
            {kocka ? kocka.betu : ''}
          </button>
        ))}
      </div>

      {/* SEGITSEG GOMBOK */}
      {!visszajelzes && (
        <div className="segitseg-sav">
          <button className="segitseg-gomb" onClick={() => setMutatTipp(true)} disabled={mutatTipp}>
            💡 Liga tipp
          </button>
          <button className="segitseg-gomb" onClick={egyBetuSegitseg}>
            ✨ 1 betű felfedése
          </button>
        </div>
      )}

      {/* VALASZTHATO BETUKOCKAK */}
      {!visszajelzes ? (
        <div className="betu-kockak-racs">
          {kevertBetuk.map((kocka) => (
            <button
              key={kocka.id}
              className={`betu-kocka ${kocka.hasznalt ? 'hasznalt' : ''}`}
              onClick={() => betuKattintas(kocka)}
              disabled={kocka.hasznalt}
            >
              {kocka.betu}
            </button>
          ))}
        </div>
      ) : (
        <div className="kovetkezo-sor">
          <button className="kovetkezo-gomb" onClick={kovetkezoCimer}>
            Következő
          </button>
        </div>
      )}
    </div>
  );
}
