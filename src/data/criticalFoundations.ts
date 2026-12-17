import type { Block, Lesson, Node, Question, Screen, Section } from './content'

const text = (body: string): Block => ({ type: 'text', body })
const example = (title: string, body: string): Block => ({ type: 'example', title, body })
const check = (prompt: string, answer: string): Block => ({ type: 'check', prompt, answer })
const screen = (id: string, title: string, ...blocks: Block[]): Screen => ({ id, title, blocks })

const introduction: Lesson = {
  id: 'ct-introduction', title: 'What is critical thinking?', depth: 'orientation', minutes: 5,
  screens: [
    screen('ct-first-impression', 'Thirty people outside a locked door',
      text('Imagine you work at a neighborhood library. On Sunday you arrive ten minutes before opening and find thirty people waiting outside. Your colleague Sara takes one look at the line and says, “We should open an hour earlier. Look how many people need a place to study.”'),
      text('Would you agree? Take a moment to decide. Whatever your first answer, finish this sentence in your head. “I think we should do that because…” or “I would hesitate because…” Keep your answer. We will come back to it.'),
      text('Critical thinking is the practice of examining the reasons for a belief or a decision, judging how well they support it and being willing to revise your judgment. You can do it with a colleague’s suggestion, a story in the news or an idea you have been defending for years. The hardest ideas to examine are often your own.'),
      example('A first attempt', '“I saw the line too. I would like to know what people were waiting for before we change the schedule. If most came to study, opening earlier might help. If they came to collect something at ten, the extra hour might make little difference.”'),
      text('Notice the small pause between seeing the line and deciding what it means. In that pause you found a question whose answer could change your decision. By the end of this chapter you will be able to explain a decision like this in writing and say what would make you change it.'),
    ),
    screen('ct-meaning-critical', 'Does being critical mean finding fault?',
      text('In everyday conversation, calling someone critical can mean they are quick to complain. That meaning can make critical thinking sound exhausting. Imagine having to argue with every suggestion you hear. Fortunately, there is a more useful way to understand the word here. Think of the judgment you exercise when choosing which reasons deserve weight.'),
      text('You might examine Sara’s proposal carefully and end up agreeing with her. You might also oppose it for a poor reason, such as disliking early shifts. The quality of your thinking depends on how you arrived at your answer and whether you would give a fair hearing to evidence pointing the other way. Evidence is information that helps you judge a particular question.'),
      check('Two coworkers both vote to open earlier. One says, “Sara is usually right.” The other says, “I watched students leave because they could not wait until ten.” Which reason bears more directly on the proposed change, and why?', 'The second coworker observed a problem an earlier opening could address. Sara’s experience might make her suggestion worth investigating, but her reputation tells us little about what these visitors needed. We still need to find out how often students leave.'),
    ),
    screen('ct-path-map', 'Where you can use this skill',
      text('Suppose a teammate says your app needs a complete rewrite because the checkout page is slow. You can take the delay seriously while asking where the time goes. If most of the wait comes from a payment service, rewriting the page might leave customers waiting just as long. The library and the app look very different. In each case, a real problem has been paired with a proposed remedy. Your job is to find out how well the remedy fits.'),
      text('In this chapter you will practice separating what you observe from what you infer. To infer means to draw a further idea from the information you have. Then you will learn how people arrange reasons into arguments, how to trace evidence to its source and how to interpret numbers that can make a weak case sound convincing.'),
      text('You need no background in logic or statistics to begin. Bring one decision you are currently facing. Write down your first answer and the reason that feels strongest. As you work through the next lesson, look for the point where you move from something you know to something you think it means.'),
    ),
  ],
}

const judgment: Lesson = {
  id: 'ct-fact-to-decision', title: 'How do we get from a fact to a decision?', depth: 'fundamental', minutes: 8,
  screens: [
    screen('ct-three-moves', 'Where did the idea about studying come from?',
      text('Return to the library. Before reading on, recall the one thing you saw outside the door and the reason Sara gave for opening earlier. Did you picture students holding books? The original description never mentioned books, ages or even whether the people in line were students. If you supplied those details, you have just caught your mind making sense of a scene.'),
      text('This is usually helpful. We could hardly get through a day if we had to inspect every familiar situation from scratch. Trouble begins when we forget which details came from the scene and which came from our own expectations. Three terms help keep them separate.'),
      { type: 'steps', items: [
        { title: 'Observation', body: 'An observation reports something someone saw, heard or measured. “I counted thirty people outside at 9:50 on Sunday.” Someone else could check the count against a recording. Like any measurement, the count could contain an error.' },
        { title: 'Interpretation', body: 'An interpretation gives the observation a meaning. “They are waiting for somewhere to study.” This is one possible account of why the people gathered. Watching the door alone cannot tell us their purpose.' },
        { title: 'Recommendation', body: 'A recommendation proposes an action. “Open at nine on Sundays.” Now we need to consider what the library wants to achieve and whether this change would achieve it at a reasonable cost.' },
      ] },
      check('“The library opens too late.” Which words go beyond a report of the opening time?', '“Too late” compares the opening time with someone’s needs. “The library opens at ten” gives the scheduled time. To judge whether ten is too late, we need to know for whom and for what purpose.'),
    ),
    screen('ct-distinguishing-evidence', 'Which question would help you decide?',
      text('A colleague offers to count the queue again. Another offers to ask what brought each visitor to the library. Both could collect accurate information. Which offer would you take if you could accept only one?'),
      text('Start with the part of the story you are least sure about. If everyone accepts that a line formed, the exact difference between twenty-nine people and thirty may have little effect on the decision. What matters more is whether those people could use an earlier hour. To see why, imagine what you would expect under two different explanations.'),
      { type: 'compare',
        left: { title: 'Visitors need study space', points: ['They bring study materials and settle at desks.', 'Some say they could use the room at nine.', 'A trial opening could give them more study time.'] },
        right: { title: 'Visitors came for a scheduled event', points: ['They gather near the event room.', 'Most arrive shortly before the advertised start.', 'Moving the door opening may leave the event time unchanged.'] },
      },
      text('Both stories predict a line before ten. That is why another photograph of the line could be perfectly clear and still leave you undecided. Information is especially useful when one explanation leads you to expect it and another makes it surprising. In real life, several explanations can be true for different people in the same line.'),
      example('A question for the visitor', '“What are you here to do today?” leaves room for answers you did not imagine. Follow up with “When would you have arrived if the building had opened at nine?” The first question concerns today’s purpose. The second asks for a prediction, which a trial can later check.'),
    ),
    screen('ct-changing-view', 'How much should new information change your mind?',
      text('Here is what happened in our fictional library. Read each part in order. Before opening the next part, say whether you would keep your original recommendation and name the information behind your answer.'),
      { type: 'walkthrough', label: 'Follow Sunday morning', frames: [
        { title: '9:50 · The line', body: 'Thirty people are waiting. You know that at least thirty people arrived before opening on this particular Sunday. An earlier opening is worth asking about. You still have little evidence about who would use a full extra hour.' },
        { title: '10:10 · The visitors', body: 'Twenty enter a free workshop scheduled for ten. Eight sit down to study and two return books. A change to study hours would directly address a smaller group than Sara first imagined. Eight people can still have a serious need.' },
        { title: '10:30 · The interviews', body: 'Six of the eight students say they need to leave at eleven for work and would come at nine. Opening earlier could double their available time from one hour to two. A specific group now has a clear reason to use the extra hour.' },
        { title: 'Monday · The decision', body: 'The library can fund two early shifts. A trial would let you compare what students predicted with what they actually do. Record how many arrive before ten, how long they stay and whether the shift displaces another useful service.' },
      ] },
      text('It is reasonable to become less confident that all thirty needed study time and more confident that a few visitors could benefit greatly. The two judgments concern different questions. Being precise about the question lets you change your mind without discarding everything you learned earlier.'),
      check('Sara says, “Only eight? Then opening earlier is pointless.” What part of her new conclusion would you question?', 'The number alone cannot tell us how much those eight would benefit or what serving them would cost. If the library aims to help working students who have very few alternatives, six extra hours of study across six people may be valuable. Compare that benefit with the next best use of the staff time.'),
    ),
    screen('ct-decision-standard', 'How much evidence is enough to act?',
      text('Suppose a permanent schedule change would require cutting Saturday service. Now a mistake could take away access from people who depend on Saturday. You would want to know about Saturday visitors, how typical this Sunday was and whether students actually arrive early during the trial.'),
      text('A two-week trial funded from unused hours is easier to reverse. It can also answer a question that interviews cannot settle. You can gather enough evidence to justify trying an idea before you have enough evidence to keep it for a year. The cost of waiting matters too. If exams finish in two weeks, months of research would miss the very opportunity you hoped to provide.'),
      example('A recommendation to Sara', '“I would try opening at nine for the next two Sundays using the available shifts. Six students told us they lose study time to work commitments. I would count early arrivals and ask which hours they would otherwise have used. If the extra hour only shifts existing visits and helps nobody who was short of time, I would reconsider.”'),
      text('A useful recommendation tells another person what you would do, why the information supports it and what could change your view. In the next lesson you will write one yourself. The setting will change. Try to recognize the same three moves without relying on a queue or a library.'),
    ),
  ],
}

const workshop: Lesson = {
  id: 'ct-revise', title: 'What would change your mind?', depth: 'workshop', minutes: 10,
  screens: [
    screen('ct-breakfast-brief', 'Should the school serve breakfast earlier?',
      text('Before you begin, close your notes and try to remember the three different things Sara did when she saw the line. Describe them in everyday language. Now imagine you have a seat on a school committee. You have to make a recommendation by Friday, and there is no opportunity to ask the library staff for advice.'),
      example('The committee’s briefing', 'In this fictional school, 120 students attend morning classes. Breakfast is served from 7:30 to 7:50. The first class begins at 8:00. On each of the last five school days the kitchen prepared 120 portions and served 75. The principal says, “Forty-five students are going to class hungry every day. Let’s move breakfast to 7:00.”'),
      text('The committee wants fewer students to start class hungry. It can fund a one-week trial of a different serving window, but the kitchen team can work only one twenty-minute shift each morning. A change that helps a few students could make it harder for others to eat.'),
      check('Write the observation, the interpretation and the recommendation in three separate sentences. What does the subtraction 120 minus 75 tell you?', 'The kitchen prepared 120 portions and served 75 each day, leaving 45 unserved. The principal interprets this as 45 hungry students and recommends an earlier breakfast. The subtraction counts portions. It cannot tell you who ate at home, who missed school or how hungry anyone felt.'),
    ),
    screen('ct-breakfast-questions', 'Ask a question whose answer matters',
      text('You have time for one round of interviews. Decide whom you would approach. The easiest people to reach are those already eating in the cafeteria. They can tell you a great deal about the meal they received. Think about whose experience is missing from that room.'),
      check('Write one question that could reveal whether moving breakfast earlier would help a student who missed it. Predict two possible answers that would lead you in different directions.', 'Try “Walk me through your morning from the time you arrived at school until your first class.” A student who arrived at seven and left for music practice at 7:25 could use an earlier breakfast. A student arriving by bus at 7:45 could miss the earlier window entirely. Both missed meals can appear as identical unused portions.'),
      text('A short interview can tell you how a problem happened to a particular student. Estimating how common that experience is requires reaching more people. You decide to talk to everyone in the morning classes, including people who already rely on the current serving time. Their circumstances matter because the new shift would replace the old one.'),
    ),
    screen('ct-breakfast-objection', 'Give the strongest objection a fair hearing',
      text('For this exercise, all 120 students attended on Thursday. Each of the 75 who used the cafeteria took one portion. Among the other 45, thirty say they had breakfast at home, ten arrived after service ended and five had early practice. All fifteen who missed breakfast say they were hungry in class. Twenty of the current 75 breakfast users say they cannot arrive before 7:25.'),
      text('The principal replies, “Those five students have practice every morning. We promised them that joining the team would never mean missing breakfast.” Pause here. State the strongest reason to move the shift before deciding whether you agree. If you were speaking for the five students, what would you want the committee to understand?'),
      check('How many students reported being hungry among the 45 who skipped the cafeteria? Who could lose access if the new shift ends at 7:20?', 'Fifteen reported hunger. Moving earlier could help the five students at practice. It would still miss the ten late arrivals. Twenty current users said they cannot arrive before 7:25. We know they could lose access to the cafeteria, but we do not know how many would go hungry as a result.'),
      text('The principal has identified a genuine obligation to the team. You can accept that obligation and still question the remedy. Give the five students a place in your recommendation. Simply pointing out that there are more students in another group would leave the original promise unanswered.'),
    ),
    screen('ct-breakfast-decision', 'Write your recommendation',
      text('Use the notes panel or a piece of paper. Write four or five sentences for Friday’s meeting. Choose an action the school can take under the stated staffing limit. Support it with a specific observation, address the principal’s objection and identify one finding that would make you reconsider. Write your answer before revealing the example.'),
      check('What would you recommend to the committee?', 'One defensible answer is to keep the current shift this week. Moving it earlier could help five students, but it would still miss ten and could exclude twenty current users. I would ask the coach whether the team can finish practice in time for breakfast and ask about the late bus separately. If transport and practice schedules change so that most students can reach an earlier sitting, I would revisit a trial. I would check hunger in class again, since a fuller cafeteria alone would not tell us whether the problem improved.'),
      text('Read your answer again. Circle the action you proposed. Underline the information that supports it. Put a question mark beside anything you assumed. A proposal to distribute packed meals, for instance, assumes that the kitchen can prepare and distribute them within its staffing and food-handling requirements. Treat that as something to investigate before promising it.'),
      text('For a stronger test, ask someone to defend an alternative and then explain their best reason in your own words. If you are studying alone, write the first sentence the coach might say in reply. Change one sentence in your recommendation if the objection exposes something you missed.'),
    ),
    screen('ct-breakfast-update', 'Friday afternoon brings a surprise',
      text('The committee is about to vote when the coach brings a revised practice schedule. All five students will finish at 7:25 next week. It takes two minutes to walk from the field to the cafeteria. At the same time the bus company confirms that the ten late arrivals will continue reaching school at 7:55. Assume these arrangements last for one week.'),
      text('Cover your original recommendation. Write a fresh one for next week, then put the two side by side. Even if you chose the same action twice, look closely at the reason you gave each time. Which concern just became less pressing? Which group still has a problem?'),
      check('Would a trial from 7:00 to 7:20 still help the five students? Explain your answer to the principal without dismissing the original concern.', 'The team can now reach breakfast at 7:27, before the current 7:30 opening. An earlier shift would finish while they were practicing. The promise to the team still matters. The changed schedule gives the school a way to honor it without moving breakfast earlier.'),
      example('A revised recommendation', '“I would keep the 7:30 opening next week and check that the five students make it to breakfast. The coach’s new schedule gives them time to get there. Ten students still arrive after the kitchen closes. I would ask whether the school can reserve food for them within its existing rules. Before committing to a permanent schedule, I would find out whether the practice change can last.”'),
      text('Return to the personal decision you wrote down at the start. What observation supports it? What meaning did you give that observation? What would change your mind? You have now done something more precise than stating an opinion. You have offered reasons for a conclusion. Before we examine those reasons, think back to your first impression. When can you trust a judgment that comes to you almost instantly?'),
    ),
  ],
}

function question(lesson: Lesson, screenId: string, prompt: string, options: string[], answer: number, explanation: string): Question {
  const target = lesson.screens.find(item => item.id === screenId)
  if (!target) throw new Error('Missing Critical Thinking review screen ' + screenId)
  return {
    id: screenId + '-question', type: 'mc', prompt, options, answer, explanation,
    review: { lessonId: lesson.id, screenId, title: target.title },
  }
}

export const criticalFoundations: Node = {
  id: 'ct-foundations', title: 'Introduction to critical thinking', prereqs: [],
  sections: [{
    id: 'ct-judgment', title: 'How do we decide what to believe or do?',
    lessons: [introduction, judgment, workshop],
    quiz: {
      id: 'ct-judgment-quiz',
      questions: [
        question(introduction, 'ct-meaning-critical', 'A teammate recommends changing a meeting time. Which response best demonstrates critical thinking?', [
          'Agree because the suggestion came from the most experienced teammate.',
          'Ask who misses the meeting now and whether the proposed time works for them.',
          'Oppose the proposal until everyone agrees on a single time.',
        ], 1, 'Checking attendance and availability tests whether the proposal solves the problem. Experience can inform the proposal, but cannot establish people’s schedules. Requiring unanimity adds a rule without explaining why it matters here.'),
        question(judgment, 'ct-three-moves', 'A shop recorded 25 returns on Monday. The manager thinks a confusing size chart caused them and wants to replace it. Which part is an interpretation?', [
          'The shop recorded 25 returns.', 'The shop should replace the size chart.', 'Customers returned items because the size chart confused them.',
        ], 2, 'The proposed cause supplies a meaning for the returns. The count is an observation. Replacing the chart is the recommended action.'),
        question(judgment, 'ct-distinguishing-evidence', 'A bus arrives nearly empty. Some people blame the route, others the early departure. Which evidence best helps distinguish the two?', [
          'Compare passenger counts on the same route at different times on comparable days.',
          'Confirm the original passenger count with another observer.',
          'Measure the bus seating capacity.',
        ], 0, 'Varying the time while keeping the route comparable tests a prediction about timing. A recount checks the original observation. Capacity helps describe how empty the bus was. Neither tells us how demand varies by departure time.'),
        question(workshop, 'ct-breakfast-objection', 'A library plans to replace evening hours with morning hours after surveying morning visitors. Whose experience is most directly missing from that decision?', [
          'Visitors who already come every morning.', 'Readers who can visit only in the evening.', 'Staff who counted morning arrivals.',
        ], 1, 'Evening-only readers could lose their access and were absent from the morning survey. Morning visitors were already represented. Staff can verify attendance but cannot speak for every absent reader.'),
        question(workshop, 'ct-breakfast-decision', 'A school wants fewer students to miss their first class. Which result most directly tests whether a timetable trial helped?', [
          'More students downloaded the timetable.', 'The new timetable received positive comments.', 'Fewer students missed first class during comparable weeks of the trial.',
        ], 2, 'Attendance measures the stated goal directly. Downloads measure reach and comments measure reactions. Comparing weeks is a useful start, though other changes during the trial could still explain the difference.'),
      ],
    },
  }],
}

const argument: Lesson = {
  id: 'ct-argument-intro', title: 'What is an argument?', depth: 'fundamental', minutes: 8,
  screens: [
    screen('ct-argument-definition', 'Two people can disagree without giving an argument',
      text('Imagine the principal and the coach meet after Friday’s discussion. The principal says, “We should move breakfast to seven.” The coach replies, “We should leave it where it is.” They disagree. If they raise their voices, someone walking past might say they are having an argument. In the sense we use in critical thinking, has either person given one yet?'),
      text('An argument is a set of statements in which someone offers one or more reasons for accepting a claim. A claim is something a speaker puts forward as true or worth accepting. It might describe what happened, predict what will happen or recommend what someone should do. The reason a speaker offers is called a premise. The claim that the reasons are intended to support is the conclusion.'),
      example('The coach adds a reason', '“We should keep the current shift because twenty students who use it cannot arrive before 7:25.” Now you know both what the coach wants the committee to accept and why. You can ask whether the count is accurate, whether the students have other options and how to weigh their needs against the needs of the team.'),
      text('Without reasons you can register a difference of opinion. Once reasons are visible, you can locate the difference. Perhaps the principal accepts the count but thinks the school made a special commitment to the team. Another survey might settle a dispute about numbers. It would do very little to settle a dispute about which commitment deserves priority.'),
    ),
    screen('ct-argument-purpose', 'How can you tell which statement supports which?',
      text('Try this simple test. Suppose an attentive listener asks, “Why should I accept that?” The statement being challenged is a candidate for the conclusion. The reply is a candidate for the premise. To see the relationship without the distractions of the school debate, imagine checking whether you can borrow a book.'),
      { type: 'walkthrough', label: 'Build a short argument', frames: [
        { title: 'The rule', body: '“Anyone with a current library card may borrow this book.” This premise tells us what qualifies someone. By itself, it gives no information about a particular reader.' },
        { title: 'The fact', body: '“Hana has a current library card.” This premise places Hana inside the group covered by the rule. Without the rule, her card alone would tell us little about this particular book.' },
        { title: 'The conclusion', body: '“Hana may borrow this book.” The two premises work together. If both are true and the terms keep the same meaning, the conclusion follows. We can still check whether the first premise really applies to a rare reference book.' },
      ] },
      check('Hana says, “I may borrow this book. My card is current, and everyone with a current card may borrow it.” Did the conclusion change?', 'The conclusion now comes first, but it is still the claim about Hana’s permission. Her card status and the borrowing rule are still the reasons. Reading order and reasoning order can differ.'),
    ),
    screen('ct-argument-explanation', 'Why does “because” sometimes introduce an explanation?',
      text('Think about a library that closed early. A visitor wants to know whether it really closed at four. A second visitor knows it did and wants to know why. Those visitors are asking different questions. The first needs a reason to believe the report. The second needs an account of what brought the event about.'),
      { type: 'compare',
        left: { title: 'An argument for believing it', points: ['“I think the library closed at four because the closing log records the doors being locked at 4:00.”', 'The closing time is in doubt. The log is offered as evidence for it.'] },
        right: { title: 'An explanation of the event', points: ['“The library closed at four because a water pipe burst.”', 'Both speakers accept the early closure. The burst pipe explains why it happened.'] },
      },
      text('Sometimes even the same words can do both jobs. Consider “The library is closed because today is a public holiday.” You are at home with a friend who wants to borrow a book. Your friend doubts the library is closed. You point out that today is a public holiday and remind them of the library’s holiday policy. You are giving your friend a reason to believe the doors will be locked.'),
      text('Now imagine you are standing together outside those locked doors, reading a sign that says “Closed today.” Your friend wonders why staff have the day off. You say exactly the same words about the holiday. This time you are explaining a closure you both accept. Before classifying a statement, ask what the listener already accepts and what remains in doubt.'),
      check('A colleague asks why the meeting started late. You reply, “The organizer was stuck in traffic.” What are you doing?', 'You are explaining an accepted delay. If someone instead doubted that the meeting was late, a timestamp showing when it began would be more direct evidence for that claim.'),
    ),
    screen('ct-weak-argument', 'Can a bad argument still be an argument?',
      text('Consider a team discussing a software rewrite. “We should switch frameworks because our checkout takes five seconds.” You can identify a reason and a recommendation, so you have an argument to examine. The interesting question is whether the reason is strong enough to support such an expensive decision.'),
      example('Follow the five seconds', 'Imagine a trace shows the page spends four and a half seconds waiting for a payment provider and half a second doing all its other work. Even eliminating that half second would leave four and a half seconds if the provider wait stayed the same. The team has identified a genuine problem. The proposed remedy still needs a reason connecting the framework to the delay.'),
      text('Keep the two judgments separate. First ask whether someone has offered a reason for a claim. Then ask whether the reason is believable and whether it supports the claim strongly enough. A weak argument is often useful because it shows you exactly where further investigation could change the decision.'),
      check('Return to your breakfast recommendation from memory. Which sentence did you want the committee to accept? Which sentence would you point to if they asked why?', 'The action you asked the committee to take is your conclusion. Your observation about who could attend is a premise if you used it to justify that action. Different recommendations can use the same observation, so explain how the observation supports yours.'),
      text('Next you will practice finding premises and conclusions in ordinary requests where people rarely label either one. Start by listening for what the speaker wants you to accept. Then ask which details they gave you as reasons.'),
    ),
  ],
}

export const argumentIntroduction: Section = {
  id: 'ct-argument-basics', title: 'Arguments, disagreements and explanations', lessons: [argument],
  quiz: {
    id: 'ct-argument-basics-quiz',
    questions: [
      question(argument, 'ct-argument-definition', 'Which speaker has given an argument?', [
        '“I prefer the earlier train.”', '“Take the earlier train because the later one arrives after registration closes.”', '“Which train leaves first?”',
      ], 1, 'The registration deadline gives a reason for choosing the earlier train. A preference alone supplies no reason, and the question asks for information.'),
      question(argument, 'ct-argument-purpose', '“The studio is available. The booking calendar shows no reservations and staff confirmed the room is open.” What is the conclusion?', [
        'The studio is available.', 'The calendar shows no reservations.', 'Staff confirmed the room is open.',
      ], 0, 'Availability is the claim the speaker wants you to accept. The calendar and staff confirmation are two reasons supplied to support it.'),
      question(argument, 'ct-argument-explanation', 'Everyone agrees the concert ended early. A musician says it ended early because the power failed. What is the musician doing?', [
        'Disputing the finish time.', 'Proving that a power failure occurred.', 'Explaining an event the group already accepts.',
      ], 2, 'The group accepts the early finish. The musician offers a cause for it. The finish time is not in dispute, and the musician gives no separate evidence for the failure itself.'),
      question(argument, 'ct-weak-argument', '“We should buy new laptops because the internet was slow yesterday.” How would you assess this?', [
        'It is an argument, but the link between the laptops and the slowdown needs evidence.', 'It cannot be an argument until two people disagree.', 'A slow connection establishes that buying laptops will help.',
      ], 0, 'The speaker offers a reason for a recommendation. That makes it an argument even when the reason is weak. One person can give an argument. Other causes, such as a shared network problem, could leave new laptops just as slow.'),
    ],
  },
}
