import type { CaseStudy } from './expand'

export const investingCases = {
  "invest-balance": {
    "question": "How can a business spend cash without getting poorer?",
    "mechanism": "Picture a print shop opening on Monday with 12,000 birr from its owner. A balance sheet asks two questions about that exact moment. Which resources does the shop control? Who has a claim on them? At opening, all 12,000 is cash and the entire claim belongs to the owner.",
    "example": "The shop pays 4,000 for a printer it expects to use for years. Cash falls to 8,000 and equipment rises to 4,000. Next it takes delivery of 1,500 in unused paper on supplier credit. Assets now total 13,500. The supplier has a claim for 1,500 and the owner still has 12,000. Subtracting the printer purchase as a second loss would count the same cash outflow twice. Its cost will enter expenses gradually as the printer is used.",
    "prompt": "The shop pays the supplier 500 before using any paper. Rebuild the balance sheet.",
    "feedback": "Cash falls to 7,500. Add 4,000 of equipment and 1,500 of paper to get 13,000. Subtract the remaining 1,000 payable and equity is still 12,000. Paying a bill settles a claim already recorded."
  },
  "invest-margins": {
    "question": "Why did a busy month leave so little profit?",
    "mechanism": "Imagine charging 100 birr per print order. Paper and ink cost 40 per order. The remaining 60 must cover rent, wages and other operating expenses before owners see any earnings. Separate amounts that change with each order from the fixed monthly bill.",
    "example": "At 100 orders sales are 10,000. Direct costs are 4,000, leaving 6,000 gross profit. With 5,000 of monthly overhead, operating profit is 1,000. Dividing each profit by sales gives a 60% gross margin and a 10% operating margin. A 10% discount cuts the price to 90. At the same volume costs remain 9,000 and the entire operating profit disappears.",
    "prompt": "How many discounted orders restore the original operating profit?",
    "feedback": "Each now contributes 50. Covering 5,000 and earning another 1,000 requires 6,000 divided by 50, or 120 orders. This assumes the extra work fits existing capacity."
  },
  "invest-cash": {
    "question": "Which week could the shop miss payroll?",
    "mechanism": "Put the day a customer receives an order and the day they pay on separate lines. Revenue can appear on the first date. A receivable records the customer’s obligation until cash arrives. Payroll requires money the shop can spend today.",
    "example": "Start with 2,000 birr. Pay 1,200 for materials and use them to deliver a 3,000 order on credit. After recording 1,000 in wages owed, the order shows 800 profit before other costs. The bank still holds just 800. If wages fall due tomorrow and the customer pays next month, the shop faces a 200 shortfall. The income statement answers whether the job earned money. The dated bank movements explain whether it can pay on time.",
    "prompt": "The customer pays 600 immediately. What changes at delivery?",
    "feedback": "Cash rises to 1,400 and the outstanding receivable falls to 2,400. The job earns the same 800, but paying wages now leaves 400 in the bank."
  },
  "invest-time": {
    "question": "Can your account grow while your buying power falls?",
    "mechanism": "Choose a basket you could buy today with 1,000 birr. Tomorrow’s account balance is useful only in relation to tomorrow’s basket price. For a hypothetical comparison, hold the contents of the basket fixed and ignore fees and taxes.",
    "example": "After two years at 10% compounded annually, 1,000 becomes 1,100 and then 1,210. The extra ten in year two is interest on earlier interest. If basket prices rise 12% each year, the basket costs 1,120 and then 1,254.40. Divide 1,210 by 1,254.40 to get about 0.965 baskets. You gained 210 birr while losing about 3.5% of the initial purchasing power.",
    "prompt": "What annual account growth would preserve exactly one basket under these assumptions?",
    "feedback": "Twelve percent. Applying the same multiplier to both amounts keeps their ratio at one. Subtracting inflation from growth gives an approximation, while dividing the growth factors gives the exact ratio."
  },
  "invest-model": {
    "question": "When does a new customer require another employee?",
    "mechanism": "A delivery subscription collects a fixed fee each month. The customer buys access to deliveries, but the operator pays for individual trips. Look at both units before projecting the value of another subscription.",
    "example": "Ten shops pay 500 each. Each requests four trips at 60 per trip. Revenue is 5,000 and trip costs are 2,400, leaving 2,600 before fixed costs. A new shop asking for ten trips contributes 500 minus 600, a loss of 100 even before another driver is needed. Averages across the first ten shops hid this possibility.",
    "prompt": "The current driver can make 45 trips per month. How many ordinary four-trip subscribers fit after the original ten?",
    "feedback": "Only one. Forty trips leave room for five, so a second ordinary subscriber would bring the total to 48. Recalculate costs at the point where capacity changes."
  },
  "invest-moat": {
    "question": "Does renewal prove customers prefer the product?",
    "mechanism": "A payroll provider keeps 98 of 100 customers. They might value the service, face expensive migration, or simply be locked into contracts. Each story predicts a different response when contracts expire and a rival offers free migration.",
    "example": "Suppose only ten customers could leave this year. Two left, so retention among those able to decide was eight out of ten. The other ninety supplied revenue but little evidence about willingness to stay. Track the next renewal group, discounts needed to retain it and whether departing customers name missing features. A company that retains everyone by cutting prices may be giving up the profit the supposed advantage was meant to protect.",
    "prompt": "A competitor offers migration and retention stays high. Have you established pricing power?",
    "feedback": "You have evidence that migration cost alone may not explain loyalty. Check realized prices, discounts and comparable renewal cohorts before drawing a conclusion about willingness to pay."
  },
  "invest-unit": {
    "question": "Why can average payback mislead you?",
    "mechanism": "Put customers acquired in the same month into a group called a cohort. Follow the original group through time. Counting only accounts still active makes acquisition look cheaper because money spent finding customers who left disappears from the calculation.",
    "example": "A campaign costs 6,000 and brings sixty customers. Each contributes 25 per active month after variable costs. The simple payback estimate is 100 divided by 25, or four months. If all sixty pay for two months and half then leave, the first two months recover 3,000. Thirty remaining customers contribute 750 monthly, so the other 3,000 takes four more months. Actual payback reaches six months if nobody else leaves.",
    "prompt": "Ten more leave before month three. When is the original spend recovered?",
    "feedback": "Twenty customers contribute 500 per month. The remaining 3,000 takes six more months, making eight months from the start. This excludes fixed overhead and financing costs."
  },
  "invest-filings": {
    "question": "How can you verify a growth story yourself?",
    "mechanism": "Build a small evidence record for each number. Copy the statement name, row label, period, currency and units. A heading that says amounts are in millions changes the scale of every monetary row. Per-share figures often have a separate convention.",
    "example": "A fictional company reports sales of 120 million compared with 100 million. Management attributes growth to higher demand. A footnote says a newly acquired business contributed 18 million and had no sales in the comparison period. Subtract 18 from 120 to get 102. Against 100, the remaining increase is just 2%. Even that could come from price changes. The headline growth is arithmetically correct while the explanation still needs evidence.",
    "prompt": "What would you request to distinguish higher prices from more units sold?",
    "feedback": "Look for comparable unit volumes and realized selling prices for the same products, periods and business perimeter. Changes in product mix can also alter the average price without a price increase on any single item."
  },
  "invest-claims": {
    "question": "What does a buyer take on besides the shares?",
    "mechanism": "Two identical workshops each generate the same operating income. One borrowed heavily to buy equipment. A share buyer takes the residual claim after lenders, so comparing the share prices alone can make the indebted workshop look unusually cheap.",
    "example": "Workshop A has equity worth 800, debt of 300 and 100 of excess cash. In a simplified model with no other claims, enterprise value is 800 plus 300 minus 100, or 1,000. Workshop B has equity worth 1,000 and neither debt nor cash. Both operations have the same implied price. Cash is subtracted because a buyer could use that excess to offset the purchase cost.",
    "prompt": "What if A needs 80 of its cash for normal operations and you subtract only excess cash?",
    "feedback": "Only 20 is available to offset the cost. Under that convention the estimate rises to 1,080. State which cash definition you use before comparing firms."
  },
  "invest-multiples": {
    "question": "How can two sales multiples hide a fourfold difference?",
    "mechanism": "Suppose two firms each sell 1,000 of goods annually and each has an equity value of 2,000. The price to sales ratio is two for both. A sales figure tells you how much customers spend. To price the earnings left for owners, follow that money through costs.",
    "example": "Firm A keeps 200 as net income, so its equity costs ten times annual earnings. Firm B keeps 50, so its equity costs forty times earnings. Divide the sales multiple of two by the net margin expressed as a decimal to reproduce each result. This works because the same sales figure appears in both ratios and cancels out.",
    "prompt": "Firm B reports a one-time gain of 150 next year. Has the operating gap disappeared?",
    "feedback": "Reported earnings could reach 200 without any improvement in the underlying operation. Separate the gain and check whether ordinary costs or selling prices changed before treating the lower multiple as durable."
  },
  "invest-fcf": {
    "question": "Can delaying a bill make cash generation look stronger?",
    "mechanism": "Start with cash from operations and subtract cash spent on long-lived equipment for a simple free cash flow measure. Then investigate which movements reflect timing. A supplier willing to wait effectively finances part of the operating cycle.",
    "example": "A shop reports 900 of operating cash and spends 300 on equipment, leaving 600. During the year unpaid supplier bills grew by 250 because a payment moved into January. Had the shop paid on the original date, operating cash would have been 650 and the remainder 350. Both calculations use the same customer demand and equipment purchases. One captures actual bank movements and the other explores a timing assumption.",
    "prompt": "Should you subtract 250 every year in your forecast?",
    "feedback": "Only if the same incremental timing benefit is included each year. A stable payable balance creates no fresh increase. Model when the outstanding bills are actually settled."
  },
  "invest-dcf": {
    "question": "How much of your estimate depends on the last line?",
    "mechanism": "Separate the cash you forecast year by year from the amount you assume the business is worth at the end. Draw a timeline with today at zero. A payment at the end of year two must be discounted twice even if you calculated it today.",
    "example": "Assume 110 of equity cash flow in year one and 121 in year two. At a hypothetical 10% required return these are each worth 100 today. Selling the remaining equity immediately after the second payment for 1,210 adds another 1,000 today. Of the 1,200 estimate, roughly 83% depends on the sale. A detailed two-year forecast cannot remove uncertainty about that assumed buyer.",
    "prompt": "The sale estimate falls by 20%. What is the revised present value?",
    "feedback": "The discounted sale falls from 1,000 to 800. Add the unchanged 200 of distributions to get 1,000. The total falls by about 16.7%. Keep the sale price exclusive of the last payment to avoid counting it twice."
  },
  "invest-allocation": {
    "question": "What does the next machine earn?",
    "mechanism": "The return on old equipment can differ sharply from the return on a proposed purchase. Ask which orders the business would lose if it declined the investment. Existing orders transferred to a faster machine count only through the savings they generate.",
    "example": "A machine costs 10,000. Managers forecast 4,000 in annual contribution from orders it will process. Existing equipment could already handle orders worth 2,500 of that contribution. If there are no other savings, the incremental contribution is 1,500. Annual maintenance of 500 leaves 1,000 before taxes and other costs. At that pace simple recovery takes ten years, longer than an assumed six-year life.",
    "prompt": "What if the old machine can now take 2,000 of genuinely new contribution each year?",
    "feedback": "Count that released capacity once. The annual incremental amount becomes 3,000 after maintenance. Check demand, useful life and timing before comparing the project with another use of cash."
  },
  "invest-shares": {
    "question": "Why might earnings per share rise while value falls?",
    "mechanism": "Consider a company with 100 shares and an estimated total equity value of 1,000 including spare cash. Each share represents an estimated ten units of value. Retiring a share makes each remaining share a larger fraction of a smaller pool.",
    "example": "The company pays fifteen apiece for twenty shares. It spends 300, leaving an estimated 700 for eighty shares, or 8.75 each. If annual earnings stay at 100, earnings per share rise from one to 1.25. That increase comes entirely from dividing by fewer shares. Paying more than the assumed value transferred wealth to the sellers under this model.",
    "prompt": "Repeat at a purchase price of eight.",
    "feedback": "Spending 160 leaves 840 for eighty shares, or 10.50 each. Earnings per share still reach 1.25 under the unchanged earnings assumption. The price paid explains the different value outcome."
  },
  "invest-stress": {
    "question": "How far can orders fall before the shop loses money?",
    "mechanism": "Begin with the amount left by one order after its variable costs. This contribution goes toward the fixed bill. Dividing the fixed bill by contribution tells you how many orders are needed to break even when prices and costs stay constant.",
    "example": "At 100 orders with 40 contribution each, the shop has 4,000 to cover fixed costs of 3,200. Profit is 800. A 10% volume decline leaves ninety orders and 3,600 contribution. Profit halves to 400 because the fixed bill absorbs the same amount. Eighty orders cover the bill exactly. This explains why a modest change in sales can dominate a profit forecast.",
    "prompt": "A supplier raises costs by eight per order. Where is break-even now?",
    "feedback": "Contribution falls to 32. Dividing 3,200 by 32 gives 100 orders. The original volume now leaves no operating cushion. A forecast that changes volume alone would miss this interaction."
  },
  "invest-portfolio": {
    "question": "Are three different holdings exposed to the same event?",
    "mechanism": "Build a paper portfolio and describe how each fictional company earns cash. Group positions by the event that could hurt them. Different company names can hide a common customer, financing source or input cost.",
    "example": "Imagine 50% in a hotel, 30% in an airport shuttle and 20% in a local utility. In a hypothetical tourism shock the hotel falls 30%, the shuttle falls 20% and the utility is unchanged. Each 100 of portfolio value loses 15 from the hotel and six from the shuttle, leaving 79. The simple average of the three percentage changes would ignore the larger position in the hotel.",
    "prompt": "Shift ten percentage points from the hotel to the utility and repeat the same scenario.",
    "feedback": "Losses become twelve plus six, or eighteen per hundred. This scenario says nothing about a utility-specific shock. Write a second scenario with a different source of risk before comparing the two paper portfolios."
  }
} satisfies Record<string, CaseStudy>
