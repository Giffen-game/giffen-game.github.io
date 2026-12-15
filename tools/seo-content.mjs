// Hand-written text for the static "types of goods" and topic pages built by tools/build-seo-pages.mjs.
// Economics must be accurate: check any change against a textbook before it ships.

// Keyed by TIERS index (1 = Free good ... 5 = Giffen good).
export const GOODS = {
  1: {
    slug: 'free-good',
    title: 'What is a free good? Definition and examples',
    description: 'A free good has no opportunity cost because it isn’t scarce. Definition, examples and the common exam mix-up with goods that are free at the point of use.',
    body: `<p>A <b>free good</b> is a good with no opportunity cost. It isn’t scarce, so one person using it leaves no less for anyone else, and no resources have to be given up to provide it.</p>
<p>Examples: the air you breathe, sunlight, and seawater in the open ocean. Almost everything else is an <b>economic good</b>: it’s scarce, so producing it uses resources that could have made something else.</p>
<h2>The common exam mix-up</h2>
<p>A good that is free at the point of use, such as NHS treatment or state schooling, is <b>not</b> a free good. Doctors, teachers and buildings are scarce resources paid for through taxes, so these are economic goods with a real opportunity cost.</p>`,
  },
  2: {
    slug: 'normal-good',
    title: 'What is a normal good? Definition, YED and examples',
    description: 'A normal good is one whose demand rises when income rises, so its income elasticity of demand is positive. Definition, examples and how it differs from an inferior good.',
    body: `<p>A <b>normal good</b> is one whose demand rises when consumers’ incomes rise, so its <b>income elasticity of demand (YED)</b> is positive.</p>
<p>YED = % change in quantity demanded ÷ % change in income.</p>
<ul class="sp-list"><li><b>Necessities</b> are normal goods with YED between 0 and 1: demand rises with income, but less than proportionately (for example basic food and toiletries).</li>
<li><b>Luxuries</b> are normal goods with YED above 1: demand rises more than proportionately (see <a href="/types-of-goods/luxury-good/">luxury goods</a>).</li></ul>
<h2>Normal vs inferior goods</h2>
<p>An <b>inferior good</b> has a negative YED: demand falls as income rises because people switch to better alternatives. Supermarket value ranges and bus travel are common textbook examples. A <a href="/types-of-goods/giffen-good/">Giffen good</a> is a special, rare kind of inferior good.</p>`,
  },
  3: {
    slug: 'luxury-good',
    title: 'What is a luxury good in economics? Definition and YED',
    description: 'In economics a luxury good has an income elasticity of demand above 1: demand rises more than proportionately with income. Definition, examples and why it isn’t about price.',
    body: `<p>In economics a <b>luxury good</b> is a normal good with an <b>income elasticity of demand (YED) greater than 1</b>. When income rises by 10%, demand rises by more than 10%.</p>
<p>Examples often used: foreign holidays, meals out, new cars and private education. Because demand is so sensitive to income, firms selling luxuries tend to see sales rise fast in a boom and fall sharply in a recession.</p>
<h2>It’s about income, not price</h2>
<p>“Luxury” here is defined by YED, not by how expensive or exclusive something is. A good bought for status, where a higher price can make it <i>more</i> desirable, is a <a href="/types-of-goods/veblen-good/">Veblen good</a>, which is a different idea.</p>`,
  },
  4: {
    slug: 'veblen-good',
    title: 'What is a Veblen good? Definition, examples and diagram idea',
    description: 'A Veblen good is a status good whose demand can rise as its price rises, because a high price signals wealth. Named after Thorstein Veblen. Definition, examples and how it differs from a Giffen good.',
    body: `<p>A <b>Veblen good</b> is a status good whose demand can <b>rise as its price rises</b>, because a high price is part of the appeal: owning it signals wealth. Over that range the demand curve slopes upwards.</p>
<p>Examples often used: designer handbags, luxury watches and supercars.</p>
<h2>Where the name comes from</h2>
<p>Thorstein Veblen coined the phrase “conspicuous consumption” in <i>The Theory of the Leisure Class</i> (1899). The term “Veblen effect” was later set out by Harvey Leibenstein in 1950.</p>
<h2>Veblen vs Giffen goods</h2>
<p>Both can have upward-sloping demand, but for different reasons. A Veblen good is driven by <b>status and preferences</b> and is bought by the well-off. A <a href="/types-of-goods/giffen-good/">Giffen good</a> is a staple <b>inferior good</b> bought by the very poor, where the income effect of a price rise outweighs the substitution effect.</p>`,
  },
  5: {
    slug: 'giffen-good',
    title: 'What is a Giffen good? Definition, conditions and real examples',
    description: 'A Giffen good is an inferior good where a price rise increases quantity demanded, because the income effect outweighs the substitution effect. Conditions, history and real-world evidence.',
    body: `<p>A <b>Giffen good</b> is an inferior good for which a <b>rise in price increases the quantity demanded</b>, so its demand curve slopes upwards. It happens when the income effect of the price change outweighs the substitution effect.</p>
<h2>How it works</h2>
<p>Picture a very poor household that spends most of its budget on a cheap staple, such as rice, plus a little meat. When the price of rice rises, the household is effectively poorer. It can no longer afford the meat, so it buys <i>more</i> rice to get enough calories, even though rice now costs more.</p>
<h2>The conditions</h2>
<ul class="sp-list"><li>The good is <b>inferior</b> (negative income elasticity of demand).</li>
<li>It takes up a <b>large share of the budget</b> of poor households, so the income effect is big.</li>
<li>There are <b>no close, affordable substitutes</b>.</li></ul>
<h2>History and evidence</h2>
<p>The idea is named after the Victorian statistician Sir Robert Giffen. Alfred Marshall attributed it to him in the third edition of <i>Principles of Economics</i> (1895), using the example of bread for poor labourers. The often-quoted example of potatoes in the Irish famine has been questioned by later research.</p>
<p>The strongest modern evidence comes from Robert Jensen and Nolan Miller (2008, <i>American Economic Review</i>), who found Giffen behaviour for rice among very poor households in Hunan, China.</p>
<h2>Giffen vs Veblen goods</h2>
<p>Both can have upward-sloping demand, but a <a href="/types-of-goods/veblen-good/">Veblen good</a> is a status good bought by the rich, while a Giffen good is a staple bought by the very poor.</p>`,
  },
};

// Keyed by TOPICS key in index.html.
export const TOPIC_PAGES = {
  basics: {slug: 'economic-problem', intro: 'The economic problem: scarcity, choice and opportunity cost, production possibility frontiers (PPFs), factors of production, specialisation and the division of labour, and the roles of different economic agents.'},
  markets: {slug: 'markets-and-market-failure', intro: 'How markets work and when they fail: demand and supply, price, income and cross elasticities, the price mechanism, consumer and producer surplus, externalities, public goods, information gaps, government intervention and government failure.'},
  firms: {slug: 'firms-and-market-structures', intro: 'Business economics: costs, revenue and profit, economies and diseconomies of scale, objectives of firms, perfect competition, monopolistic competition, oligopoly, monopoly, contestable markets and price discrimination.'},
  labour: {slug: 'labour-market', intro: 'The labour market: derived demand and marginal revenue product, the supply of labour, wage determination, the national minimum wage, trade unions, monopsony employers and discrimination.'},
  macro: {slug: 'macroeconomics-and-policy', intro: 'Macroeconomics: aggregate demand and aggregate supply, the multiplier, the main objectives (growth, low inflation, low unemployment, a stable balance of payments), and fiscal, monetary and supply-side policies.'},
  global: {slug: 'global-economy', intro: 'The international economy: comparative advantage, the terms of trade, protectionism, trading blocs and the WTO, exchange rates, the balance of payments and globalisation.'},
  finance: {slug: 'financial-sector', intro: 'The financial sector: the functions of money, commercial and central banks, interest rates and bond prices, market failure in financial markets, and financial regulation.'},
  behaviour: {slug: 'behavioural-economics', intro: 'Behavioural economics: bounded rationality and bounded self-control, heuristics and biases such as anchoring and loss aversion, social norms, framing, and nudges and choice architecture.'},
  develop: {slug: 'development-economics', intro: 'Economic development: growth vs development, measures such as the Human Development Index (HDI), barriers to growth, primary product dependency, aid, foreign direct investment (FDI) and microfinance.'},
};
