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
 // Interbank ambiguity must stay unresolved (q160)
 [160,'interbank loan','no'],[160,'interbank lending','no'],
 // Market concentration (q230, retired in V4.4 but still used by past dailies)
 [230,'CR4','ok'],[230,'four-firm concentration ratio',{sameAs:'CR4'}],[230,'Herfindahl-Hirschman Index','ok'],[230,'CR4',{notSameAs:'Herfindahl-Hirschman Index'}],
 // Factors of production (q54): lower top tier, still accepted
 [54,'labour','ok'],[54,'enterprise','ok'],[54,'rent','ok'],
];
// Concept pairs the brief says must never be merged. Swept across every active prompt.
module.exports.DISTINCT = [['revenue','profit'],['income','wealth'],['costs','prices'],['tax avoidance','tax evasion'],['fiscal policy','monetary policy'],
 ['appreciation','depreciation'],['absolute advantage','comparative advantage'],['monopoly','monopsony'],['occupational immobility','geographical immobility'],
 ['cost of borrowing','amount of borrowing'],['inflation','deflation'],['exports','imports'],['subsidy','tax'],['surplus','deficit'],['maximum price','minimum price']];
