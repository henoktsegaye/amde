import { investingOpening, investingProject } from './introductions/investing.ts'
import { introduce } from './introductions/chapter.ts'
import { investingCases } from './practice/investing.ts'
import { withPractice } from './practice/expand.ts'
import type { Block, Node, Section, Subject } from './content'

const link = (title: string, href: string): Block => ({ type: 'reading-link', title, href })
const workbook = link('Open the practice workbook · Excel', '/Learning-Portfolio.xlsx')
const filings = link('SEC EDGAR · Find annual reports and proxy statements', 'https://www.sec.gov/edgar/search/')
const apple = link('Apple FY2026 · Check the consolidated statements of operations in Item 8', 'https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm')

type Case = {
  slug: string
  title: string
  concept: string
  example: [string, string]
  practice: [string, string]
  quiz: [string, string[], number, string]
  extras?: Block[]
}

function phase(id: string, title: string, previous: string, milestone: string, cases: Case[]): Node {
  const sectionId = 'invest-' + id
  const lessons = cases.map(({ slug, title, concept, example, practice, extras }) => {
    const key = 'invest-' + slug
    return {
      id: key, title, minutes: extras ? 10 : 6,
      screens: [
        { id: key + '-case', title, blocks: [
          { type: 'text', body: concept },
          { type: 'example', title: example[0], body: example[1] },
        ] satisfies Block[] },
        { id: key + '-practice', title: 'Try it yourself', blocks: [
          { type: 'check', prompt: practice[0], answer: practice[1] },
          ...extras ?? [],
        ] satisfies Block[] },
      ],
    }
  })
  const section: Section = {
    id: sectionId, title: milestone, lessons,
    quiz: { id: sectionId + '-quiz', questions: cases.map(({ quiz: [prompt, options, answer, explanation] }, i) => {
      const lesson = lessons[i]
      return { type: 'mc', id: lesson.id + '-question', prompt, options, answer, explanation,
        review: { lessonId: lesson.id, screenId: lesson.screens[0].id, title: lesson.title } }
    }) },
  }
  return { id, title, prereqs: previous ? [previous] : [], sections: [section] }
}

const money = phase('money', 'The language of money', '', 'Reconcile a lemonade stand’s first month', [
  {
    slug: 'balance', title: 'What do you own and owe?',
    concept: 'A balance sheet freezes one date. Assets are resources you control. Liabilities are obligations. Equity is the residual claim, so assets = liabilities + equity. An income statement measures performance over a period. Keep the two time frames separate.',
    example: ['Opening day in Addis Ababa', 'You put 1,000 birr into a stand and borrow 500. Paying 600 for equipment leaves 900 in cash and 600 in equipment. The lender still has a claim for 500. Your equity is 1,000. Neither funding source counts as a sale.'],
    practice: ['You pay back 200 of principal immediately. What changes?', 'Cash falls to 700 and debt to 300. Assets of 1,300 still equal 300 plus 1,000. Interest would be an expense. Principal repayment leaves profit unchanged.'],
    extras: [workbook, {type:'text', body:'Personal audit · Use the Audit tab privately. Estimate what you own at today’s values and subtract outstanding balances. Separately calculate a typical month’s cash surplus. Someone can have positive net worth and still run short on payday.'}],
    quiz: ['A shop borrows 800 in cash. What rises immediately?', ['Profit and cash', 'Assets and liabilities', 'Equity alone'], 1, 'Cash and the obligation both rise by 800. The loan creates no sales.'],
  },
  {
    slug: 'margins', title: 'Where does each birr of sales go?',
    concept: 'Revenue is the amount earned from customers. Deduct the direct cost of what you sold to get gross profit. Deduct operating expenses to get operating profit. Interest and taxes then reduce the bottom line in this example. Divide each profit by revenue for its margin. Markup divides gross profit by direct cost.',
    example: ['The original stand, before any early repayment', '100 drinks at 10 earn 1,000. Ingredients cost 600, rent 150 and depreciation 50. Depreciation spreads equipment cost across useful months. Gross profit is 400, operating profit 200. After 20 interest and 30 tax, net income is 150. Margins are 40%, 20% and 15%. Markup is 400 ÷ 600, or 66.7%.'],
    practice: ['Change cost per cup from 6 to 7 on the Stand tab. Hold volume and the illustrative tax bill fixed. How much profit disappears?', 'Each of 100 drinks loses 1 birr of profit. Gross margin becomes 30% and net income falls from 150 to 50. In a forecast, revisit tax and demand before assuming a price rise will fix it.'],
    extras: [workbook],
    quiz: ['A drink costs 8 and sells for 12. What is gross margin?', ['50%', '25%', '33.3%'], 2, 'Gross profit is 4. Divide by the selling price of 12 for margin. Dividing by 8 gives markup.'],
  },
  {
    slug: 'cash', title: 'Can a profitable business run out of cash?',
    concept: 'A sale on credit creates a receivable until payment arrives. Cash can sit in inventory before a sale. Suppliers who allow payment later finance part of that wait. Estimate the cash cycle as inventory days + collection days − supplier credit days. Working capital equals current assets less current liabilities. Liquidity concerns near-term payments and solvency concerns longer-term obligations.',
    example: ['Follow the stand’s cash', 'Customers still owe 300. Collect 700 and pay 600 ingredients, 150 rent, 20 interest and 30 tax. Operating cash is −100. Equivalently, take profit of 150, add back 50 noncash depreciation and subtract 300 new receivables. Investing uses 600 for equipment. Financing brings in 1,500. Closing cash is 800. Assets are 800 cash + 300 receivables + 550 equipment = 1,650, matching debt of 500 and equity of 1,150.'],
    practice: ['Stock waits 12 days, buyers take 20 days and suppliers allow 15. What happens if buyers take 35 days?', 'The funding gap grows from 17 to 32 days. More credit sales can increase working capital while draining cash. Check when bills actually fall due.'],
    extras: [link('SEC · Trace the connections between statements','https://www.sec.gov/investor/pubs/begfinstmtguide.htm')],
    quiz: ['A buyer settles yesterday’s 300 receivable. What happens today?', ['Cash rises and receivables fall', 'Sales rise by another 300', 'Equity rises by 300'], 0, 'The sale was already recorded. Collection exchanges one asset for another.'],
  },
  {
    slug: 'time', title: 'What will future money buy?',
    concept: 'Compounding earns a return on earlier returns. Multiply today’s amount by (1 + rate) for each year. Discounting reverses the process. Inflation raises the price of a basket of goods, so compare money growth with price growth in the same currency and period.',
    example: ['Hypothetical annual rates', '1,000 growing at 10% becomes 1,100 then 1,210. At a 10% discount rate, 1,210 due in two years is worth 1,000 today. If prices rise 12% in year one, real return is 1.10 ÷ 1.12 − 1, about −1.79%.'],
    practice: ['A supplier offers 1,050 next year instead of 1,000 today. At an 8% required return, what is the offer worth today?', '1,050 ÷ 1.08 = 972.22. The delay costs 27.78 in present value versus immediate payment. This assumes the stated discount rate captures the risk.'],
    extras: [link('Investor.gov · Experiment with compounding','https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator'),{type:'text',body:'Further reading · Use Financial Intelligence for Entrepreneurs to revisit accruals. Treat Rich Dad Poor Dad as a discussion of habits. Use accounting definitions when classifying assets and debt.'}],
    quiz: ['At 5% compounded annually, what does 200 become after two years?', ['220', '220.50', '210'], 1, 'The second year earns 5% on 210, including the first year’s gain.'],
  },
])

const business = phase('business', 'Business models and competitive advantage', 'money', 'Write a one-page business analysis', [
  {
    slug: 'model', title: 'Who pays, and what does growth cost?',
    concept: 'Start with the paying customer, unit sold, frequency and cost of serving one more unit. Subscription software earns recurring fees while users stay. A factory may need large capital expenditures (capex) for equipment before selling its first unit. A platform can have network effects when each additional participant makes the service more useful to others.',
    example: ['Two ways to earn 10,000 a month', 'A café sells 500 orders at 20. A software firm serves 100 accounts at 100. The café may need a second machine at peak hours. Software may need expensive computing for each new user. Ask which cost rises with use and which arrives in large steps.'],
    practice: ['A delivery platform doubles its drivers. What observation would support a network effect?', 'Shorter waits lead to more repeat orders, which in turn keep drivers busy. Compare similar neighborhoods without new discounts. Driver count alone tells you little about value to customers.'],
    quiz: ['Which purchase is most likely capex?', ['Monthly wages', 'Coffee beans used today', 'An espresso machine used for five years'], 2, 'A durable machine provides benefits across periods. The business pays cash upfront and usually recognizes depreciation over time.'],
  },
  {
    slug: 'moat', title: 'Would customers stay if a rival cut prices?',
    concept: 'A moat is an advantage that can persist despite competitors trying to copy it. A brand may support premium prices. Switching costs arise when moving data or retraining people is costly. A cost advantage lets a firm profit at prices that squeeze a rival. Each claim needs a test.',
    example: ['A café beside an office', 'A queue might reflect brand loyalty, or simply the only convenient entrance. When another café opens nearby, track repeat visits and realized prices after discounts. Stable repeat orders without promotions would strengthen the loyalty hypothesis.'],
    practice: ['Write a one-page analysis of a shop you know. Explain acquisition, largest cost, closest substitute and one observation that would weaken your moat claim.', 'Example: office workers notice the storefront. Rent is my largest-cost hypothesis, pending a lease or owner interview. The office kitchen competes on convenience. If a new entrance moves most orders away, location explains demand better than brand.'],
    extras: [{type:'text',body:'Read Understanding Michael Porter by Joan Magretta on competitive positioning. Use The Lean Startup to design a small test of your weakest assumption.'}],
    quiz: ['Which evidence best supports switching costs?', ['Clients cite months of migration work at renewal', 'Downloads rose last week', 'The company hired more salespeople'], 0, 'Migration work is a specific cost of leaving. Growth alone cannot explain retention.'],
  },
  {
    slug: 'unit', title: 'Does acquiring a customer pay back?',
    concept: 'Divide acquisition spending by customers acquired to estimate customer acquisition cost (CAC). Monthly customer churn is the fraction of starting customers lost that month. With constant churn, stable monthly contribution and no discounting, approximate lifetime contribution (LTV) as monthly revenue less variable service cost, divided by churn.',
    example: ['A subscription cohort', 'Spend 12,000 to sign 100 customers. CAC is 120. Each pays 30 per month and costs 10 to serve. A customer who stays contributes 20 a month and covers CAC in six months. At 5% monthly churn, estimated lifetime contribution is 20 ÷ 0.05 = 400 before acquisition and fixed costs.'],
    practice: ['A new channel halves CAC to 60 but churn rises to 20%. Which channel produces more expected contribution after CAC?', 'The new channel yields 20 ÷ 0.20 − 60 = 40 per customer versus 280 originally. Check actual retention by signup month. A constant churn model can overstate lifetime when many leave early.'],
    quiz: ['Starting with 200 customers, you lose 10 and add 30. What is monthly customer churn?', ['10%', '5%', '15%'], 1, 'Divide 10 departures by the 200 starting customers. New signups affect net growth.'],
  },
  {
    slug: 'filings', title: 'Read a 10-K like a business owner',
    concept: 'For a US annual filing, read Item 1 for the business, Item 1A for risks, Item 7 for management’s explanation and Item 8 for financial statements and notes. Record units and fiscal dates. Yearly growth equals current revenue divided by prior revenue minus one. Three growth rates need four annual totals.',
    example: ['Apple in millions of US dollars', 'FY2026 net sales of 478,834 divided by FY2025 sales of 416,161 imply about 15.1% growth. Net income of 132,175 divided by 478,834 gives a 27.6% net margin. A supply disruption could reduce units shipped. Look for evidence in product sales and inventory commentary before attributing a change to that risk.'],
    practice: ['Use the Portfolio tab to check FY2025 Apple growth against FY2024 sales of 391,035. Then pick another company and connect a risk in Item 1A to a specific line in Item 8.', 'Apple grew about 6.4%. For a software provider, higher data center costs could raise cost of revenue and compress gross margin. Compare that cost with sales growth and check management’s explanation.'],
    extras: [workbook, apple, filings],
    quiz: ['You have revenue for 2024, 2025 and 2026. What else is needed for three annual growth rates ending in 2026?', ['2026 earnings', '2027 estimates', '2023 revenue'], 2, 'The first comparison divides 2024 revenue by 2023 revenue.'],
  },
])

const valuation = phase('valuation', 'Price and value', 'business', 'Defend a range of values per share', [
  {
    slug: 'claims', title: 'Which part of a company are you pricing?',
    concept: 'A share represents a fraction of equity. Multiply share price by shares outstanding for market capitalization. To compare operating businesses, simplified enterprise value (EV) adds debt and subtracts excess cash. This example assumes no preferred shares or minority interests. Actual acquisition terms may include a premium and other adjustments.',
    example: ['Same equity price, different financing', 'Both firms have 100 shares priced at 10. A has 400 debt and 100 excess cash, giving EV of 1,300. B has no debt and 200 excess cash, giving EV of 800. Buying equity leaves the company responsible for its debt.'],
    practice: ['A business has operations worth 2,000, debt of 600, excess cash of 100 and 50 shares. What belongs to each share?', 'Equity is 2,000 − 600 + 100 = 1,500. Divide by 50 to get 30. Dividing operating value directly by shares would ignore lenders.'],
    quiz: ['Equity trades at 900, debt is 250 and excess cash is 50. What is simplified EV?', ['1,100', '700', '1,200'], 0, 'Add 250 to 900 and subtract 50.'],
  },
  {
    slug: 'multiples', title: 'Why can cheaper sales buy expensive profits?',
    concept: 'Divide equity market value by annual earnings for P/E, revenue for P/S or book equity for P/B. Use comparable periods and matching claims. Losses make ordinary P/E comparisons unhelpful. P/S ignores margins. P/B can miss internally developed assets and becomes hard to interpret with negative equity.',
    example: ['Two fictional beverage companies', 'Fizz has market value 600, sales 300, earnings 30 and book equity 150. Its multiples are 20× earnings, 2× sales and 4× book. Pop costs 450 with the same sales but earns 15. That is 1.5× sales and 30× earnings. Pop keeps only 5% of sales versus 10% for Fizz.'],
    practice: ['At unchanged prices and sales, what earnings and margin would give Pop the same P/E as Fizz?', '450 ÷ 20 = 22.5 of earnings, or 7.5% of sales. Now ask which costs could fall enough to deliver that margin.'],
    extras: [{type:'text',body:'Peer exercise · Pick two public competitors. Record share prices on the same date, shares outstanding and annual earnings and sales. Compute both multiples. Check differences in product mix, leverage and growth before defending a premium.'},filings],
    quiz: ['A firm trades at 3× sales with a 10% net margin. What is P/E on the same period?', ['3×', '30×', '0.3×'], 1, 'For each 1 of sales, price is 3 and profit is 0.10. Divide 3 by 0.10.'],
  },
  {
    slug: 'fcf', title: 'How much cash can operations support?',
    concept: 'EBITDA means earnings before interest, taxes, depreciation and amortization. It omits equipment purchases and cash tied up in working capital. For a simple unlevered forecast, start with operating profit after tax, add back noncash depreciation, subtract capex and subtract increases in operating working capital.',
    example: ['A growing workshop', 'Operating profit is 100 after 20 depreciation. EBITDA is 120 with no amortization. At a 25% operating tax rate, after-tax operating profit is 75. Spend 50 on machines and tie up 15 more in inventory. Cash flow available to all capital providers is 75 + 20 − 50 − 15 = 30.'],
    practice: ['What if suppliers extend credit by 10, reducing the working capital increase to 5?', 'Cash flow rises to 40. EBITDA stays 120. The timing benefit may reverse when suppliers collect. Avoid counting the same extension every year.'],
    quiz: ['Capex jumps by 25 with all other inputs fixed. What happens to free cash flow?', ['It rises by 25', 'It stays flat', 'It falls by 25'], 2, 'An equipment purchase uses cash even when its expense is spread over years.'],
  },
  {
    slug: 'dcf', title: 'Build a discounted cash flow estimate',
    concept: 'A discounted cash flow model (DCF) estimates intrinsic value from future cash. Discount cash available to all capital providers at a rate reflecting the cost of debt and equity together. Divide each year’s cash by (1 + rate) raised to that year. For a continuing business, include the value of cash beyond the forecast. Keep currency and inflation assumptions consistent.',
    example: ['A two-year contract that ends with no resale value', 'With 110 at the end of year one and 121 at the end of year two, a 10% discount rate gives 110 ÷ 1.10 + 121 ÷ 1.10² = 200. At 15% the same cash is worth about 187. At a price of 160 the margin of safety relative to 200 is (200 − 160) ÷ 200 = 20%. An estimate can still be wrong.'],
    practice: ['At 10%, year two cash falls to 60.50. Is the 160 price still below your estimate?', 'The second payment is worth 50 today. Total value drops to 150, below the price. Write the cash flow assumption that would change your decision before checking a market quote.'],
    extras: [workbook,link('Aswath Damodaran · Match cash flows with discount rates','https://pages.stern.nyu.edu/adamodar/pdfiles/eqnotes/dcfall2pg.pdf'),{type:'text',body:'Read chapters 8 and 20 of The Intelligent Investor for market behavior and margin of safety. Test a simple ranking rule from Joel Greenblatt against companies with very different capital needs.'}],
    quiz: ['At a 10% rate, what is 242 due in two years worth today?', ['200', '220', '242'], 0, 'Divide by 1.10 twice. A single division discounts only one year.'],
  },
])

const strategy = phase('strategy', 'Strategy and capital allocation', 'valuation', 'Write and challenge a paper investment decision', [
  {
    slug: 'allocation', title: 'What should management do with spare cash?',
    concept: 'After maintaining enough liquidity, a company can reinvest, acquire a business, repay debt, pay dividends or repurchase shares. Compare each use with its best alternative. Return on equity (ROE) divides annual net income by average shareholder equity. Debt can shrink the equity base and magnify losses. Historical ROE alone cannot tell you what the next project will earn.',
    example: ['An extra 1,000', 'A shop earns 200 on average equity of 1,000, a 20% ROE. A new location would earn only 70 annually on another 1,000. Paying off a 10% loan saves 100 in first-year interest. Ignoring taxes and fees, expansion must justify giving up that saving while accepting more uncertainty.'],
    practice: ['A rival offers its shop for 1,000. Expected annual cash is 130 before 50 of required maintenance spending. Does the headline yield settle the choice?', 'After maintenance, only 80 remains. Compare timing, growth, resale value and integration costs with the debt option. A dividend would let owners choose another use themselves.'],
    extras: [{type:'text',body:'Read The Outsiders by William Thorndike. Pick one acquisition and reconstruct what else management could have done with the same money.'}],
    quiz: ['Profit stays 100 while average equity falls from 1,000 to 500. What can you conclude?', ['Operating profit doubled', 'ROE rose from 10% to 20%', 'The next project earns 20%'], 1, 'A smaller denominator raises ROE even without any earnings improvement.'],
  },
  {
    slug: 'shares', title: 'Did the buyback help remaining owners?',
    concept: 'A repurchase spends company cash and reduces shares outstanding if shares stay retired or in treasury. Compare the value surrendered with the claim removed. New issuance dilutes existing ownership percentages. The value per share also depends on what the company receives in exchange.',
    example: ['A company worth 1,000 including cash, split into 100 shares', 'Buying back 10 shares at 8 leaves 920 across 90 shares, or 10.22 each. Paying 12 instead leaves 880 across 90, or 9.78. Both transactions reduce the share count. Only the first increases estimated value per remaining share under these assumptions.'],
    practice: ['You hold 10 of 100 shares. The company issues 25 at fair value of 10. What changes?', 'Your stake falls from 10% to 8%. With 250 extra cash, total value becomes 1,250 over 125 shares. Each is still worth 10 assuming no fees or other changes.'],
    quiz: ['Which fact matters most when judging a buyback in this model?', ['The CEO announced it', 'The share count fell', 'The price paid relative to estimated value'], 2, 'Paying too much can transfer value from continuing owners to sellers.'],
  },
  {
    slug: 'stress', title: 'Pressure-test the CEO’s story',
    concept: 'Fixed costs make operating profit sensitive to volume. This is operating leverage. Higher rates can also raise refinancing costs and reduce demand. Read a US proxy statement (DEF 14A) for executive targets and insider ownership. Compare incentives with decisions and check earnings-call promises against later results.',
    example: ['A fictional fitness chain', 'Revenue of 1,000 less variable costs of 400 and fixed costs of 500 leaves 100. A 10% sales decline at the same variable cost ratio leaves 900 − 360 − 500 = 40. Refinancing 500 of debt from 6% to 10% adds 20 annual interest. A bonus based on new locations could still reward expansion.'],
    practice: ['A CEO blames rates for the fall in operating profit. Which figures would you request?', 'Separate attendance, price, variable cost and leases from interest expense. Financing costs directly affect pretax earnings below operating profit. Rates may also hurt demand indirectly. Compare mature locations with new ones.'],
    extras: [filings,{type:'text',body:'CEO critique · Pick a struggling firm such as Peloton. Read a prior annual report and listen to one earnings Q&A through investor relations. Record a dated forecast, the incentive behind it and the next reported outcome. Compare a product explanation with an execution explanation. Identify evidence that would distinguish them.'}],
    quiz: ['Sales rise 100, variable costs rise 40 and fixed costs stay flat. How much does operating profit rise?', ['60', '100', '40'], 0, 'Only 60 of extra sales remains after incremental costs.'],
  },
  {
    slug: 'portfolio', title: 'From three companies to a paper decision',
    concept: 'A stock is ownership. A bond is a loan subject to repayment and interest-rate risk. A fund pools holdings and may still concentrate in one sector. Diversification spreads specific risks while broad market risk remains. Compare alternatives over the same horizon, currency and fees. Money needed soon may force a sale during a decline.',
    example: ['Three names, one shared risk', 'Three technology companies can all suffer if spending on computing disappoints. With equal starting weights, returns of −30%, +6% and +3% average −7%. Compare with a broad market total-return benchmark over the same dates, including dividends on both sides. A short winning streak offers little evidence of skill.'],
    practice: ['Paper only · Use the workbook to compare three firms. Write one page choosing to watch, pass or simulate a purchase. Include a dated hypothetical price, value range, risk, alternative, review date and evidence that would reverse your decision.', 'Sample pass: the contract trades at 160 and my scenarios span 150–200. I cannot estimate renewal risk. I will track a broad benchmark and revisit after the customer confirms payment next quarter. A defensible memo separates reported figures from assumptions and states how the downside affects the decision.'],
    extras: [{type:'steps',items:[
      {title:'Inversion',body:'Describe how the investment could fail. Which debt maturity or lost customer would exhaust cash first?'},
      {title:'Second-order thinking',body:'A 10% price increase followed by 15% fewer orders leaves 1.10 × 0.85 = 93.5% of sales. Recalculate profit after variable costs too.'},
      {title:'Opportunity cost',body:'Name the best alternative you would give up and compare its risk, fees and liquidity.'},
      {title:'Circle of competence',body:'Underline the assumption you cannot explain. Decide what evidence would make it possible to estimate.'},
      {title:'Survivorship bias',body:'Find a failed competitor from the same starting year. Check whether your original rule would have selected it too.'},
    ]},workbook,link('Investor.gov · Explore investment types, risk and fees','https://www.investor.gov/introduction-investing')],
    quiz: ['A study uses only companies still listed today to test a strategy from ten years ago. What is missing?', ['A higher discount rate', 'Companies that failed or delisted', 'More recent prices alone'], 1, 'Excluding firms that disappeared can bias the result. Reconstruct the original set and include their outcomes.'],
  },
])

const investingBase: Subject = {
  id: 'investing', title: 'Investing & Business', accent: '#0F766E', tint: 'rgba(15,118,110,0.12)',
  description: 'Read financial statements, test a business advantage and value a company with a paper portfolio.',
  nodes: [money, business, valuation, strategy],
}

export const investing = introduce(withPractice(investingBase, investingCases), investingOpening, investingProject)
