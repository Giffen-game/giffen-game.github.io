// Regression cases taken from the project brief (section 7 and the examples in sections 1 and 6).
// expect: 'ok' = accepted (scores), 'no' = must not score (rejected OR wrong-direction),
//         'way' = must be flagged "right idea, wrong direction", or {name:/re/, tier:n} = accepted as that concept/tier.
// sameAs: input must resolve to the same answer group as the given reference input.
module.exports = [
 // Complementary goods (q61)
 [61,'cars and petrol','ok'],[61,'petrol and cars',{sameAs:'cars and petrol'}],[61,'a car and its petrol',{sameAs:'cars and petrol'}],
 [61,'automobile and gasoline',{sameAs:'cars and petrol'}],[61,'cars and petorl',{sameAs:'cars and petrol'}],
 [61,'cars & petrol',{sameAs:'cars and petrol'}],[61,'cars with petrol',{sameAs:'cars and petrol'}],[61,'cars, petrol',{sameAs:'cars and petrol'}],
 [61,'printer and toner','ok'],[61,'microscope and slides','ok'],
 [61,'cars and bananas','no'],[61,'cars or petrol','no'],[61,'cars and petrol and bananas','no'],
 [61,'film camera and photographic film','ok'],[61,'digital camera and photographic film','no'],
 // Free goods (q1)
 [1,'sunlight','ok'],[1,'fresh air','ok'],[1,'sunlite',{sameAs:'sunlight'}],[1,'fresh iar',{sameAs:'fresh air'}],
 [1,'oxygen tank','no'],[1,'compressed air','no'],[1,'bottled water','no'],[1,'air conditioning','no'],
 // Demerit goods (q10)
 [10,'cigarettes','ok'],[10,'regular sugary cola','ok'],[10,'alcohol-free beer','no'],[10,'sugar-free cola','no'],
 // Positive externality (q19)
 [19,'vaccines reduce disease transmission','ok'],[19,'vaccines increase disease transmission','no'],[19,'education causes pollution','no'],
 // Anti-inflation policy (q133)
 [133,'raise interest rates','ok'],[133,'hike rates',{sameAs:'raise interest rates'}],[133,'raise interest rates to reduce aggregate demand',{sameAs:'raise interest rates'}],
 [133,'raise rates to reduce demand',{sameAs:'raise interest rates'}],[133,'higher interest rates to cut aggregate demand',{sameAs:'raise interest rates'}],[133,'increase interest rates to reduce consumer spending',{sameAs:'raise interest rates'}],
 [133,'lower interest rates','no'],[133,'cut interest rates to reduce inflation','no'],[133,'raise interest rates to stimulate demand','no'],
 // Effects of higher interest rates (q138)
 [138,'increased borrowing costs','ok'],[138,'reduced borrowing','ok'],[138,'increased borrowing','no'],
 [138,'increased borrowing',{notSameAs:'increased borrowing costs'}],[138,'reduced borrowing',{notSameAs:'increased borrowing costs'}],
 // Structural unemployment (q219)
 [219,'geographical immobility','ok'],[219,'geographic immobility of labour',{sameAs:'geographical immobility'}],[219,'workers unable to relocate',{sameAs:'geographical immobility'}],
 [219,'workers cannot relocate but actually can','no'],
 // Labour immobility: occupational vs geographical must stay distinct (q33)
 [33,'occupational immobility',{notSameAs:'geographical immobility'}],
 // Inequality measures stay distinct (q199)
 [199,'Palma ratio','ok'],[199,'90/10 ratio','ok'],[199,'Palma ratio',{notSameAs:'90/10 ratio'}],[199,'Gini coefficient','ok'],[199,'Gini coefficient',{notSameAs:'Palma ratio'}],
 [199,'20/20 ratio',{notSameAs:'90/10 ratio'}],[199,'90/11 ratio',{notSameAs:'90/10 ratio'}],
 // Loans (q162)
 [162,'mortgage','ok'],[162,'Lombard loan',{tier:5}],[162,'Lombard lending',{sameAs:'Lombard loan'}],[162,'securities-backed loan',{sameAs:'Lombard loan'}],
 [162,'lombard laon',{sameAs:'Lombard loan'}],[162,'lombrd loan',{sameAs:'Lombard loan'}],[162,'Lombard bond','no'],[162,'Lombard bank','no'],
 // Interbank (q160, bank revision 6): lending to other banks is an asset, borrowing from them a liability; never the same answer
 [160,'interbank lending',{sameAs:'interbank loans'}],[160,'interbank borrowing',{sameAs:'borrowing from other banks'}],
 [160,'interbank borrowing',{notSameAs:'interbank lending'}],
 // Market concentration (q230, retired in V4.4 but still used by past dailies)
 [230,'CR4','ok'],[230,'four-firm concentration ratio',{sameAs:'CR4'}],[230,'Herfindahl-Hirschman Index','ok'],[230,'CR4',{notSameAs:'Herfindahl-Hirschman Index'}],
 // Factors of production (q54): lower top tier, still accepted
 [54,'labour','ok'],[54,'enterprise','ok'],[54,'rent','ok'],
];
// Concept pairs the brief says must never be merged. Swept across every active prompt.
module.exports.DISTINCT = [['revenue','profit'],['income','wealth'],['costs','prices'],['tax avoidance','tax evasion'],['fiscal policy','monetary policy'],
 ['appreciation','depreciation'],['absolute advantage','comparative advantage'],['monopoly','monopsony'],['occupational immobility','geographical immobility'],
 ['cost of borrowing','amount of borrowing'],['inflation','deflation'],['exports','imports'],['subsidy','tax'],['surplus','deficit'],['maximum price','minimum price']];

// P0-1: a correct instrument followed by a purpose clause must score as the instrument, never "wrong direction".
module.exports.P0_1 = [
 [133,'raise interest rates to reduce aggregate demand',{sameAs:'raise interest rates'}],[133,'higher interest rates to cut aggregate demand',{sameAs:'raise interest rates'}],
 [133,'increase interest rates to reduce consumer spending',{sameAs:'raise interest rates'}],[133,'raise interest rates to cut spending',{sameAs:'raise interest rates'}],
 [133,'raise interest rates in order to reduce inflation',{sameAs:'raise interest rates'}],[133,'contractionary fiscal policy to cut inflation',{sameAs:'contractionary fiscal policy'}],
 [133,'cut interest rates to reduce inflation','no'],[133,'raise interest rates to increase inflation','no'],[133,'raise interest rates to stimulate demand','no'],
 [133,'expansionary fiscal policy to reduce inflation','no'],[133,'lower interest rates','no'],
 [73,'depreciation',{sameAs:'devaluation'}],[73,'depreciation to reduce the current account deficit',{sameAs:'devaluation'}],[73,'devalue the currency to make exports cheaper',{sameAs:'devaluation'}],
 [73,'appreciation','no'],[73,'revalue the currency to reduce the deficit','no'],[73,'devaluation to increase the current account deficit','no'],
 [134,'expansionary fiscal policy',{tierMin:1}],[134,'expansionary fiscal policy to increase demand',{sameAs:'expansionary fiscal policy'}],[134,'cut interest rates to boost aggregate demand',{sameAs:'cut interest rates'}],
 [134,'raise interest rates','no'],[134,'contractionary fiscal policy','no'],
 [40,'cut income tax to increase incentives to work',{sameAs:'cut income tax'}],[40,'deregulation to increase competition',{sameAs:'deregulation'}],[40,'raise income tax','no'],
 [49,'higher interest rates to attract hot money',{sameAs:'higher interest rates'}],[49,'lower interest rates','no'],
];
// P0-2: opposites must not score as each other.
module.exports.P0_2 = [
 [130,'inflation','no'],[130,'rising inflation','no'],[130,'high inflation','no'],[130,'deflation','ok'],[130,'falling inflation','ok'],
 [39,'deflation','no'],[39,'falling prices','no'],[39,'low inflation','ok'],[39,'low and stable inflation','ok'],
];
module.exports.OPPOSITES = [['inflation','deflation'],['inflationary','deflationary'],['surplus','deficit'],['appreciation','depreciation'],['appreciate','depreciate'],['expansionary','contractionary'],['employment','unemployment'],['equality','inequality']];
module.exports.DIRWORDS = [['higher','lower'],['increase','decrease'],['rise','fall'],['raise','cut'],['more','less'],['rising','falling']];

// P1 batch (bank revision 6): valid answers the V4.4 audit found rejected, and concepts that were merged.
// Run against the current bank (revision 6). Revision 5 and older must be unchanged (checked separately).
module.exports.P1 = [
 [10,'regular sugary cola',{sameAs:'sugary drinks'}],[10,'sugary cola',{sameAs:'sugary drinks'}],[10,'full sugar cola',{sameAs:'sugary drinks'}],[10,'fizzy drinks',{sameAs:'sugary drinks'}],
 [10,'sugar-free cola','no'],[10,'zero sugar fizzy drinks','no'],[10,'diet cola','no'],
 [1,'fresh iar',{sameAs:'fresh air'}],[1,'fresh ari',{sameAs:'fresh air'}],[1,'sunlite',{sameAs:'sunlight'}],[1,'sunlgiht',{sameAs:'sunlight'}],[1,'sunhsine',{sameAs:'sunlight'}],
 [1,'compressed air','no'],[1,'bottled water','no'],
 [61,'microscope and slides',{sameAs:'microscope and microscope slides'}],[61,'slides and microscope',{sameAs:'microscope and microscope slides'}],[61,'printer and toner','ok'],[61,'microscope and bananas','no'],
 // tax avoidance (legal) and tax evasion (illegal): both still score, at the same tier as before, but as different answers
 [13,'tax avoidance',{tier:5}],[13,'tax evasion',{tier:5}],[13,'tax avoidance',{notSameAs:'tax evasion'}],
 [137,'tax avoidance',{tier:5}],[137,'tax evasion',{tier:5}],[137,'tax avoidance',{notSameAs:'tax evasion'}],
 [190,'tax avoidance',{tier:2}],[190,'tax evasion',{tier:2}],[190,'tax avoidance',{notSameAs:'tax evasion'}],[190,'transfer pricing',{sameAs:'tax avoidance'}],
 [422,'tax avoidance',{tier:3}],[422,'tax evasion',{tier:3}],[422,'tax avoidance',{notSameAs:'tax evasion'}],
 [160,'interbank lending',{tier:4}],[160,'interbank borrowing',{tier:4}],[160,'interbank loan',{sameAs:'interbank lending'}],[160,'interbank borrowing',{notSameAs:'interbank loan'}],
 [2,'geographical immobility',{tier:3}],[2,'occupational immobility',{tier:3}],[2,'geographical immobility',{notSameAs:'occupational immobility'}],
 [168,'present bias','ok'],[168,'optimism bias','ok'],
];
// The splits keep each concept's tier exactly as it was in revision 5 (no scoring change).
module.exports.P1_SAME_TIER = [[13,'tax evasion'],[13,'tax avoidance'],[137,'tax evasion'],[137,'tax avoidance'],[190,'tax evasion'],[190,'tax avoidance'],[422,'tax evasion'],[422,'tax avoidance'],[160,'interbank borrowing'],[160,'interbank lending'],[2,'geographical immobility'],[2,'occupational immobility']];
