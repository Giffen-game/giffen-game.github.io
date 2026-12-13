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
 // tax avoidance (legal) and tax evasion (illegal): both score as different answers
 [13,'tax avoidance',{tier:5}],[13,'tax evasion',{tier:5}],[13,'tax avoidance',{notSameAs:'tax evasion'}],
 [137,'tax avoidance',{tier:4}],[137,'tax evasion',{tier:4}],[137,'tax avoidance',{notSameAs:'tax evasion'}],
 [190,'tax avoidance',{tier:2}],[190,'tax evasion',{tier:3}],[190,'tax avoidance',{notSameAs:'tax evasion'}],[190,'transfer pricing',{sameAs:'tax avoidance'}],
 [422,'tax avoidance',{tier:3}],[422,'tax evasion',{tier:3}],[422,'tax avoidance',{notSameAs:'tax evasion'}],
 [160,'interbank lending',{tier:4}],[160,'interbank borrowing',{tier:4}],[160,'interbank loan',{sameAs:'interbank lending'}],[160,'interbank borrowing',{notSameAs:'interbank loan'}],
 [2,'geographical immobility',{tier:3}],[2,'occupational immobility',{tier:3}],[2,'geographical immobility',{notSameAs:'occupational immobility'}],
 [168,'present bias','ok'],[168,'optimism bias','ok'],
];
// Check both revisions explicitly for splits re-rated in V5.19.
module.exports.P1_RETIERED = [[137,'tax evasion',5,4],[137,'tax avoidance',5,4],[190,'tax evasion',2,3]];
module.exports.P1_SAME_TIER = [[13,'tax evasion'],[13,'tax avoidance'],[190,'tax avoidance'],[422,'tax evasion'],[422,'tax avoidance'],[160,'interbank borrowing'],[160,'interbank lending'],[2,'geographical immobility'],[2,'occupational immobility']];

// Bank revision 6 re-tiering of long-named Free goods (rev 5 keeps 10 points: checked by the frozen-revision tests).
module.exports.P1_TIERS = [[8, "Network externalities not fully internalised", 4], [9, "Product take-back scheme", 4], [12, "National tsunami-alert service", 4], [12, "Public seismic early-warning data", 5], [18, "Wood smoke from domestic solid-fuel burning", 4], [18, "Light pollution from excessive outdoor lighting", 4], [19, "Home insulation reducing neighbourhood air pollution", 4], [19, "Installing smoke alarms in shared housing", 4], [22, "Information distortion through management layers", 3], [24, "High customer-acquisition costs", 4], [24, "Exclusive access to distribution", 3], [26, "UK digital display advertising", 4], [46, "High marginal propensity to import", 3], [46, "High import content of exports", 4], [51, "Lender of last resort", 2], [61, "Washing machine and detergent", 3], [61, "Dishwasher and dishwasher tablets", 3], [61, "Rice and curry sauce", 4], [61, "Hot chocolate and marshmallows", 4], [61, "Soup and bread rolls", 4], [61, "Drill and drill bits", 4], [61, "Sewing machine and thread", 4], [63, "Sunflower oil and sunflower meal", 5], [63, "Soybean oil and soybean meal", 4], [63, "Rapeseed oil and rapeseed meal", 5], [63, "Rice and rice bran", 4], [64, "Free preventive health checks", 4], [78, "Poor loan underwriting standards", 3], [88, "Oat milk and dairy milk", 2], [88, "Almond milk and soy milk", 3], [88, "Tap water and bottled water", 3], [88, "Persil and Ariel laundry detergent", 4], [88, "Colgate and Sensodyne toothpaste", 4], [88, "Evian and Volvic bottled water", 4], [103, "High-voltage electricity transmission network", 1], [108, "Acquire a scarce resource", 3], [108, "Gain economies of scope", 3], [111, "Wealth transfer from consumers to shareholders", 4], [120, "Raising the state pension age", 3], [128, "More scope for public investment", 3], [129, "Pressure on housing supply", 3], [129, "Higher demand for imported inputs", 4], [132, "Real value of debt rises", 2], [134, "Targeted hiring subsidy for disadvantaged jobseekers", 4], [134, "Supported employment with job coaching", 4], [147, "Employee share-ownership schemes", 4], [185, "Declining terms of trade", 2], [186, "Fills the savings gap", 2], [199, "Squared poverty gap index", 5], [199, "Foster-Greer-Thorbecke index", 5], [217, "Means-tested welfare benefits", 2], [226, "Low-cost bank accounts", 2], [399, "Tourism spending by foreigners", 2]];

// V4.9 (bank revision 6): answers from the creator's review of AI verdicts.
module.exports.AIV49 = [
 [271,'crude oil',{tier:3}],[271,'crude oil',{notSameAs:'petrol'}],[271,'police equipment',{tier:4}],[271,'batons',{sameAs:'police equipment'}],[271,'oil',{sameAs:'petrol'}],
 [12,'parks',{tier:1}],[12,'public parks',{sameAs:'parks'}],[362,'incentives',{tier:1}],
 [121,'incentive skilled workers',{sameAs:'attract better workers'}],[85,'no maternity leave',{sameAs:'exploitation of workers'}],
 [224,'playgrounds','no'],[98,'playgrounds','no'],
];

// V5.3 (bank revision 6): second review of stored AI verdicts. Listed spellings and one new answer; blocked answers stay unlisted.
module.exports.AIV53 = [
 [358,'review bombing',{sameAs:'review manipulation'}],[179,'herd trading',{sameAs:'stock market bubbles'}],
 [426,'larger consumer base',{tier:4}],[426,'larger consumer base',{notSameAs:'consumption'}],
 [86,'efficient resource allocation','no'],[86,'sustainable growth','no'],[271,'banking','no'],[403,'exchange fees','no'],[409,'building infrastructure','no'],
];
// Ruled out for the AI checker (AI_BLOCK): [prompt id, answer]. Never sent; the Worker says "wrong" over any stored verdict.
module.exports.AI_BLOCKED = [[224,'playgrounds'],[98,'playgrounds'],[86,'efficient resource allocation'],[86,'sustainable growth'],[271,'banking'],[403,'exchange fees'],[409,'building infrastructure'],
 [85,'unable to implement monetary policy'],[111,'less competition'],[14,'ovens'],[257,'barter'],[154,'fca'],
 [16,'cinema'],[16,'ice cream'],[271,'butter'],[271,'coffins'],[271,'phone cover'],[81,'bhutan'],
 [60,'unskilled labour'],[134,'import overseas workers'],[25,'mc cuts atc at minimum'],[270,'principal agent problem'],[415,'low capital output ratio'],[240,'vibrators'],
 // V5.18 (review batch 5)
 [374,"expectations across future price levels"],[58,"increased market share"],[300,"debenture"],[134,"removing brownfield sites"],[84,"natural disaster"],[42,"land value tax"],[244,"lack of capital"],[84,"high costs of production"],[253,"skateboarding"],[203,"gym memberships"],[374,"marginal propensity to spend"],[84,"people unwilling to work"],[84,"war"],[202,"perfect knowledge"],[193,"portugal"],[202,"mutual interdependence"],[391,"claimant count"],[391,"exchange rate"],[7,"supply side shocks"],[391,"employment"],[298,"improve healthcare"],[81,"venezuela"],[315,"higher luxury goods demand"],[373,"reduce systemic risk"],[196,"financial instability hypothesis"],[356,"availability bias"],[84,"brain drain"],[65,"may lead to further negative externalities"],[172,"student pricing"],[360,"bulk deals"]];

// V5.4 (bank revision 6): review batch 2.
module.exports.AIV54 = [
 [16,'weight-loss drugs',{tier:5}],[16,'weight loss drugs',{sameAs:'weight-loss drugs'}],
 [131,'bubble burst',{tier:3}],[131,'asset price crash',{sameAs:'bubble burst'}],[131,'bubble burst',{notSameAs:'falling house prices'}],
 [231,'microfinance',{tier:4}],[231,'microloan market',{sameAs:'microfinance'}],
 [82,'yachts',{tier:4}],[82,'yacht',{sameAs:'yachts'}],
 [126,'immigration',{tier:3}],[260,'ulez',{tier:1}],[260,'low emission zones',{sameAs:'ulez'}],[260,'ultra low emission zone',{sameAs:'ulez'}],
 [90,'rare gemstones',{tier:3}],[90,'aquamarine',{sameAs:'rare gemstones'}],[90,'sapphires',{sameAs:'rare gemstones'}],[90,'emeralds',{sameAs:'rare gemstones'}],[90,'rubies',{sameAs:'rare gemstones'}],[90,'diamonds',{notSameAs:'rare gemstones'}],[360,'bulk deals','no'],
 [271,'semiconductor foundry',{sameAs:'semiconductor fabrication equipment'}],[319,'use as medium of exchange',{sameAs:'daily purchases'}],
 [85,'unable to implement monetary policy','no'],[111,'less competition','no'],[14,'ovens','no'],[257,'barter','no'],[154,'fca','no'],
];

// V5.6 (bank revision 6): review batch 3.
module.exports.AIV56 = [
 [16,'gucci bag',{sameAs:'designer clothes'}],[16,'luxury handbags',{sameAs:'designer clothes'}],
 [271,'batteries',{tier:3}],[271,'battery',{sameAs:'batteries'}],[271,'semiconductor chips',{tier:4}],[271,'microchips',{sameAs:'semiconductor chips'}],
 [271,'semiconductor foundry',{sameAs:'semiconductor fabrication equipment'}],
 [144,'child trust fund',{tier:5}],
 [435,'international competitiveness',{tier:3}],[435,'decrease cost of production',{sameAs:'international competitiveness'}],[435,'increase competitive advantage',{sameAs:'international competitiveness'}],
 [85,'collusion',{sameAs:'monopolies'}],[85,'welfare loss',{sameAs:'market failure'}],
 [349,'staggered release',{sameAs:'limited release'}],[26,'wifi',{sameAs:'broadband'}],[35,'returns',{sameAs:'profits'}],[35,'expected rate of return',{sameAs:'profits'}],
 [249,'draining rivers',{sameAs:'drainage'}],[249,'draining',{sameAs:'drainage'}],[69,'loss of firms',{sameAs:'small business closures'}],
 [16,'cinema','no'],[16,'ice cream','no'],[271,'butter','no'],[271,'coffins','no'],[271,'phone cover','no'],[81,'bhutan','no'],
];

// V5.9 (bank revision 6): review batch 4.
module.exports.AIV59 = [
 [88,'cigarettes and snus',{tier:5}],[221,'housing bubble bursting',{tier:3}],[107,'differentiation',{tier:2}],[268,'wear thicket clothes during winter',{tier:2}],[268,'wear thicker clothes',{sameAs:'wearing warmer clothes'}],
 [184,'institution building',{tier:4}],[437,'regional disparities in terms of sector shift: ie no manufacturing somewhere',{tier:3}],[89,'video games',{tier:3}],
 [299,'increase investor security',{sameAs:'attract investment'}],[299,'no competition',{sameAs:'exclusive rights'}],[299,'temporary supernormal profits cannot be competed away',{sameAs:'temporary monopoly rents'}],[299,'high barriers to entry',{sameAs:'barrier to entry'}],
 [38,'long term',{sameAs:'long-term unemployment'}],[38,'hidden',{sameAs:'hidden unemployment'}],[92,'transparency laws',{sameAs:'compulsory disclosure'}],
 [382,'high interest rates',{sameAs:'higher interest rates'}],[382,'higher rates',{sameAs:'higher interest rates'}],[382,'lack of finance',{sameAs:'reduced credit availability'}],
 [248,'maternity pay',{sameAs:'paid leave'}],[317,'requires phd',{sameAs:'long education requirements'}],[53,'small loans firm',{sameAs:'payday lenders'}],[204,'principle agent problem',{sameAs:'principal-agent problem'}],
 [338,'black box on cars',{sameAs:'telematics'}],[280,'Deter new entrants',{sameAs:'deterrence of entry'}],[110,'increased efficiency',{sameAs:'dynamic efficiency'}],
 [85,'loss of local jobs',{sameAs:'unemployment'}],[85,'labour immobilisation',{sameAs:'factor immobility'}],[85,'over production',{sameAs:'market failure'}],[85,'welfare loss',{sameAs:'market failure'}],[85,'no maternity leave',{sameAs:'exploitation of workers'}],
 [135,'frictional',{sameAs:'job search'}],[135,'outsourcing',{sameAs:'globalisation'}],[91,'cars',{sameAs:'used cars'}],[91,'car',{sameAs:'used cars'}],[91,'automobile',{sameAs:'used cars'}],
 [377,"social equity'",{sameAs:'vertical equity'}],[262,'more informed choice',{sameAs:'better choices'}],[219,'left behind regions as a legacy of unfettered free trade',{sameAs:'import competition'}],
 [90,'cartier handbags',{sameAs:'designer handbags'}],[253,'ski resorts',{sameAs:'ski equipment'}],[403,'currency crash',{sameAs:'exchange rate depreciation'}],[274,'imperfect information',{sameAs:'information failure'}],
 [265,'lead in water',{sameAs:'persistent chemical contamination'}],[134,'monetary policy',{sameAs:'lower interest rates'}],[4,'seasonality',{sameAs:'peak or off-peak'}],[60,'migration',{sameAs:'emigration'}],
 [315,'decreased production costs',{sameAs:'cheaper output increases demand'}],[315,'maintenance of machines',{sameAs:'maintenance'}],[315,'maintenance labour',{sameAs:'maintenance'}],
 [373,'avoid political corruption',{sameAs:'avoid political interference'}],[273,'exploits poorer',{sameAs:'distributional impacts'}],[273,'outsourcing pollution',{sameAs:'carbon leakage'}],
 [156,'vietnam','no'],[156,'saudi arabia','no'],[156,'brazil','no'],[156,'usa',{tier:1}],[156,'america',{sameAs:'united states'}],[156,'holland',{sameAs:'netherlands'}],[156,'republic of ireland',{tier:2}],
 [156,'luxembourg',{tier:4}],[156,'turkiye',{sameAs:'turkey'}],[156,'japan',{tier:4}],[156,'emirates',{tier:5}],[156,'korea',{sameAs:'south korea'}],[156,'south africa',{tier:5}],[156,'denmark',{tier:5}],[156,'switzerland',{tier:3}],[240,'vibrators','no'],[240,'guns',{tier:4}],[240,'gun',{sameAs:'weapons'}],[60,'unskilled labour','no'],[134,'import overseas workers','no'],[270,'principal agent problem','no']];

// V5.18 (bank revision 6): review batch 5 (AI checker verdicts 7 to 10 Dec).
module.exports.AIV518 = [
 [424,"cant make enough food",{tier:3}],[424,"cant make enough food",{sameAs:"food shortages"}],[145,"import tariffs",{tier:3}],[145,"import tariffs",{sameAs:"tariffs"}],[376,"national minimum wage increase",{tier:3}],[376,"national minimum wage increase",{sameAs:"minimum wage rises"}],[133,"increased minimum reserve",{tier:4}],[133,"increased minimum reserve",{sameAs:"higher reserve requirements"}],[19,"smell of fresh bread",{tier:4}],[19,"smell of fresh bread",{sameAs:"smell of baking bread"}],[145,"passenger duties",{tier:4}],[145,"passenger duties",{sameAs:"specific tax"}],[88,"owala and stanley",{tier:4}],[88,"owala and stanley",{sameAs:"owala and stanley bottles"}],[298,"diversification",{tier:3}],[323,"reserve asset ratio",{tier:3}],[323,"reserve asset ratio",{sameAs:"reserve ratio"}],[415,"no specialisation",{tier:2}],[415,"no specialisation",{sameAs:"subsistence farming"}],[374,"expectations across future price levels",'no'],[387,"healthcare debt",{tier:3}],[387,"healthcare debt",{sameAs:"debt"}],[62,"peat",{tier:5}],[58,"increased market share",'no'],[427,"decreasing birth rate",{tier:3}],[427,"decreasing birth rate",{sameAs:"demographic imbalance"}],[146,"deindustrialisation",{tier:3}],[114,"website domain cost",{tier:4}],[114,"website domain cost",{sameAs:"website hosting"}],[103,"underground piping",{tier:4}],[103,"underground piping",{sameAs:"large-scale pipeline networks"}],[188,"water aid",{tier:5}],[188,"water aid",{sameAs:"ngo aid"}],[145,"import tax",{tier:3}],[145,"import tax",{sameAs:"tariffs"}],[424,"poverty",{tier:2}],[424,"poverty",{sameAs:"urban poverty"}],[134,"expansionary fiscal",{tier:1}],[134,"expansionary fiscal",{sameAs:"more government spending"}],[414,"wealth hoarding",{tier:1}],[414,"wealth hoarding",{sameAs:"unequal distribution"}],[300,"debenture",'no'],[145,"inheritance",{tier:3}],[145,"inheritance",{sameAs:"inheritance tax"}],[305,"moving costs",{tier:1}],[305,"moving costs",{sameAs:"limited mobility"}],[442,"linda yueh",{tier:4}],[134,"decrease minimum wage",{tier:4}],[134,"decrease minimum wage",{sameAs:"cutting the minimum wage"}],[424,"urban sprawl",{tier:3}],[90,"designer shoes",{tier:2}],[2,"reduced mobility",{tier:3}],[2,"reduced mobility",{sameAs:"inflexibility"}],[134,"removing brownfield sites",'no'],[134,"reduce social security",{tier:5}],[134,"reduce social security",{sameAs:"benefit reform"}],[84,"low productivity",{tier:2}],[84,"low productivity",{sameAs:"inefficiency"}],[265,"smog",{tier:2}],[265,"smog",{sameAs:"pollution"}],[253,"christmas jumper",{tier:2}],[253,"christmas jumper",{sameAs:"christmas goods"}],[84,"natural disaster",'no'],[84,"lack of coordination",{tier:4}],[84,"lack of coordination",{sameAs:"misallocation of resources"}],[203,"job enlargement",{tier:2}],[203,"job enlargement",{sameAs:"motivation"}],[339,"self-selection through differentiated insurance contracts and deductible",{tier:4}],[339,"self-selection through differentiated insurance contracts and deductible",{sameAs:"menu of contracts (self-selection)"}],[438,"saltwater intrusion into agricultural land",{tier:5}],[438,"saltwater intrusion into agricultural land",{sameAs:"coastal land loss"}],[345,"long term isa",{tier:2}],[345,"long term isa",{sameAs:"locked account"}],[173,"preference heterogeneity",{tier:3}],[173,"preference heterogeneity",{sameAs:"doesn't work for everyone"}],[177,"gambling addiction",{tier:4}],[177,"gambling addiction",{sameAs:"lack of self control"}],[253,"christmas decorations",{tier:2}],[253,"christmas decorations",{sameAs:"christmas goods"}],[265,"eutrophication",{tier:4}],[42,"land value tax",'no'],[423,"prevent scams",{tier:4}],[423,"prevent scams",{sameAs:"consumer protection"}],[321,"wealth management",{tier:5}],[321,"wealth management",{sameAs:"asset management fees"}],[370,'loan approval times','no'],[370,'transmission delays','no'],[244,"lack of capital",'no'],[369,"encourage consumer confidence",{tier:2}],[369,"encourage consumer confidence",{sameAs:"weak demand"}],[388,"high interest mortgage",{tier:3}],[388,"high interest mortgage",{sameAs:"high interest rates"}],[235,"vocational work",{tier:2}],[235,"vocational work",{sameAs:"work experience"}],[18,"increased healthcare costs",{tier:3}],[18,"increased healthcare costs",{sameAs:"obesity costs to the nhs"}],[270,"low elasticity",{tier:2}],[270,"low elasticity",{sameAs:"inelastic supply"}],[89,"sneakers",{tier:2}],[89,"sneakers",{sameAs:"designer clothes"}],[253,"pumpkins",{tier:3}],[253,"christmas markets",{tier:2}],[253,"christmas markets",{sameAs:"christmas goods"}],[167,"business support",{tier:4}],[167,"business support",{sameAs:"business banking"}],[128,"increased medical funding",{tier:4}],[128,"increased medical funding",{sameAs:"better healthcare"}],[84,"high costs of production",'no'],[244,"lack of trading partners",{tier:4}],[244,"lack of trading partners",{sameAs:"limited export markets"}],[203,"labour mobility",{tier:5}],[203,"labour mobility",{sameAs:"improved matching of workers to jobs"}],[203,"piece rate pay",{tier:3}],[203,"piece rate pay",{sameAs:"piece-rate pay"}],[265,"fly tipping",{tier:2}],[265,"fly tipping",{sameAs:"pollution"}],[253,"skateboarding",'no'],[374,"wealth distribution",{tier:2}],[374,"wealth distribution",{sameAs:"income differences"}],[203,"non financial benefits",{tier:2}],[203,"non financial benefits",{sameAs:"motivation"}],[253,"pumpkin producers",{tier:3}],[253,"pumpkin producers",{sameAs:"pumpkins"}],[203,"gym memberships",'no'],[193,"nigeria",{tier:4}],[84,"lack of skilled workers",{tier:3}],[84,"lack of skilled workers",{sameAs:"structural unemployment"}],[265,"landfill",{tier:3}],[374,"marginal propensity to spend",'no'],[84,"demand shock",{tier:1}],[84,"demand shock",{sameAs:"recession"}],[296,"divorce of ownership from control",{tier:2}],[67,"globalisation",{tier:5}],[67,"globalisation",{sameAs:"offshoring opportunities"}],[84,"political instability",{tier:4}],[253,"hot beverages",{tier:3}],[253,"hot beverages",{sameAs:"hot drinks"}],[167,"facilitate forward markets",{tier:4}],[167,"facilitate forward markets",{sameAs:"currency exchange"}],[84,"people unwilling to work",'no'],[203,"mentoring",{tier:1}],[203,"mentoring",{sameAs:"training"}],[203,"wage rise",{tier:3}],[203,"wage rise",{sameAs:"efficiency wages"}],[203,"wage rises",{tier:3}],[203,"wage rises",{sameAs:"efficiency wages"}],[265,"water contamination",{tier:4}],[265,"water contamination",{sameAs:"persistent chemical contamination"}],[37,"higher mortgage defaults",{tier:3}],[37,"higher mortgage defaults",{sameAs:"higher interest rates"}],[253,"natural gas",{tier:3}],[84,"war",'no'],[262,"higher surplus",{tier:1}],[262,"higher surplus",{sameAs:"better choices"}],[76,"asset management",{tier:3}],[76,"asset management",{sameAs:"allocating capital"}],[202,"perfect knowledge",'no'],[239,"water",{tier:4}],[368,"wage price spiral",{tier:2}],[368,"wage price spiral",{sameAs:"wage pressures"}],[193,"portugal",'no'],[422,"lack of legislation",{tier:2}],[422,"lack of legislation",{sameAs:"weak enforcement"}],[324,"increased systemic risk",{tier:3}],[324,"increased systemic risk",{sameAs:"contagion"}],[239,"germanium ore",{tier:5}],[202,"mutual interdependence",'no'],[239,"cocoa beans",{tier:2}],[7,"weather",{tier:5}],[7,"weather",{sameAs:"natural constraints"}],[262,"allergies",{tier:2}],[262,"allergies",{sameAs:"avoiding unsafe products"}],[391,"claimant count",'no'],[7,"climate",{tier:5}],[7,"climate",{sameAs:"natural constraints"}],[391,"exchange rate",'no'],[7,"supply side shocks",'no'],[262,"higher welfare",{tier:1}],[262,"higher welfare",{sameAs:"better choices"}],[391,"employment",'no'],[77,"faulty rating agencies",{tier:4}],[77,"faulty rating agencies",{sameAs:"credit rating agency failures"}],[298,"improve healthcare",'no'],[81,"venezuela",'no'],[404,"reduced impact of recession",{tier:2}],[404,"reduced impact of recession",{sameAs:"absorb shocks"}],[406,"quantitative tightening",{tier:2}],[406,"quantitative tightening",{sameAs:"tighten monetary policy"}],[238,"real estate agents",{tier:3}],[238,"real estate agents",{sameAs:"estate agents"}],[437,"access to ocean",{tier:2}],[437,"access to ocean",{sameAs:"geographical isolation"}],[416,"reduce strain on healthcare",{tier:2}],[416,"reduce strain on healthcare",{sameAs:"better nutrition"}],[262,"less wasted resources",{tier:1}],[262,"less wasted resources",{sameAs:"better choices"}],[239,"peat",{tier:4}],[7,"climate change",{tier:5}],[7,"climate change",{sameAs:"natural constraints"}],[262,"avoid addiction",{tier:2}],[262,"avoid addiction",{sameAs:"avoiding unsafe products"}],[202,"contestable",{tier:3}],[202,"contestable",{sameAs:"entry and exit of firms"}],[239,"salt",{tier:3}],[262,"increased allocative efficiency",{tier:1}],[262,"increased allocative efficiency",{sameAs:"better choices"}],[262,"increase in consumer sovereignty",{tier:3}],[262,"increase in consumer sovereignty",{sameAs:"consumer sovereignty"}],[91,"groceries",{tier:4}],[91,"groceries",{sameAs:"food"}],[373,"no corruption",{tier:1}],[373,"no corruption",{sameAs:"avoid political interference"}],[273,"failures in permit market",{tier:1}],[273,"failures in permit market",{sameAs:"price volatility"}],[85,"allocative inefficiency",{tier:1}],[85,"allocative inefficiency",{sameAs:"market failure"}],[91,"venture capital",{tier:5}],[315,"higher luxury goods demand",'no'],[135,"natural disasters",{tier:4}],[85,"unjust goods allocation",{tier:1}],[85,"unjust goods allocation",{sameAs:"inequality"}],[373,"reduce systemic risk",'no'],[91,"sports betting",{tier:4}],[91,"sports betting",{sameAs:"gambling"}],[196,"financial instability hypothesis",'no'],[415,"soil erosion",{tier:3}],[415,"soil erosion",{sameAs:"poor soil"}],[356,"availability bias",'no'],[91,"cigarettes",{tier:4}],[91,"cigarettes",{sameAs:"tobacco"}],[273,"corruption",{tier:2}],[273,"corruption",{sameAs:"fraud"}],[135,"exchange rate",{tier:5}],[135,"exchange rate",{sameAs:"strong pound"}],[83,"tutoring",{tier:1}],[83,"tutoring",{sameAs:"education"}],[373,"lack of corruption",{tier:1}],[373,"lack of corruption",{sameAs:"avoid political interference"}],[405,"decrease trade competition",{tier:3}],[405,"decrease trade competition",{sameAs:"reduced trade confidence"}],[240,"toys",{tier:2}],[84,"brain drain",'no'],[65,"may lead to further negative externalities",'no'],[172,"student pricing",'no'],[388,"expensive university fees",{tier:3}],[388,"expensive university fees",{sameAs:"student loans"}],[360,"bulk deals",'no']];

// V5.19. Keep retired prompts in the old revisions and preserve alias ownership.
module.exports.AIV519 = [
 [0,'research and development',{tier:2}],[246,'farm machinery',{tier:1}],
 [245,'unpaid community work',{sameAs:'volunteering'}],[245,'volunteering',{tier:1}],
 [27,'strategic interdependence',{sameAs:'interdependence'}],
 [101,'pure competition',{sameAs:'perfect competition'}],[101,'perfect competition',{tier:1}],
 [334,'avoid concentration',{sameAs:'diversification'}],[334,'diversification',{tier:1}],
 [321,'NIM',{sameAs:'net interest income'}],[321,'net interest income',{tier:5}],
 [321,'net interest margin',{sameAs:'net interest income'}],
 [174,'donating to Wikipedia',{tier:3}],[370,'loan approval time','no'],
 [79,'nickel ore',{sameAs:'nickel'}],[79,'nickel',{tier:4}],
 [79,'groundwater in deep aquifers','no'],[79,'fossil water',{tier:5}],
 [79,'non-recharging deep aquifers',{sameAs:'fossil groundwater'}],
 [27,'game theory',{sameAs:'strategic interdependence'}],[27,'game theory',{tier:2}],
 [9,'producer responsibility for electronic waste',{sameAs:'extended producer responsibility'}],
 [98,'fishing grounds',{sameAs:'fish stocks'}],[21,'financial economies',{tier:2}],
 [21,'economies of scope','no'],[239,'germanium','no'],[38,'hysteresis','no'],
 [317,'doctors','no'],[325,'credit history','no'],[325,'predict repayment','ok'],
 [204,'asymmetric information',{notSameAs:'adverse selection'}],
 [337,'loss-absorbing capacity',{sameAs:'absorb losses'}],
 [351,'time pressure',{sameAs:'limited time'}],[351,'bounded rationality',{tier:2}],
 [366,'low import intensity',{tier:3}],[366,'lower imports',{tier:2}]
];
