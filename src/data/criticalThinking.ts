import { project, capstone } from './critical/applications'
import { problem, choice } from './critical/decisions'
import { evidence, numbers } from './critical/evidence'
import { habits, reasoning } from './critical/reasoning'
import { fallacies, repair } from './critical/fallacies'
import { attention, judgmentBias } from './critical/bias'
import { argumentIntroduction, criticalFoundations } from './criticalFoundations'
import { criticalPractice } from './criticalPractice'
import type { Block, Question, Section, Subject } from './content'

// Each concept has its own entry point, checkpoint, quiz, and review destination.
function concept({ id, title, lessonTitle, screenTitle, blocks, questions }: {
  id: Parameters<typeof criticalPractice>[0]
  title: string
  lessonTitle: string
  screenTitle: string
  blocks: Block[]
  questions: Question[]
}): Section {
  const sectionId = `ct-${id}`
  const lessonId = `${sectionId}-lesson`
  const screenId = `${sectionId}-case`
  const practice = criticalPractice(id)
  const last = practice[practice.length - 1]
  last.blocks.push(...blocks.filter(block => block.type === 'reading-link'))
  const introduction = blocks.filter(block => block.type !== 'reading-link')
  return {
    id: sectionId, title,
    lessons: [{
      id: lessonId, title: lessonTitle, minutes: 8,
      screens: [{ id: screenId, title: screenTitle, blocks: introduction }, ...practice],
    }],
    quiz: {
      id: `${sectionId}-quiz`,
      questions: questions.map(question => ({
        ...question, review: { lessonId, screenId, title: screenTitle },
      })),
    },
  }
}

export const criticalThinking: Subject = {
  id: 'critical-thinking',
  title: 'Critical Thinking',
  accent: '#92400E',
  tint: 'rgba(146,64,14,0.12)',
  description: 'Learn how to judge a claim, weigh the evidence and explain what would change your mind.',
  nodes: [
    { ...criticalFoundations, sections: [...criticalFoundations.sections, habits] },
    {
      id: 'ct-arguments', title: 'Arguments and reasoning', prereqs: [criticalFoundations.id],
      sections: [
        argumentIntroduction,
        concept({
          id: 'premises', title: 'Premises and conclusions',
          lessonTitle: 'Find the claim you are being asked to accept',
          screenTitle: 'What supports the recommendation?',
          blocks: [
            { type: 'text', body: 'You can now recognize an argument. To evaluate it, first separate the conclusion, the claim someone wants you to accept, from each premise, a reason they give you for accepting it. Start with a proposal small enough to fit on a receipt.' },
            { type: 'example', title: 'A request from support', body: '"Let\'s put the refund link on the receipt. Half of last week\'s support emails asked where to request a refund." Which sentence would you need to defend if someone asked "Why?"' },
            { type: 'text', body: 'Words like “therefore” and “so” often introduce a conclusion. “Since” and “because” often introduce a premise. Treat these words as clues. In “We have offered refunds since June,” the word “since” tells you when something started. In the support request there is no connecting word at all. Try supplying one yourself.' },
            { type: 'callout', body: 'The quickest test: ask "Why?" of each sentence. If a sentence is meant to answer that question, it is a premise. If it is what "Why?" was asked about in the first place, it is the conclusion.' },
            { type: 'steps', items: [
              { title: 'Find the main claim', body: 'Ask: what is the speaker trying to convince me to believe or do? That is the conclusion. Write it in one sentence.' },
              { title: 'Find the support', body: 'Ask: what reasons are given for it? Each reason is a premise. There may be more than one.' },
              { title: 'Join them with "because"', body: 'Read your conclusion, write "because," then write the premise. If the sentence sounds right, you have the structure. If it sounds odd, check whether you have the two roles reversed.' },
              { title: 'Evaluate each piece separately', body: 'A premise can be accurate but not strong enough to support the conclusion. First ask whether the email count is correct. Then ask how it supports a particular location for the link.' },
            ] },
            { type: 'compare', left: { title: 'Premise', points: ['Half of last week\'s emails asked where to request a refund.', 'This can be tested by counting and classifying email topics.', 'Even if true, it supports making refunds easier to find. Several locations could work.'] }, right: { title: 'Conclusion', points: ['Put the refund link on the receipt.', 'This is the action being recommended.', 'Customers may look on the order page instead, so location is still open.'] } },
            { type: 'check', prompt: 'Suppose the email count is accurate. What part of the recommendation could you still question?', answer: 'Customers might look for help on their order page and never reopen the receipt. The count supports improving discoverability, but leaves the best location open.' },
            { type: 'text', body: 'Now return to the library. This time someone offers two reasons in a row. Listen for a claim that does double duty. It follows from one reason and then becomes a reason for the final recommendation.' },
            { type: 'reading-link', title: 'University of Hong Kong · What is an argument?', href: 'https://philosophy.hku.hk/think/arg/arg.php' },
          ],
          questions: [
            { id: 'deadline', type: 'mc', prompt: '"Move the workshop to Friday because the trainer arrives Thursday night." Which claim is the conclusion?', options: ['The trainer arrives Thursday night.', 'Move the workshop to Friday.', 'Friday is the only possible day.'], answer: 1, explanation: 'The speaker offers the arrival time as a reason for moving the workshop. No one claimed Friday was the only option.' },
            { id: 'count', type: 'mc', prompt: 'In the refund case, what would most directly test the stated premise?', options: ['Compare two receipt designs.', 'Ask where customers look for help.', 'Check the topics and total count of last week\'s support emails.'], answer: 2, explanation: 'The premise gives a proportion of emails. Classifying and counting that week\'s messages tests it directly.' },
            { id: 'position', type: 'tf', prompt: 'A speaker can give the conclusion before giving a reason for it.', answer: true, explanation: 'Sentence order can change while one claim still provides support for the other.' },
            { id: 'scope', type: 'mc', prompt: 'Which conclusion does the email count alone best support?', options: ['Many messages that week concerned finding the refund process.', 'A receipt link will halve next week\'s email volume.', 'Half of all customers wanted refunds.'], answer: 0, explanation: 'The count describes messages in a particular week. It supplies neither a forecast nor a count of all customers.' },
          ],
        }),
        concept({
          id: 'assumptions', title: 'Hidden assumptions',
          lessonTitle: 'Find the step the speaker left out',
          screenTitle: 'What must hold here?',
          blocks: [
            { type: 'text', body: 'A hidden assumption is a premise that someone relies on without saying it aloud. The support team assumed customers would look at their receipts. To uncover a similar gap in a new argument, try accepting every stated fact and making the conclusion fail.' },
            { type: 'example', title: 'Two minutes to the station', body: '"The train takes 20 minutes and driving takes 35. I\'ll get to the office sooner by train." Before agreeing, sketch the trip from the front door to the office door. Which minutes did the comparison leave out?' },
            { type: 'text', body: 'The traveler has compared a train ride with an entire drive. Draw a line from home to the office and mark each change of transport. Where do you spend time even though the train is standing still? The missing assumption connects the shorter ride to an earlier arrival.' },
            { type: 'callout', body: 'Write the assumption as a single sentence beginning "This only follows if...". That sentence becomes your investigation target. If the assumption holds, the argument survives. If it does not, the conclusion needs new support.' },
            { type: 'steps', items: [
              { title: 'Accept the stated facts', body: 'Take every premise as given, at least temporarily. You are looking for the gap between what is stated and what is concluded.' },
              { title: 'Imagine a counterexample', body: 'Picture a scenario where every stated fact is still true but the conclusion fails. Write it out in a sentence.' },
              { title: 'Name what must hold', body: 'Ask: what would have to be true to rule out your counterexample? That is the hidden assumption.' },
              { title: 'Decide what to do with it', body: 'If the assumption is likely to hold, the argument is stronger. If it is uncertain, seek evidence. If it is clearly false, say so and explain why.' },
            ] },
            { type: 'walkthrough', label: 'Compare two complete trips', frames: [
              { title: 'Keep the stated times', body: 'The ride takes 20 minutes. Driving door to door takes 35. Assume both figures are correct.' },
              { title: 'Add a possible wait', body: 'Walking to the station takes 2 minutes, the wait takes 12, and the walk to the office takes 4. The train trip now takes 38 minutes.' },
              { title: 'Name the assumption', body: 'To arrive sooner by train, all the extra time around the ride must total less than 15 minutes. Now the traveler has something specific to check.' },
            ] },
            { type: 'check', prompt: 'If the extra time totals exactly 15 minutes, does "sooner" still follow?', answer: 'Both journeys would take 35 minutes. A claim about arriving sooner requires a strict time advantage.' },
            { type: 'text', body: 'The train example gave you a single time limit. Try the same method with a printing deadline. Several tasks must finish before the invitations reach the client. Decide which tasks must happen in sequence and which can run at the same time.' },
            { type: 'reading-link', title: 'University of Hong Kong · Hidden assumptions', href: 'https://philosophy.hku.hk/think/arg/hidden.php' },
          ],
          questions: [
            { id: 'bridge', type: 'mc', prompt: 'Which assumption connects the 20-minute train ride to the claim of arriving sooner than a 35-minute drive?', options: ['The train runs throughout the day.', 'The traveler prefers the train.', 'Walking and waiting together take under 15 minutes.'], answer: 2, explanation: 'The ride saves 15 minutes before walking and waiting. Spending all of that margin would produce a tie.' },
            { id: 'counterexample', type: 'mc', prompt: 'Which trip challenges the conclusion while accepting both stated travel times?', options: ['A 20-minute ride plus 18 minutes walking and waiting.', 'A 40-minute ride with no wait.', 'A 35-minute drive and a 22-minute total train trip.'], answer: 0, explanation: 'The first trip preserves the 20-minute ride yet takes 38 minutes door to door. The second changes a premise.' },
            { id: 'missing', type: 'tf', prompt: 'Finding an unstated assumption is enough to show the recommendation is wrong.', answer: false, explanation: 'The assumption can turn out to hold. Identifying it reveals what evidence to seek.' },
            { id: 'transfer', type: 'mc', prompt: '"The new plan has a lower monthly fee, so switching will save money this year." Which detail could reverse that conclusion?', options: ['The day of the month the bill arrives.', 'A setup charge larger than the year\'s fee savings.', 'The color of the new invoice.'], answer: 1, explanation: 'A one-time charge affects the total paid over the year even when the monthly fee is lower.' },
          ],
        }),
        reasoning,
      ],
    },
    {
      id: 'ct-fallacies', title: 'Logical fallacies', prereqs: ['ct-arguments'],
      sections: [fallacies, repair],
    },
    {
      id: 'ct-biases', title: 'Cognitive biases and judgment', prereqs: ['ct-fallacies'],
      sections: [attention, judgmentBias],
    },
    {
      id: 'ct-evidence', title: 'Evaluate the evidence', prereqs: ['ct-biases'],
      sections: [
        evidence,
        concept({
          id: 'sources', title: 'Source independence',
          lessonTitle: 'Trace a claim back to its origin',
          screenTitle: 'Three headlines, one measurement',
          blocks: [
            { type: 'text', body: 'Once you know which measurement a claim needs, ask how many times anyone actually made it. Two independent investigations can catch mistakes in each other’s work. Two accounts based on the same investigation may repeat the very same mistake.' },
            { type: 'example', title: 'A shorter bus journey', body: 'Three newsletters say the new express bus cuts travel time by 40%. Each links to the same transit operator\'s announcement. At the bottom of the announcement, the operator describes one trial run on a Sunday morning.' },
            { type: 'text', body: 'Follow the links backward until you reach the original measurement. Then read laterally. Leave the announcement and look for independent information about the operator and its methods. A city transport office might publish its own journey times or simply reproduce the announcement. Look for a description of who timed the trips and when.' },
            { type: 'callout', body: 'Count distinct investigations, not headlines. Ask: who collected the original measurements? How many separate groups have done so independently? One study reported ten times is still one study.' },
            { type: 'steps', items: [
              { title: 'Follow citations backward', body: 'Find the article or report being cited. If that source cites another, follow that too until you reach whoever actually collected the data.' },
              { title: 'Read the method', body: 'Note the sample size, who was included, when and where the measurement was taken, and who funded the work. Ask whether those conditions match your situation.' },
              { title: 'Open a lateral source', body: 'Search for independent accounts of the publisher or organization. Look for who funds them, any critiques of their methods, and whether other groups have reproduced the finding.' },
              { title: 'Count independent replications', body: 'If you find several groups that collected data separately and reached similar conclusions, the finding is better supported than if only one group measured it.' },
            ] },
            { type: 'compare', left: { title: 'Same evidence', points: ['A newsletter redraws the operator\'s chart.', 'A reporter interviews the author about the same trip.', 'A blog post translates the announcement.'] }, right: { title: 'New evidence', points: ['A commuter group times both routes across several weekdays.', 'Its records identify departure times, routes and how trips were selected.', 'An independent researcher replicates the trial under weekday conditions.'] } },
            { type: 'check', prompt: 'What would you need before applying the 40% figure to your Monday commute?', answer: 'Check the original comparison and look for measurements at a relevant time on the same route. A reliable account of one Sunday trip still leaves Monday traffic uncertain.' },
            { type: 'text', body: 'The bus case had one measurement repeated in several places. A school choosing a reading program faces a harder problem. Some reports may share a source while others may contain genuinely new observations. Keep a list of the measurements as you read.' },
            { type: 'reading-link', title: 'Digital Inquiry Group · Introduction to lateral reading', href: 'https://cor.inquirygroup.org/curriculum/lessons/intro-to-lateral-reading/' },
          ],
          questions: [
            { id: 'origin', type: 'mc', prompt: 'Four reviews reproduce the same battery-life figure from one manufacturer test. How many independent tests are described?', options: ['One', 'Four', 'Five'], answer: 0, explanation: 'All four reviews trace to one set of measurements.' },
            { id: 'lateral', type: 'mc', prompt: 'Which action uses lateral reading to investigate an unfamiliar testing organization?', options: ['Read its own mission statement.', 'Look for independent accounts of who funds it and how it works.', 'Count citations on its landing page.'], answer: 1, explanation: 'Lateral reading takes you outside the site to investigate the source and its reputation.' },
            { id: 'interest', type: 'tf', prompt: 'An operator funding its own test is enough evidence to conclude the reported time is false.', answer: false, explanation: 'Funding gives you a reason to examine the method and seek corroboration. It does not tell you which time was recorded.' },
            { id: 'repeat', type: 'mc', prompt: 'Which report adds independent evidence about weekday travel?', options: ['A translation of the announcement.', 'A weekday newsletter quoting the Sunday result.', 'A commuter group\'s own timed weekday trips.'], answer: 2, explanation: 'The commuter group collected fresh observations under the conditions in question.' },
          ],
        }),
        concept({
          id: 'sampling', title: 'Selection bias',
          lessonTitle: 'Ask who had a chance to answer',
          screenTitle: 'Who is missing from the survey?',
          blocks: [
            { type: 'text', body: 'Even an independent investigation can leave out the people whose experiences matter most. The target population is the whole group a claim describes. The sample is the part of that group you observe. Compare those groups before trusting a percentage.' },
            { type: 'example', title: 'The last screen of signup', body: 'A survey appears after signup succeeds. Of 100 people who answer, 92 say signup was easy. The team concludes that 92% of everyone who tried found signup easy. Where would someone who got stuck have seen the survey?' },
            { type: 'text', body: 'Selection bias can arise when getting into the sample depends on something related to the answer. Anyone who failed to finish had no chance to see the survey. Among finishers, answering was voluntary. If frustrated customers close the page immediately, even the finishers who reply may give a misleading impression of their group.' },
            { type: 'callout', body: 'Before drawing conclusions, ask three questions: Who was excluded? Who was included? Does the inclusion rule depend on the thing you are trying to measure? If yes to the last question, the sample is likely biased.' },
            { type: 'steps', items: [
              { title: 'Name the target population', body: 'Write a sentence describing every person the conclusion is supposed to apply to. In the signup case, that is everyone who attempted signup, whether or not they finished.' },
              { title: 'Identify who actually responded', body: 'Write who had a chance to see the survey and reply. Compare this group to the target population and note the difference.' },
              { title: 'Ask whether exclusion is related to the answer', body: 'People who abandoned signup are excluded. They are also the most likely to have found it difficult. This overlap is the core of selection bias.' },
              { title: 'State a supported, narrower claim', body: 'Replace the original conclusion with one that only describes the people you can speak for. Then design a study that reaches the excluded group if the broader claim matters.' },
            ] },
            { type: 'check', prompt: 'Would 10,000 answers collected on the same last screen resolve the problem?', answer: 'Anyone who left earlier would still be missing. More observations from finishers cannot tell you how difficult the others found signup.' },
            { type: 'text', body: 'Try changing the way you recruit people. A gym can reach members at the door, by email or through a membership list. Predict which method will give regular visitors the most influence. Then check how much that choice matters to the final result.' },
            { type: 'reading-link', title: 'OpenStax · Sampling and variation', href: 'https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling' },
          ],
          questions: [
            { id: 'population', type: 'mc', prompt: 'The team wants to understand everyone\'s experience of trying signup. Who belongs in its target population?', options: ['Everyone who answered.', 'Everyone who started signup.', 'Everyone who finished signup.'], answer: 1, explanation: 'Starting signup makes someone relevant to the question, even if they leave after the first screen.' },
            { id: 'estimate', type: 'mc', prompt: 'Which statement does the survey directly support?', options: ['92% of everyone who started found signup easy.', '92% of all finishers found it easy.', '92 of the 100 respondents found it easy.'], answer: 2, explanation: 'The recorded answers describe respondents. Even among finishers, some people may have declined the survey.' },
            { id: 'size', type: 'tf', prompt: 'Collecting more replies only from successful applicants fixes the exclusion of unsuccessful applicants.', answer: false, explanation: 'The same eligibility rule keeps excluding the same group.' },
            { id: 'recruitment', type: 'mc', prompt: 'Which design gives people who abandon signup a chance to describe it?', options: ['Recruit at the start and follow up regardless of completion.', 'Offer a larger reward on the success screen.', 'Leave the success-screen survey open longer.'], answer: 0, explanation: 'Recruiting before the outcome lets both groups take part. Checking who actually responds is still important.' },
          ],
        }),
      ],
    },
    {
      id: 'ct-inference', title: 'Reason from numbers', prereqs: ['ct-evidence'],
      sections: [
        numbers,
        concept({
          id: 'causation', title: 'Correlation and causation',
          lessonTitle: 'Compare competing explanations',
          screenTitle: 'Did the reminders help?',
          blocks: [
            { type: 'text', body: 'An association is a pattern in how two things vary together. A causal claim goes further. It says changing one thing would make a difference to another. A useful way to hear the distinction is to compare “Who finishes more lessons?” with “Would sending this message help the same learners finish more lessons?”' },
            { type: 'example', title: 'An optional study reminder', body: 'Students who turn on study reminders finish more lessons than students who leave them off. Someone proposes enabling reminders for everyone. What else could produce the same pattern, even if the messages had no effect?' },
            { type: 'text', body: 'Motivation could influence both the decision to turn on reminders and the number of lessons completed. A shared cause like this is called a confounder. It could explain some or all of the gap. Timing also matters. If students turned on reminders after finishing several lessons, their early progress may have encouraged them to choose the setting. This possibility is called reverse causation.' },
            { type: 'callout', body: 'Random assignment makes the starting groups comparable on average. A particular trial can still have an imbalance by chance. Check whether learners in one group were more likely to disappear from the records before the end.' },
            { type: 'compare', left: { title: 'Observational', points: ['Groups are formed by participants\' own choices.', 'Motivated learners may self-select into reminders.', 'Shows association but cannot isolate the cause.', 'Faster and cheaper to run.'] }, right: { title: 'Experimental', points: ['Reminder setting is randomly assigned.', 'Motivation is spread across groups on average.', 'A difference in outcomes can be attributed to the reminder.', 'Requires more planning and participant consent.'] } },
            { type: 'steps', items: [
              { title: 'Form comparable groups', body: 'Among consenting learners, randomly assign reminders on or off. Random assignment helps balance prior motivation across groups on average.' },
              { title: 'Measure the same outcome', body: 'Keep the course and observation window the same. Count lessons completed over two weeks for everyone assigned.' },
              { title: 'Analyze as assigned', body: 'Compare all learners by their assigned setting, not by whether they opened the reminder. Switching to behavior after assignment reintroduces the self-selection problem.' },
              { title: 'Interpret the difference', body: 'Account for chance variation and check for missing outcomes before attributing a difference to reminders. A result in one group only matters if the comparison group is genuinely comparable.' },
            ] },
            { type: 'check', prompt: 'Why would comparing only learners who opened a reminder bring back the original concern?', answer: 'Opening a reminder is another choice. Highly motivated learners may be more likely to open it, so that subset can differ from the comparison group before any effect of the message.' },
            { type: 'text', body: 'The same problem arises when a bakery tries playing music. You can choose when to play it, but customers arrive in groups and some days are busier than others. As you design the comparison, keep track of which thing you can actually assign at random.' },
            { type: 'reading-link', title: 'Penn State · Collecting data and designing experiments', href: 'https://online.stat.psu.edu/stat200/Lesson01' },
          ],
          questions: [
            { id: 'confounder', type: 'mc', prompt: 'What makes prior motivation a possible confounder?', options: ['It can influence both enabling reminders and finishing lessons.', 'It is an outcome measured after the reminder.', 'It varies even if it affects neither behavior.'], answer: 0, explanation: 'An influence on both the choice and the outcome offers another explanation for their association.' },
            { id: 'assignment', type: 'mc', prompt: 'Which comparison best estimates the effect of the assigned reminder setting?', options: ['Students who opened a reminder versus those who ignored it.', 'This month\'s volunteers versus last year\'s graduates.', 'Randomly assigned reminder groups over the same two weeks.'], answer: 2, explanation: 'Random assignment reduces systematic differences at the start, and a common window makes the outcomes comparable.' },
            { id: 'balance', type: 'tf', prompt: 'Random assignment guarantees identical motivation in both groups of a small experiment.', answer: false, explanation: 'Randomization balances characteristics on average across assignments. Groups in a particular trial can still differ by chance.' },
            { id: 'observed', type: 'mc', prompt: 'What can the original opt-in comparison establish on its own?', options: ['Turning reminders on raises completion.', 'Learners who chose reminders completed more lessons in this group.', 'Motivation accounts for the entire difference.'], answer: 1, explanation: 'The observed pattern is compatible with an effect, confounding, or both. It does not determine their separate contributions.' },
          ],
        }),
        concept({
          id: 'base-rates', title: 'Base rates and conditional probability',
          lessonTitle: 'Work out what a flag means',
          screenTitle: 'Count the flagged messages',
          blocks: [
            { type: 'text', body: 'A pattern can be useful for prediction even when we do not know what caused it. Before using a signal to make a prediction, ask how common the event was in the first place. That starting frequency is the base rate.' },
            { type: 'example', title: 'A message goes to spam', body: 'A filter catches 90% of spam. Your colleague says a flagged message must therefore have a 90% chance of being spam. Try counting the messages in a sample inbox before deciding.' },
            { type: 'text', body: '“How many spam messages get flagged?” starts with spam. “How many flagged messages are spam?” starts with flags. Both count flagged spam on top. The second fraction includes false alarms in the total underneath. When ordinary mail greatly outnumbers spam, even an occasional mistake can put many ordinary messages in the flagged pile.' },
            { type: 'callout', body: 'If you can inspect every flag, count the genuine ones and divide by all flags. If you have only the filter’s performance rates, you also need the incoming mix of messages to predict how many of each kind will receive flags.' },
            { type: 'walkthrough', label: 'Sort a sample inbox', frames: [
              { title: 'Start with 1,000 messages', body: 'Suppose 10 are spam and 990 are ordinary. Spam has a base rate of 1% in this inbox.' },
              { title: 'Apply the filter', body: 'The filter flags 9 of the 10 spam messages (90% catch rate). It also flags 11 ordinary messages by mistake. Put all 20 flagged messages in one pile.' },
              { title: 'Look inside that pile', body: '9 of the 20 flags are spam, or 45%. The 90% figure used all 10 spam messages as its denominator. Changing the question changed the denominator.' },
            ] },
            { type: 'check', prompt: 'A second filter still catches 9 spam messages but only flags 1 ordinary message. What share of its flags are spam?', answer: '9 of 10 flags are spam, or 90%. Catching the same share of spam can yield a different mix in the flagged pile.' },
            { type: 'text', body: 'Now apply the same reasoning to a factory. You will need to count two kinds of mistakes. Imagine a leaking bottle leaving the line unnoticed and a sealed bottle being pulled aside for inspection. Who pays a cost in each case, and which cost would a report about alerts alone leave out?' },
            { type: 'reading-link', title: 'Penn State · Conditional probability and two-way tables', href: 'https://online.stat.psu.edu/stat200/Lesson02' },
          ],
          questions: [
            { id: 'prior', type: 'mc', prompt: 'In an inbox with 10 spam messages out of 1,000, what is the base rate of spam?', options: ['10%', '1%', '90%'], answer: 1, explanation: 'Before considering any flags, 10 divided by 1,000 gives 1%.' },
            { id: 'denominator', type: 'mc', prompt: 'To find the share of flagged messages that are spam, which group belongs in the denominator?', options: ['All spam messages', 'All messages in the inbox', 'All flagged messages'], answer: 2, explanation: 'The question restricts attention to messages carrying a flag, including false alarms.' },
            { id: 'counts', type: 'mc', prompt: 'A filter flags 8 spam messages and 12 ordinary messages. What share of its flags are spam?', options: ['40%', '60%', '67%'], answer: 0, explanation: 'There are 20 flags in total. Eight divided by 20 gives 40%.' },
            { id: 'reverse', type: 'tf', prompt: 'Knowing the share of spam caught is enough by itself to calculate the share of flags that are spam.', answer: false, explanation: 'You also need to account for ordinary messages that receive flags. They contribute to the denominator of the second fraction.' },
          ],
        }),
      ],
    },
    {
      id: 'ct-decisions', title: 'Problem solving and decisions', prereqs: ['ct-inference'],
      sections: [problem, choice],
    },
    {
      id: 'ct-application', title: 'Applied critical thinking', prereqs: ['ct-decisions'],
      sections: [project, capstone],
    },
  ],
}
