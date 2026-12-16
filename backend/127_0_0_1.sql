-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Gép: 127.0.0.1
-- Létrehozás ideje: 2026. Dec 16. 12:45
-- Kiszolgáló verziója: 10.4.32-MariaDB
-- PHP verzió: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Adatbázis: `focis_kviz`
--
CREATE DATABASE IF NOT EXISTS `focis_kviz` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_hungarian_ci;
USE `focis_kviz`;

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `kerdesek`
--

CREATE TABLE `kerdesek` (
  `id` int(11) NOT NULL,
  `kerdes` varchar(255) NOT NULL,
  `valasz_a` varchar(100) NOT NULL,
  `valasz_b` varchar(100) NOT NULL,
  `valasz_c` varchar(100) NOT NULL,
  `valasz_d` varchar(100) NOT NULL,
  `helyes_valasz` char(1) NOT NULL,
  `kep_url` varchar(500) DEFAULT 'https://unsplash.com'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

--
-- A tábla adatainak kiíratása `kerdesek`
--

INSERT INTO `kerdesek` (`id`, `kerdes`, `valasz_a`, `valasz_b`, `valasz_c`, `valasz_d`, `helyes_valasz`, `kep_url`) VALUES
(1, 'Melyik ország nyerte a 2022-es labdarúgó-világbajnokságot?', 'Franciaország', 'Brazília', 'Argentína', 'Horvátország', 'C', '/vb2022'),
(2, 'Hány Aranylabdát nyert Lionel Messi pályafutása során?', '6', '7', '8', '9', 'C', '/Messi'),
(3, 'Melyik klub nyerte a legtöbb UEFA Bajnokok Ligája trófeát?', 'AC Milan', 'Real Madrid', 'Liverpool', 'Bayern München', 'B', '/BL'),
(4, 'Ki szerezte a legtöbb gólt a magyar labdarúgó-válogatottban?', 'Szalai Ádám', 'Albert Flórián', 'Puskás Ferenc', 'Kocsis Sándor', 'C', '/pf'),
(5, 'Melyik stadionban játssza hazai mérkőzéseit az FC Barcelona?', 'Santiago Bernabéu', 'Camp Nou', 'Wanda Metropolitano', 'Mestalla', 'B', '/FC_Barcelona_(crest).svg.webp'),
(6, 'Melyik ország válogatottja nyerte a 2024-es labdarúgó-Európa-bajnokságot?', 'Anglia', 'Franciaország', 'Spanyolország', 'Németország', 'C', '/eb2024'),
(7, 'Melyik klubban játszik Szoboszlai Dominik 2023 nyara óta?', 'RB Leipzig', 'Liverpool FC', 'Arsenal', 'Manchester City', 'B', '/szo2023.jpg'),
(8, 'Ki a Bajnokok Ligája történetének legeredményesebb góllövője?', 'Lionel Messi', 'Robert Lewandowski', 'Karim Benzema', 'Cristiano Ronaldo', 'D', '/ucbl'),
(9, 'Melyik ország nyerte a legtöbb labdarúgó-világbajnoki címet (5 trófeát)?', 'Németország', 'Olaszország', 'Brazília', 'Argentína', 'C', '/vbc'),
(10, 'Melyik stadion a Manchester United otthona?', 'Anfield', 'Old Trafford', 'Stamford Bridge', 'Emirates Stadion', 'B', '/mun'),
(11, 'Ki nyerte a 2024-es Aranylabdát (Ballon d\'Or)?', 'Vinícius Júnior', 'Rodri', 'Jude Bellingham', 'Erling Haaland', 'B', '/BD'),
(12, 'Hány percig tart egy rendes játékidejű labdarúgó-mérkőzés hosszabbítás nélkül?', '80', '85', '90', '100', 'C', '/ora'),
(13, 'Melyik magyar klub nyerte meg a legtöbb magyar bajnoki címet?', 'Újpest FC', 'MTK Budapest', 'Budapest Honvéd', 'Ferencvárosi TC', 'D', '/nb1'),
(14, 'Milyen színű lapot mutat fel a játékvezető azonnali kiállításkor?', 'Sárga', 'Kék', 'Piros', 'Zöld', 'C', '/jv'),
(15, 'Ki szerezte az 1953-as „Évszázad mérkőzésén” (Anglia–Magyarország 3:6) a magyarok első gólját?', 'Puskás Ferenc', 'Hidegkuti Nándor', 'Bozsik József', 'Kocsis Sándor', 'B', '/acs');

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `ki_vagyok_en`
--

CREATE TABLE `ki_vagyok_en` (
  `id` int(11) NOT NULL,
  `tortenet` text NOT NULL,
  `megoldas` varchar(100) NOT NULL,
  `kep_url` varchar(500) DEFAULT 'https://unsplash.com'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

--
-- A tábla adatainak kiíratása `ki_vagyok_en`
--

INSERT INTO `ki_vagyok_en` (`id`, `tortenet`, `megoldas`, `kep_url`) VALUES
(1, 'Székesfehérváron születtem, és már tinédzserként az osztrák élvonalba igazoltam. Később a német Bundesligában robbantam be igazán a nemzetközi elitbe, ahol két kupagyőzelmet is ünnepelhettem. 2023 nyarán egy patinás angol élvonalbeli klubhoz szerződtem, ahol megkaptam a legendás 8-as mezszámot. A magyar válogatott csapatkapitányaként vezettem ki a csapatot a 2024-es Európa-bajnokságra.', 'Szoboszlai Dominik', '/Szoboszlai Dominik'),
(2, 'Madeira szigetén nőttem fel, és hazám egyik legnagyobb klubjának akadémiáján figyeltek fel rám. Fiatalon egy angol sztárcsapathoz igazoltam, ahol megnyertem az első Aranylabdámat és Bajnokok Ligája-trófeámat. Pályafutásom csúcsát egy spanyol klubnál értem el, ahol 450 gólt szereztem és négyszer nyertem BL-t. Később megfordultam egy olasz sztárcsapatban, visszatértem Angliába, majd egy szaúd-arábiai klubhoz szerződtem.', 'Cristiano Ronaldo', '/Cristiano Ronaldo'),
(3, 'Angliában születtem, de norvég válogatott csatárként váltam a világ egyik legfélelmetesebb gólvágójává. A hazai bajnokság és az osztrák élvonal után egy német élcsapatban ontottam a gólokat. 2022-ben egy angol bajnokcsapathoz igazoltam, ahol rögtön az első szezonomban megdöntöttem a liga gólrekordját, és tripláztam az együttessel (bajnokság, hazai kupa, Bajnokok Ligája).', 'Erling Haaland', '/Erling Haaland'),
(4, 'Párizs egyik külvárosában nőttem fel, és egy francia élvonalbeli klubban robbantam be tinédzserként a Bajnokok Ligájába. 19 évesen már világbajnoki címet ünnepelhettem hazám válogatottjával, a 2022-es döntőben pedig mesterhármast szereztem. Hét éven át erősítettem egy francia sztárcsapatot, ahol minden idők legeredményesebb góllövője lettem, mielőtt 2024 nyarán egy spanyol gigászhoz igazoltam.', 'Kylian Mbappé', '/Kylian Mbappé'),
(5, 'Egy világhírű katalán klub akadémiáján nevelkedtem, és mindössze 15 évesen debütáltam a felnőttek között. Rekordot rekordra halmoztam: én lettem a spanyol bajnokság és a spanyol válogatott legfiatalabb gólszerzője is. A 2024-es Európa-bajnokságon kulcsszerepet játszottam hazám győzelmében, és a torna legjobb fiatal játékosának választottak.', 'Lamine Yamal', '/Lamine Yamal'),
(6, 'Egy angol másodosztályú klubban kezdtem a pályafutásomat, ahol olyan nagy hatással voltam a csapatra, hogy visszavonultatták a 22-es mezszámomat, amikor 17 évesen távoztam. Három szezont töltöttem egy német élcsapatnál, ahol a Bundesliga legjobb játékosa lettem. 2023-ban egy spanyol sztárcsapathoz igazoltam, ahol az 5-ös mezben azonnal vezéregyéniséggé váltam, és első évemben bajnokságot és BL-t nyertem.', 'Jude Bellingham', '/Jude Bellingham'),
(7, 'Budapesten születtem, és fiatalon egy fővárosi klubtól igazoltam egy angol élvonalbeli csapathoz. Bár a szigetországban nem jutottam szóhoz, az osztrák élvonalban alapember lettem. Innen vezetett az utam Németországba, ahol évek óta egy kelet-német élcsapat első számú kapusaként védek, és több Európa-bajnokságon is én őriztem a magyar válogatott kapuját.', 'Gulácsi Péter', '/Gulácsi Péter');

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `klub_cimerek`
--

CREATE TABLE `klub_cimerek` (
  `id` int(11) NOT NULL,
  `klub` varchar(100) NOT NULL,
  `magyar_nev` varchar(100) DEFAULT NULL,
  `cimer_url` varchar(255) NOT NULL,
  `tipp` varchar(150) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

--
-- A tábla adatainak kiíratása `klub_cimerek`
--

INSERT INTO `klub_cimerek` (`id`, `klub`, `magyar_nev`, `cimer_url`, `tipp`) VALUES
(1, 'Barcelona', 'FC Barcelona', '/barcelonanotext', 'Spanyol élvonal • La Liga (Katalónia)'),
(2, 'Bayern Munich', 'Bayern München', '/baynotext', 'Német élvonal • Bundesliga (Bajorország)'),
(3, 'Benfica', 'SL Benfica', '/benficanotext', 'Portugál élvonal • Primeira Liga (Lisszabon)'),
(4, 'Galatasaray', 'Galatasaray', '/galatasaraynotext', 'Török élvonal • Süper Lig (Isztambul)'),
(5, 'Hajduk Split', 'Hajduk Split', '/hajduksplitnotext', 'Horvát élvonal • HNL'),
(6, 'Hull City', 'Hull City', '/hullnotext', 'Angol bajnokság • Tigrisek'),
(7, 'Juventus', 'Juventus', '/juventusnotext', 'Olasz élvonal • Serie A (Torinó)'),
(8, 'Liverpool', 'Liverpool FC', '/livnotext', 'Angol élvonal • Premier League'),
(9, 'Manchester United', 'Manchester United', '/munotext', 'Angol élvonal • Premier League (Vörös Ördögök)'),
(10, 'Nottingham Forest', 'Nottingham Forest', '/nottinghamnotext', 'Angol élvonal • 2-szeres BEK-győztes'),
(11, 'Olympique Marseille', 'Olympique Marseille', '/olmnotext', 'Francia élvonal • Ligue 1'),
(12, 'Paris Saint Germain', 'Paris Saint-Germain', '/psgnotext', 'Francia élvonal • Ligue 1 (Párizs)'),
(13, 'Real Madrid', 'Real Madrid', '/rmanotext', 'Spanyol élvonal • 15-szörös BL-győztes'),
(14, 'AS Roma', 'AS Roma', '/romanotext', 'Olasz élvonal • Serie A (Róma)'),
(15, 'Santos', 'Santos FC', '/sntnotext', 'Brazil bajnokság • Pelé és Neymar nevelőklubja'),
(16, 'Ajax', 'AFC Ajax', '/swanseanotext', 'Holland élvonal • Eredivisie (Amszterdam)'),
(17, 'Valencia', 'Valencia CF', '/valencianotext', 'Spanyol élvonal • La Liga (Denevérek)'),
(18, 'Wolverhampton', 'Wolverhampton Wanderers', '/wolvesnotext', 'Angol élvonal • Premier League (Farkasok)');

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `parosito`
--

CREATE TABLE `parosito` (
  `id` int(11) NOT NULL,
  `jatekos` varchar(100) NOT NULL,
  `klub` varchar(100) NOT NULL,
  `kep_url` varchar(500) DEFAULT 'https://unsplash.com',
  `klub_logo` varchar(255) DEFAULT NULL,
  `tipp` varchar(150) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

--
-- A tábla adatainak kiíratása `parosito`
--

INSERT INTO `parosito` (`id`, `jatekos`, `klub`, `kep_url`, `klub_logo`, `tipp`) VALUES
(1, 'Lionel Messi', 'Inter Miami', '/Lionel Messi', '/intermiami', 'Amerikai klub (MLS)'),
(2, 'Cristiano Ronaldo', 'Al-Nassr', '/Cristiano Ronaldo', '/alnassr', NULL),
(3, 'Szoboszlai Dominik', 'Liverpool FC', '/Szoboszlai Dominik', '/lfc', 'Angol élvonal (Premier League)'),
(4, 'Kylian Mbappé', 'Real Madrid', '/Kylian Mbappé', '/rma', 'Spanyol élvonal (La Liga)'),
(5, 'Erling Haaland', 'Manchester City', '/Erling Haaland', '/mci', 'Angol élvonal (Premier League)'),
(6, 'Jude Bellingham', 'Real Madrid', '/Jude Bellingham', '/rma', 'Spanyol élvonal (La Liga)'),
(7, 'Mohamed Salah', 'Liverpool FC', '/Mohamed Salah', '/lfc', 'Angol élvonal (Premier League)'),
(8, 'Kevin De Bruyne', 'Manchester City', '/Kevin De Bruyne', '/mci', 'Angol élvonal (Premier League)'),
(9, 'Lamine Yamal', 'FC Barcelona', '/Lamine Yamal', '/fcb', 'Spanyol élvonal (La Liga)'),
(10, 'Harry Kane', 'Bayern München', '/Harry Kane', '/bay', 'Német élvonal (Bundesliga)'),
(11, 'Bukayo Saka', 'Arsenal', '/Bukayo Saka', '/Arsenal_FC.svg', 'Angol élvonal (Premier League)'),
(12, 'Cole Palmer', 'Chelsea', '/Cole Palmer', '/Chelsea_FC.svg', 'Angol élvonal (Premier League)'),
(13, 'Bruno Fernandes', 'Manchester United', '/Bruno Fernandes', '/mun', 'Angol élvonal (Premier League)'),
(14, 'Lautaro Martínez', 'Inter Milan', '/Lautaro Martínez', '/inter', 'Olasz élvonal (Serie A)'),
(15, 'Rafael Leão', 'AC Milan', '/Rafael Leão', '/Logo_of_AC_Milan.svg', 'Olasz élvonal (Serie A)'),
(16, 'Dušan Vlahović', 'Juventus', '/Dušan Vlahović', '/Juventus_FC_-_logo_black_(Italy,_2020)', 'Olasz élvonal (Serie A)'),
(17, 'Antoine Griezmann', 'Atlético Madrid', '/Antoine Griezmann', '/Atletico_Madrid_Logo_2024.svg', 'Spanyol élvonal (La Liga)'),
(18, 'Ousmane Dembélé', 'Paris Saint-Germain', '/Ousmane Dembélé', '/Paris_Saint-Germain_F.C..svg', 'Francia élvonal (Ligue 1)'),
(19, 'Sallai Roland', 'Galatasaray', '/Sallai Roland', '/Galatasaray_SK_football_logo', 'Török élvonal (Süper Lig)'),
(20, 'Varga Barnabás', 'Ferencváros', '/Varga Barnabás', '/ftc', 'Magyar élvonal (NB I)'),
(21, 'Kerkez Milos', 'Bournemouth', '/Kerkez Milos', '/AFC_Bournemouth_(2013).svg', 'Angol élvonal (Premier League)'),
(22, 'Gulácsi Péter', 'RB Leipzig', '/Gulácsi Péter', '/RB_Leipzig', 'Német élvonal (Bundesliga)');

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `valogatott_cimerek`
--

CREATE TABLE `valogatott_cimerek` (
  `id` int(11) NOT NULL,
  `orszag` varchar(100) NOT NULL,
  `cimer_url` varchar(255) NOT NULL,
  `tipp` varchar(150) DEFAULT NULL,
  `magyar_nev` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

--
-- A tábla adatainak kiíratása `valogatott_cimerek`
--

INSERT INTO `valogatott_cimerek` (`id`, `orszag`, `cimer_url`, `tipp`, `magyar_nev`) VALUES
(1, 'Austria', '/Austrianotext', 'Európa • Közép-Európa (ÖFB)', 'Ausztria'),
(2, 'Belgium', '/Belgiumnotext', 'Európa • Vörös Ördögök', 'Belgium'),
(3, 'Colombia', '/Columbianotext', 'Dél-Amerika • Copa América döntős', 'Kolumbia'),
(4, 'England', '/Englandnotext', 'Európa • Háromoroszlános címer', 'Anglia'),
(5, 'France', '/Francenotext', 'Európa • 2-szeres világbajnok', 'Franciaország'),
(6, 'Germany', '/germanynotext', 'Európa • 4-szeres világbajnok', 'Németország'),
(7, 'Greece', '/Greecenotext', 'Európa • 2004-es Európa-bajnok', 'Görögország'),
(8, 'Italy', '/Italynotext', 'Európa • Azzurri', 'Olaszország'),
(9, 'Netherlands', '/Netherlandsnotext', 'Európa • Oranje', 'Hollandia'),
(10, 'Spain', '/Spainnotext', 'Európa • La Roja', 'Spanyolország'),
(11, 'Sweden', '/Swedennotext', 'Európa • Skandináv válogatott', 'Svédország'),
(12, 'Turkey', '/Turkeynotext', 'Európa • Félholdas címer', 'Törökország'),
(13, 'Uruguay', '/Uruguaynotext', 'Dél-Amerika • 2-szeres világbajnok', 'Uruguay'),
(14, 'USA', '/Usanotext', 'Észak-Amerika • USMNT', 'USA');

--
-- Indexek a kiírt táblákhoz
--

--
-- A tábla indexei `kerdesek`
--
ALTER TABLE `kerdesek`
  ADD PRIMARY KEY (`id`);

--
-- A tábla indexei `ki_vagyok_en`
--
ALTER TABLE `ki_vagyok_en`
  ADD PRIMARY KEY (`id`);

--
-- A tábla indexei `klub_cimerek`
--
ALTER TABLE `klub_cimerek`
  ADD PRIMARY KEY (`id`);

--
-- A tábla indexei `parosito`
--
ALTER TABLE `parosito`
  ADD PRIMARY KEY (`id`);

--
-- A tábla indexei `valogatott_cimerek`
--
ALTER TABLE `valogatott_cimerek`
  ADD PRIMARY KEY (`id`);

--
-- A kiírt táblák AUTO_INCREMENT értéke
--

--
-- AUTO_INCREMENT a táblához `kerdesek`
--
ALTER TABLE `kerdesek`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT a táblához `ki_vagyok_en`
--
ALTER TABLE `ki_vagyok_en`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT a táblához `klub_cimerek`
--
ALTER TABLE `klub_cimerek`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT a táblához `parosito`
--
ALTER TABLE `parosito`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT a táblához `valogatott_cimerek`
--
ALTER TABLE `valogatott_cimerek`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
