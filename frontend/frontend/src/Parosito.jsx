import { useState, useEffect } from 'react';
import './Parosito.css';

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

function KlubLogo({ alapUtvonal, klubNev }) {
  const [extIndex, setExtIndex] = useState(0);

  if (!alapUtvonal || extIndex >= KITERJESZTESEK.length) {
    return <span className="klub-pajzs">🛡️</span>;
  }

  return (
    <img
      src={`${alapUtvonal}${KITERJESZTESEK[extIndex]}`}
      alt={klubNev}
      className="klub-logo-kep"
      onError={() => setExtIndex((prev) => prev + 1)}
    />
  );
}

function JatekosKep({ alapUtvonal, jatekosNev }) {
  const [extIndex, setExtIndex] = useState(0);

  if (!alapUtvonal || extIndex >= KITERJESZTESEK.length) {
    return <span className="jatekos-ikon">⚽</span>;
  }

  return (
    <img
      src={`${alapUtvonal}${KITERJESZTESEK[extIndex]}`}
      alt={jatekosNev}
      className="jatekos-avatar"
      onError={() => setExtIndex((prev) => prev + 1)}
    />
  );
}

export default function Parosito() {
  const [parok, setParok] = useState([]);
  const [kevertKlubok, setKevertKlubok] = useState([]);
  const [huzottJatekos, setHuzottJatekos] = useState(null);
  const [parositott, setParositott] = useState({});
  const [hibakSzama, setHibakSzama] = useState(0);
  const [uzenet, setUzenet] = useState(null);
  const [hatralevoIdo, setHatralevoIdo] = useState(IDO_KORLAT);
  const [idoLejart, setIdoLejart] = useState(false);
  const [betoltes, setBetoltes] = useState(true);

  const parositoBetoltese = () => {
    setBetoltes(true);
    fetch('http://localhost:3000/api/parosito')
      .then((res) => res.json())
      .then((data) => {
        setParok(data);
        const klubok = data
          .map((item) => ({ klub: item.klub, logo: item.klub_logo }))
          .sort(() => Math.random() - 0.5);
        setKevertKlubok(klubok);
        setParositott({});
        setHibakSzama(0);
        setUzenet(null);
        setHatralevoIdo(IDO_KORLAT);
        setIdoLejart(false);
        setBetoltes(false);
      })
      .catch(() => setBetoltes(false));
  };

  useEffect(() => {
    parositoBetoltese();
  }, []);

  const elerhetoJatekosok = parok.filter(
    (p) => !Object.values(parositott).includes(p.jatekos)
  );
  const kesz = parok.length > 0 && elerhetoJatekosok.length === 0;

  useEffect(() => {
    if (betoltes || kesz || idoLejart || parok.length === 0) return;

    if (hatralevoIdo <= 0) {
      setIdoLejart(true);
      return;
    }

    const idozito = setTimeout(() => {
      setHatralevoIdo((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(idozito);
  }, [hatralevoIdo, betoltes, kesz, idoLejart, parok.length]);

  const handleDrop = (celKlub) => {
    if (!huzottJatekos || idoLejart) return;

    const helyesPar = parok.find((p) => p.jatekos === huzottJatekos);
    if (helyesPar && helyesPar.klub === celKlub) {
      setParositott((prev) => ({ ...prev, [celKlub]: huzottJatekos }));
      setUzenet({ tipus: 'jo', szoveg: `Helyes! ${huzottJatekos} a(z) ${celKlub} játékosa!` });
    } else {
      setHibakSzama((prev) => prev + 1);
      setUzenet({ tipus: 'rossz', szoveg: `Nem jó! ${huzottJatekos} nem itt játszik.` });
    }
    setHuzottJatekos(null);
  };

  if (betoltes) return <h2>Betöltés...</h2>;

  return (
    <div className="parosito-doboz">
      <div className="info">
        <span>Találatok: {Object.keys(parositott).length} / {parok.length}</span>
        <span className={`ido-jelzo ${hatralevoIdo <= 5 && !kesz ? 'surgos' : ''}`}>
          <OraIkon /> {hatralevoIdo} mp
        </span>
        <span>Hibás húzások: {hibakSzama}</span>
      </div>

      {uzenet && !kesz && !idoLejart && (
        <div className={`azonnali-uzenet ${uzenet.tipus}`}>
          {uzenet.szoveg}
        </div>
      )}

      {kesz ? (
        <div className="eredmeny">
          <h2>Gratulálok, mindenkit a helyére húztál!</h2>
          <p className="pont-szoveg">
            Maradék idő: <strong>{hatralevoIdo} mp</strong> | Hibás próbálkozások: <strong>{hibakSzama}</strong>
          </p>
          <button className="ujra-gomb" onClick={parositoBetoltese}>Újra keverés</button>
        </div>
      ) : idoLejart ? (
        <div className="eredmeny">
          <h2>⏰ Lejárt az idő!</h2>
          <p className="pont-szoveg">
            Sikerült párosítani: <strong>{Object.keys(parositott).length} / {parok.length}</strong> játékost.
          </p>
          <button className="ujra-gomb" onClick={parositoBetoltese}>Újra keverés</button>
        </div>
      ) : (
        <>
          <h2>Húzd a játékos kártyáját a csapatához!</h2>
          <div className="parosito-terulet">
            <div className="oszlop">
              <h3>Játékosok</h3>
              {elerhetoJatekosok.map((item) => (
                <div
                  key={item.id}
                  className="huzhato-kartya-kepes"
                  draggable
                  onDragStart={() => setHuzottJatekos(item.jatekos)}
                >
                  <JatekosKep alapUtvonal={item.kep_url} jatekosNev={item.jatekos} />
                  <span>{item.jatekos}</span>
                </div>
              ))}
            </div>
            <div className="oszlop">
              <h3>Csapatok</h3>
              {kevertKlubok.map((item) => {
                const talalat = parositott[item.klub];
                return (
                  <div
                    key={item.klub}
                    className={`cel-zona ${talalat ? 'kesz' : ''}`}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDrop(item.klub)}
                  >
                    <div className="klub-fejlec">
                      <KlubLogo alapUtvonal={item.logo} klubNev={item.klub} />
                      <strong>{item.klub}</strong>
                    </div>
                    <span className={talalat ? 'parositott-nev' : 'helyorzo'}>
                      {talalat || 'Húzd ide a játékost...'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
