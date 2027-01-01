/* ======================= who walks the streets, who sits at the hearth ======================= */
const GUESTS=[['Күләш Байсейітова','floor'],['Қали Байжанов','floorplay'],['Александр Затаевич','floor'],['Сәкен Сейфуллин','floor'],['Ілияс Жансүгіров','floor'],['Бейімбет Майлин','floor'],['Қарасай батыр','floor'],['Ағынтай батыр','floor'],['Амина Өмірзақова','clap'],['Жүсіпбек Елебеков','floorplay'],['Ғарифолла Құрманғалиев','floorplay']];
const WALKERS=WALK.flat();
/* every face and every suit is painted now, while the page loads */
for(const n in CHAR){const C=CHAR[n];if(C.f)face(C.f);if(C.b)body(C.b[0],C.b[1])}FP=faceN;
