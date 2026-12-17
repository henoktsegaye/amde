import { musicProductionOpening, musicProductionProject } from './introductions/musicProduction.ts'
import { introduce } from './introductions/chapter.ts'
import { musicProductionCases } from './practice/musicProduction.ts'
import { withPractice } from './practice/expand.ts'
import type { Block, Lesson, Question, Node, Subject } from './content'
import { workshops } from './musicWorkshops.ts'
import type { Preset } from './beats'

const hear = (preset: Preset): Block => ({ type: 'beat-lab', preset })
const link = (title: string, href: string): Block => ({ type: 'reading-link', title, href })
const example = (title: string, body: string): Block => ({ type: 'example', title, body })
const check = (prompt: string, answer: string): Block => ({ type: 'check', prompt, answer })
const steps = (...items: [string, string][]): Block => ({
  type: 'steps', items: items.map(([title, body]) => ({ title, body })),
})

function lesson(slug: keyof typeof workshops, title: string, minutes: number, heading: string, body: string, ...blocks: Block[]): Lesson {
  return { id: 'mp-' + slug, title, minutes: minutes + workshops[slug].length * 3, screens: [
    { id: 'mp-' + slug + '-practice', title: heading, blocks: [{ type: 'text', body }, ...blocks] },
    ...workshops[slug].map(screen => ({ ...screen, id: 'mp-' + slug + '-' + screen.id })),
  ] }
}

function quizItem(source: Lesson, prompt: string, options: [string, string, string], answer: 0 | 1 | 2, explanation: string): Question {
  return { type: 'mc', id: source.id + '-question', prompt, options, answer, explanation,
    review: { lessonId: source.id, screenId: source.screens[0].id, title: source.title } }
}

function topic(slug: string, title: string, milestone: string, previous: Node | null, lessons: Lesson[], questions: Question[]): Node {
  const id = 'mp-' + slug
  return { id, title, prereqs: previous ? [previous.id] : [],
    sections: [{ id: id + '-studio', title: milestone, lessons, quiz: { id: id + '-quiz', questions } }] }
}

const layers = lesson('layers', 'Hear the parts of a record', 7, 'What disappears when you mute a part?',
  'Press Play at a comfortable volume. Hum the highest tune. Tap along with the low thump. Now try to do both. You are following melody (a sequence of pitches) and rhythm (when sounds happen). Production means choosing the performances, sounds, timing and balance that bring a musical idea to life.',
  hear('Ensemble'),
  steps(
    ['Strip it down', 'Mute Lead, Keys and Bass. The kick supplies the thump, the snare gives a short crack and the hi-hat ticks between them. Together they form a repeating drum pattern.'],
    ['Bring back the low notes', 'Unmute Bass. Listen for the low pitched sound after each thump and the extra note near the end. A bassline can connect the drum rhythm to the notes above it.'],
    ['Hear the background and foreground', 'Restore Keys. Several pitches sounding together form a chord. These chords give the tune a harmonic background. Restore Lead and sing the four attacks. A singer, guitar or horn could carry this part.'],
  ),
  example('Your first production', 'Build a 24-bar instrumental at 96 beats per minute in FL Studio. Keep one project through the course. The player above is an original one-bar sketch. Use it to test ideas, then save your own patterns in FL Studio.'),
  check('Can a bass guitar be the lead?', 'Yes. Lead describes what your attention follows. A memorable low riff can carry a song even before a singer enters.'))

const count = lesson('count', 'Beats, bars and the 16 steps', 6, 'Where does beat three land?',
  'A beat is the steady pulse you tap with your foot. Tempo measures that pulse in beats per minute (BPM). In the 4/4 meter used here, count four quarter-note beats per bar. One trip across this grid is one bar. Each beat takes four equal spaces called sixteenth notes.',
  example('Count out loud', 'Say “one e and a, two e and a, three e and a, four e and a.” The & sign means “and.” The numbers fall on steps 1, 5, 9 and 13. The & counts fall on 3, 7, 11 and 15. Two steps make an eighth note.'),
  hear('Backbeat'),
  example('Try it slowly', 'Set 70 BPM. Tap only the numbers, then clap every snare. Raise the tempo to 120 while keeping the hits in place. At 120 BPM each beat lasts half a second, so the bar lasts two seconds.'),
  check('Place a kick on the & of beat three. Which step? How long is a bar at 96 BPM?', 'Step 11, two spaces after step 9. Four beats × 60 seconds ÷ 96 gives 2.5 seconds per bar.'))

const setup = lesson('session', 'Start a project in FL Studio', 10, 'How does a pattern become a recording?',
  'A digital audio workstation (DAW) lets you record, edit and combine sounds. A sample is recorded audio, like one clap. A synthesizer generates sound. MIDI notes tell an instrument what to play, so you can change the instrument while keeping the performance.',
  steps(
    ['Choose sounds', 'Start an empty project in 4/4 at 96 BPM. In the Browser, audition drum samples under Packs. Drag a short kick, dry snare and closed hat into separate Channel Rack rows. Dry means little or no audible echo or room sound.'],
    ['Write a pattern', 'Name the current pattern Drums A. Light up kick steps 1 and 9, snare 5 and 13, and every odd hat step from 1 through 15. Select Pattern mode and play. The Piano roll lets you edit individual pitches, lengths and strengths later.'],
    ['Arrange and balance', 'In the Playlist, place Drums A at the start of bars 1 and 2. Switch to Song mode to hear both clips. Route each channel to a different free Mixer insert using the channel’s mixer track selector. Lower just the hat fader to verify the routing. Save as First Groove.flp.'],
  ),
  link('Image-Line · Identify the controls in the Channel Rack', 'https://www.image-line.com/fl-studio-learning-content/fl-studio-online-manual/html/channelrack.htm'),
  check('You remove the second clip but still hear a repeating beat. What should you check?', 'Check Pattern versus Song mode and any active loop selection. Pattern mode repeats the selected pattern independently of Playlist clips.'))

const basics = topic('foundations', 'Anatomy of a song', 'Build your first bar', null, [layers, count, setup], [
  quizItem(layers, 'The tune stops, but three notes still ring together under the drums. What remains?', ['A drum fill', 'A chord', 'A tempo change'], 1, 'A chord supplies harmony even when the lead rests.'),
  quizItem(count, 'A clap falls on the & of four. Which step is it?', ['4', '13', '15'], 2, 'Beat four begins on 13. Half a beat later is 15.'),
  quizItem(setup, 'Where do you place a bass pattern so it enters after four bars?', ['Playlist, bar 5', 'Mixer, insert 5', 'Kick row, step 5'], 0, 'Playlist time controls the entry. A mixer insert controls signal routing.'),
])

const kit = lesson('kit', 'Kick, snare, hats and percussion', 8, 'Why do these sounds feel different?',
  'A drum typically makes sound when a stretched skin vibrates. A kit also includes metal cymbals such as hi-hats. Producers often call the entire rhythm section “drums” even when every sound comes from a computer. Listen for the attack (how a sound begins), body (its main tone) and tail (how it fades).',
  hear('Backbeat'),
  steps(
    ['Kick or bass drum', 'Mute Snare and Hat. A kick often begins with a click and drops into a low thud. In FL Studio compare two kicks at similar volume. Choose the one whose tail ends before the next low note gets crowded.'],
    ['Snare or clap', 'Restore Snare. An acoustic snare has wires that buzz against the lower skin. A clap gives a broader burst of noise. Replace your snare with a clap on the same steps. Notice how the beat changes character without moving.'],
    ['Hats and extra percussion', 'Restore Hat. Closed cymbals give a short tick. Open hats ring longer. Replace only step 15 with an open hat in a separate row. Try a shaker or a low tom in that space instead and keep one.'],
  ),
  link('Ableton · Hear individual drum sounds', 'https://learningmusic.ableton.com/make-beats/what-are-these-sounds.html'),
  check('The last hat washes over the next kick. Which property would you shorten?', 'Shorten the tail or use a closed hat. Moving the hit earlier changes the rhythm too.'))

const grooves = lesson('grooves', 'Four common drum patterns', 10, 'How does the same tempo feel faster or slower?',
  'Compare these one-bar starting points at 96 BPM. Keep tapping four beats while you change presets. A backbeat emphasizes beats two and four. Syncopation gives weight to a spot where you expect less, often between beats.',
  hear('Backbeat'),
  steps(
    ['Backbeat · pop and rock', 'Kick 1, 9. Snare 5, 13. Hats on every odd step. Alternate foot and hand, then copy this pulse into Drums A.'],
    ['House · four on the floor', 'Kick 1, 5, 9, 13. Snare 5, 13. Hats 3, 7, 11, 15. The kick marks every beat and hats answer halfway between. Try it at 124 BPM.'],
    ['Half-time · spacious hip-hop feel', 'Kick 1, 7, 12. Snare 9. Hats on odd steps. The main snare lands once per bar. To isolate that change, choose Backbeat, clear both snares and add only step 9.'],
    ['Syncopation · R&B exercise', 'Kick 1, 7, 11. Snare 5, 13. Hats on odd steps. The last two kicks fall on & counts. Clone Drums A as Drums B and use these kicks for the project.'],
  ),
  check('How can you give the house pattern a half-time snare feel while keeping the dance pulse?', 'Keep all four kicks. Replace snares 5 and 13 with one on 9. The steady foot pulse continues while the snare accents spread out.'))

const movement = lesson('feel', 'Swing, accents and fills', 10, 'How do you vary a beat without losing it?',
  'Velocity describes how hard a note is played. It often affects volume and sometimes tone. Swing delays the second subdivision in a pair. A ghost note is a very quiet extra stroke. A fill briefly breaks a repeating pattern to signal a change.',
  hear('Syncopation'),
  example('Hear swing properly', 'Add hat hits on steps 2, 4, 6 and 8. Move Swing from 50% to 64%. Here each pair of sixteenths now takes 64% then 36% of an eighth note. Return to 50% and listen again. The original odd steps stay put.'),
  steps(
    ['Shape your hats', 'In the FL Studio Piano roll, use the velocity bars below the hat notes. Try stronger hits on the numbers and softer & hits. Reverse those accents for a second take. Pick the version that makes your head move.'],
    ['Mark the fourth bar', 'Place Drums B four times. Make the fourth clip unique before editing it. Add a quiet snare on 12, keep 13 strong, then try two toms on 15 and 16. Remove the last hat so the toms read clearly.'],
  ),
  check('Why does every bar now have a fill?', 'Copies can share one pattern. Undo the edit, make a unique copy for the last bar, and put the fill only there. Listen through the following downbeat, the first beat of a bar.'))

const drums = topic('drums', 'Drums & groove', 'Program a four-bar beat with a fill', basics, [kit, grooves, movement], [
  quizItem(kit, 'The kick starts clearly but rumbles into the next hit. What would you audition?', ['A longer hat', 'A brighter clap', 'A kick with a shorter decay'], 2, 'Decay describes how the sound falls away after its attack.'),
  quizItem(grooves, 'Which kick row maintains four on the floor?', ['1, 5, 9, 13', '1, 7, 11', '5, 13'], 0, 'Each beat begins with a kick.'),
  quizItem(movement, 'Why might the studio swing slider leave an odd-steps-only hat unchanged?', ['The tempo is low', 'Only even steps are delayed', 'Hats have no pitch'], 1, 'Add the second sixteenth of a pair to expose the timing change.'),
])

const roots = lesson('roots', 'Find the bass notes', 10, 'What connects drums to harmony?',
  'Pitch is how high or low a sound feels. On a keyboard, C sits just left of each pair of black keys. Travel right on the white keys through C D E F G A B and you reach C again, one octave higher. Each move to the very next key, including black keys, is a semitone. Twelve semitones make an octave.',
  example('A first bassline', 'The root is the note a chord is named after. For C major, A minor, F major and G major, the roots are C, A, F and G. Minor describes the chord quality. You still play a plain A under A minor.'),
  steps(
    ['Find a playable range', 'Add a bass instrument with a clear pitch and short release. Play middle C, then go two octaves down. Try C, the A just below it, F below that A and G above that F. If F is too deep to hear, move all four up one octave.'],
    ['Draw four bars', 'Create a Bass pattern. In its Piano roll put C on bar 1, A on 2, F on 3 and G on 4. Start each on beat one and hold for three beats. Leave beat four empty. Place it beneath the drums in the Playlist.'],
  ),
  check('If you move the entire line up 12 semitones, what stays the same?', 'The note names and rhythm stay the same. Pitch rises an octave. The higher part may cut through better but leave less weight down low.'))

const pocket = lesson('pocket', 'Lock in with the kick', 9, 'When should the bass leave a gap?',
  'The kick gives a short impact. The bass can extend that impact with a pitch or answer in the space after it. In this sketch the bass repeats C so you can focus entirely on timing.',
  hear('Pocket'),
  example('Three passes', 'Start with bass on 1, 7, 11 and 15. Remove 15 and the bass doubles each kick. Now move those three bass hits to 3, 9 and 13 to hear an answer. Reset and listen for step 15 pulling into the next bar.'),
  example('Inner City · Good Life', 'Tap a steady foot pulse under the short, springy synth bass. The kick is mostly regular while the bass rhythm changes around it. Notice the silence after each note. Try humming the same rhythm with every note held until the next one.'),
  link('Ableton · Isolate the bass rhythm in Good Life', 'https://learningmusic.ableton.com/make-basslines/good-life.html'),
  check('Apply this to the four roots. What is a good first edit if the low end blurs?', 'Split each long root into short notes on 1, 7 and 11 of its bar. Start with two steps per note. Check the instrument release too, since sound can continue after the MIDI note ends.'))

const riff = lesson('riff', 'Turn roots into a bass riff', 8, 'How much repetition holds attention?',
  'A riff is a short recurring musical phrase. A passing note connects two stronger notes. It can add movement without changing the chord if it passes quickly. Begin by varying only the end of a phrase.',
  example('Daft Punk · Around the World', 'Follow the low line independently of the vocal. Listen for three related rising gestures and a descent. Draw arrows for the direction of each gesture. This makes the change easy to anticipate even if you cannot name the notes.'),
  link('Ableton · Trace the changing shape of Around the World', 'https://learningmusic.ableton.com/make-basslines/around-the-world.html'),
  example('Write a different turnaround', 'Keep bars 1–3 of your short bass pattern. In bar 4 play G on 1 and 7, G on 11, A on 13 and B on 15. Use short notes and land on the higher C at the next downbeat. A and B connect G to C. Compare this climb against a silent beat four.'),
  check('The drum fill and climb both grab attention. What can you remove?', 'Keep the climb and remove the toms, then compare with the toms and a resting bass. Pick the version where the first C feels most convincing.'))

const bass = topic('bass', 'Basslines', 'Write a low part that moves with the drums', drums, [roots, pocket, riff], [
  quizItem(roots, 'The second chord changes to D minor. Which root follows it?', ['D', 'A', 'F'], 0, 'The chord name identifies its root.'),
  quizItem(pocket, 'A kick on step 5 needs an answer half a beat later. Where does the bass start?', ['6', '7', '9'], 1, 'Two sixteenth steps make half a beat.'),
  quizItem(riff, 'The last beat is busy. Which experiment isolates the effect of the bass climb?', ['Change key and tempo', 'Replace the kit', 'Compare with and without the climb over identical drums'], 2, 'Holding the other parts steady reveals whether the climb helps the transition.'),
])

const chords = lesson('chords', 'Build chords on the white keys', 12, 'Which notes sound together?',
  'A scale is a set of notes arranged in order. C major uses the white keys from C to C. A key gives the music a home note. Play B then C and hear how the second note can feel settled. To build a three-note chord called a triad, pick a scale note, skip one, play one, skip one and play one more.',
  example('Count the gaps', 'Play C, E and G together. From C to E is four semitones, then three to G. That makes a major triad. A to C is three, then four to E. Reversing that spacing gives a minor triad. Count all keys, including black keys, when measuring semitones.'),
  steps(
    ['Make a Keys pattern', 'Choose a soft piano. Stack C E G in bar 1, A C E in bar 2, F A C in bar 3 and G B D in bar 4. Hold each stack for three beats. Play with the bass and check whether each root agrees.'],
    ['Reduce jumps', 'Keep C E G. Then use C E A, C F A and B D G, with B just below the starting C. These are different voicings, or ways to distribute the same chord notes. Hold your hand in one place and notice which fingers barely move.'],
  ),
  check('Why does C E A still work over an A bass?', 'The three notes still spell A minor. Starting the keyboard stack on C keeps two notes from the previous chord while the bass establishes A.'))

const hook = lesson('hook', 'Write a melody you can sing', 12, 'What makes a hook stick?',
  'A motif is a small recognizable idea. A hook is the part you remember. Try clapping a rhythm before choosing notes. Then sing several versions into your phone. If you can sing one back after a pause, put that version into the Piano roll.',
  hear('Ensemble'),
  example('Copy the rhythm first', 'Mute Keys and Bass. The lead plays E, G, A, E on steps 3, 5, 7 and 11. Clap those attacks. Now mute Lead and sing a different ending. The space after 11 gives you time to breathe.'),
  steps(
    ['Write the question', 'Create a Lead pattern one octave above Keys. In bar 1 use E G A E on 3, 5, 7, 11. Make each two steps long. In bar 2 keep the rhythm but play E G A C, rising to the C above A.'],
    ['Write the answer', 'Over F in bar 3 use F A G F in the same slots. Over G in bar 4 try D on 3, G on 5 and B on 11. Let B lead to C when you repeat, or leave space for the bass climb.'],
  ),
  check('Why might a melody of only chord notes feel dull?', 'Correct pitches do not create a memorable rhythm by themselves. Try delaying the first note, holding one longer or inserting a rest. Sing both takes without backing.'))

const contour = lesson('contour', 'Shape a hook and a reply', 9, 'Who has the listener’s attention?',
  'Contour is the outline of a melody. A step goes to a neighboring scale note. A leap skips over notes. Doubling means another instrument follows the same tune. A response is a separate idea that fits in a gap.',
  example('Joy Division · Love Will Tear Us Apart', 'Listen for bass guitar and synth sharing a melodic outline in different ranges. Follow the smaller movements, then the wider jumps near the end. When the voice joins the melody in the chorus, try tracking only one of the instruments.'),
  link('Ableton · Compare the bass, synth and sung melody', 'https://learningmusic.ableton.com/make-melodies/love-will-tear-us-apart.html'),
  example('Try guitar and horns', 'Give a plucked guitar the first three notes of bar 1. Let a short horn answer on steps 11 and 13 with G then E. In a second version have the horn double all three guitar notes an octave lower. If the horn feels stiff, shorten its final note and soften the first.'),
  check('A vocalist needs the front of every bar. Which horn version would you try first?', 'The response leaves the opening free. Check the actual vocal ending before placing the horn, since a sustained syllable may occupy the planned gap.'))

const melody = topic('melody', 'Chords & melody', 'Write a hook with room for a reply', bass, [chords, hook, contour], [
  quizItem(chords, 'Which notes keep the F major chord while moving its lowest keyboard note to A?', ['A C E', 'A C F', 'A B F'], 1, 'A C F rearranges F A C without changing its notes.'),
  quizItem(hook, 'Keep the rhythm of a motif but change its ending. What do you edit?', ['Last pitch only', 'Tempo', 'All start times'], 0, 'Keeping the attacks and durations preserves the rhythmic identity.'),
  quizItem(contour, 'A guitar plays during gaps in the vocal. What role does it take?', ['Doubling', 'Steady pulse', 'Response'], 2, 'A response trades attention with the vocal instead of following the same phrase.'),
])

const record = lesson('levitating', 'Inside Dua Lipa’s Levitating', 15, 'How many jobs can one part do?',
  'Play the original recording, then listen to Dua Lipa and her collaborators rebuild it in Song Exploder. Use the section changes as landmarks. Take three passes and write down the first sound you notice each time. The examples below describe parts you can hear separately in the episode.',
  link('Song Exploder · Hear Levitating built from the original session', 'https://songexploder.net/dua-lipa'),
  steps(
    ['Pass 1 · pulse and notes', 'Tap the drums, then switch to the bass groove. Count where bass notes start between taps. Listen to the shaker against the piano and bass under the chorus vocal. The shaker gives you fine subdivisions while the bass supplies low movement.'],
    ['Pass 2 · harmony and rhythm', 'Listen for the electric guitar in the lead-in to the chorus, called the pre-chorus. Clap the guitar attacks. Compare that clipped sound with the piano backing. Chord instruments can create rhythm as clearly as they supply harmony.'],
    ['Pass 3 · hook and color', 'Follow the sung chorus tune. In the isolated talk-box part, listen for a voice-like sound with an instrumental tone. A talk box lets a performer shape an instrument sound with their mouth. Compare its role with the main sung line.'],
  ),
  example('Borrow the production decision', 'Over your own four bars, replace the held keys with short chord hits on steps 3 and 11. Keep the bass and lead identical. Record a hummed double on only the last phrase. Listen for which change adds motion and which draws attention to the ending.'),
  check('If the piano and guitar both mark every subdivision, how could you keep both colors?', 'Let one hold a chord while the other plays short accents, or alternate them by section. Check whether you can now hear the shaker and follow the vocal.'))

const form = lesson('form', 'Arrange 24 bars', 15, 'How can the chorus feel bigger?',
  'Arrangement is deciding when parts enter, change or leave. A verse develops an idea. A chorus returns to the central hook. A bridge can introduce contrast later in a longer song. For this instrumental use four-bar phrases and let the lead stand in for a singer.',
  steps(
    ['Bars 1–4 · intro', 'Start with Keys and Hat. Create a copy of Drums B containing only hats. Put a short hint of the hook in bar 4. Let the listener wonder how it ends.'],
    ['Bars 5–12 · verse', 'Introduce Drums B and Bass. Use two loops of Keys. In the second loop add a guitar answer or a simpler version of the melody. Use the fill at the end of bar 12.'],
    ['Bars 13–20 · chorus', 'Bring in the full Lead for two passes. Open the last hat in every second bar. Save the horn response for bars 17–20. Check that the lead remains easy to hum.'],
    ['Bars 21–24 · ending', 'Drop the lead and bass. Keep the keys, then replace the final G chord with C major if you want a settled ending. Leave room for the sound to fade.'],
  ),
  check('At 96 BPM, where should the chorus begin and how long is the arrangement?', 'Twelve bars × 2.5 seconds puts the chorus at 0:30. Twenty-four bars last 60 seconds before any effect tails.'))

const build = lesson('build', 'Build tension and release', 10, 'Can silence make a downbeat stronger?',
  'A transition tells the ear something is about to change. A riser grows in pitch or brightness. A drum roll increases the rate of hits. A drop in activity can create the same anticipation. Automation means drawing a change to a control over time.',
  example('Version A · build', 'Make bar 12 unique. Play two snare eighths on beat 3 and four sixteenths on beat 4. Increase velocity toward the end. For a softer build, put a low-pass filter on Keys, which reduces high frequencies, and raise its cutoff with an automation clip across bars 9–12.'),
  example('Version B · subtract', 'Save a second arrangement. Remove the roll. End the drums and bass before beat four of bar 12, including the ends of sustained notes. Let just the voice or keys hang there. Restore the full groove on bar 13.'),
  check('Compare bars 11–14 at equal volume. The chorus still feels small. What would you change earlier?', 'Try removing the full hook or the brightest instrument from the verse. If the chorus already contains the strongest material, making the preceding bars quieter or thinner can reveal the difference.'))

const arrangement = topic('arrangement', 'Song studies & arrangement', 'Turn four bars into a minute of music', melody, [record, form, build], [
  quizItem(record, 'Which part can articulate chords and supply a percussive rhythm at once?', ['A sustained single bass note', 'A shaker', 'Short guitar strums'], 2, 'A strum supplies pitches and a distinct rhythmic attack.'),
  quizItem(form, 'You shorten the intro by four bars at 96 BPM. How much earlier is the chorus?', ['4 seconds', '10 seconds', '16 seconds'], 1, 'Each bar lasts 2.5 seconds.'),
  quizItem(build, 'The roll masks the first word of the hook. What should you test?', ['End the roll earlier', 'Add another roll', 'Raise the whole master'], 0, 'A gap exposes the entrance without changing the level of the entire song.'),
])

const selection = lesson('selection', 'Choose sounds that fit', 9, 'Why does a great solo sound fail in a mix?',
  'Timbre is the color that distinguishes two instruments playing the same pitch. A pluck begins quickly and fades. A pad swells and sustains. Masking happens when one sound makes another harder to hear. Similar ranges, matching rhythms and long tails can all contribute.',
  example('The horn problem', 'Loop the chorus and match the apparent volume of two horn presets. One swells slowly and the other speaks immediately. For a two-step answer, a slow swell may peak after the phrase is over. Try the short articulation, then leave a breath before the second phrase.'),
  steps(
    ['Compare in context', 'Switch between a wide pad and a short piano on the same chord pattern. Keep the one that lets you hear the lead ending without straining.'],
    ['Check the performance', 'Listen for a note cut off mid-phrase, overlapping low notes and mechanically identical accents. Fix one length and one velocity. Compare before and after with the full beat playing.'],
  ),
  check('A guitar vanishes whenever the keys enter. What can you try before reaching for an effect?', 'Move the keys up an octave, shorten them or remove a chord hit under the guitar. Each test changes where or when the sounds overlap.'))

const balance = lesson('balance', 'Balance, EQ and compression', 15, 'Can you hear the hook at low volume?',
  'Mixing sets the relative loudness, tone and position of the parts. Start with your effects bypassed. Loop the busiest chorus, lower the channel faders and bring up the lead, kick and bass, then supporting parts. Pan places a sound left or right. Start with kick, bass and lead centered and try the guitar slightly to one side.',
  steps(
    ['Protect the peaks', 'Watch the master output. 0 dBFS is the digital ceiling for a fixed-point export. Leave a few dB below it while working. If the output peaks too high, lower the signals feeding it. Check for distortion at individual effects too.'],
    ['EQ for overlap', 'An equalizer changes the level of a frequency range. If Keys cloud the bass, try a high-pass filter on Keys. Raise its cutoff from the bottom until the piano thins, then back off. Bypass at similar loudness. Keep it only if the bass is clearer and the piano still feels full.'],
    ['Compress uneven notes', 'A compressor turns down signal above a threshold. At 2:1, an input 6 dB above threshold settles about 3 dB above it with a hard knee. Attack controls how quickly reduction begins and release how quickly it recovers. Try gentle reduction on a jumpy bass. Match output volume before comparing.'],
  ),
  example('Kick still disappears?', 'First shorten the bass or move a note. If overlap is essential, sidechain compression can use the kick to trigger a brief reduction on the bass. Listen for the bass to recover before its next important note. Too much reduction creates an obvious pumping effect.'),
  check('Bypass makes the bass quieter. Can you judge the compressor yet?', 'Match the apparent volumes first. Then check whether the quiet notes are easier to follow and the initial attack still comes through.'))

const space = lesson('space', 'Reverb, delay and depth', 10, 'How do you add space while keeping words clear?',
  'Reverb is a dense wash of reflections that suggests a room. Delay gives distinct repeats. Pre-delay is the gap before the reverb starts. Decay determines how long the room rings. The untouched signal is dry and the effect is wet.',
  example('Build a shared room', 'Choose an unused Mixer insert for a reverb. Set the effect to wet only and route a small amount from Keys and Lead to that insert while retaining their dry routes to the master. This parallel route is a send. Start with a short decay and try 20 ms of pre-delay.'),
  example('Place one echo', 'At 96 BPM a quarter note lasts 60,000 ÷ 96 = 625 ms. An eighth is 312.5 ms. Try an eighth-note delay on the final horn answer. Feedback feeds the repeat back into the effect. Begin near zero and raise it until you hear a second quieter repeat.'),
  check('The next phrase starts clearly in solo but blurs with effects. What is the first test?', 'Mute the returns. Restore one at a time. Shorten reverb decay if the wash continues too long, or lower delay feedback if distinct repeats run into the phrase.'))

const finish = lesson('finish', 'Export and critique your first track', 15, 'Would you keep listening after the first loop?',
  'Mastering is the final preparation of a finished mix for delivery. A limiter can restrain peaks, but pushing it hard can flatten the kick. For this project aim for a clean, convincing mix. Save a new version before final processing.',
  steps(
    ['Reference one decision', 'Choose a released song with a similar groove. At comparable perceived volume, alternate its chorus and yours. Focus on one question per pass. Is the bass distinct from the kick? Can you hear the lead at low volume? Does the chorus lift?'],
    ['Test playback', 'Sum to mono, meaning both stereo channels combined. If a wide layer vanishes, bypass its widening effect and compare. Try headphones and a phone speaker. If the bass disappears on the phone, try a sound with more audible upper harmonics before boosting the deepest frequencies.'],
    ['Render and reopen', 'In FL Studio select File → Export → Wave file. Choose Full song, stereo, 24-bit WAV and Leave remainder for effect tails. Check that no unwanted clips extend the song. Play the exported file outside the DAW from the first attack through the fade.'],
  ),
  example('Final submission to yourself', 'Keep First Groove.flp, the WAV and a short listening note. Mark the chorus timestamp, name one part you removed and explain why. Pass when you can tap the pulse, hum the hook, hear a change at bar 13 and play the ending without a cut or unwanted distortion. Rework the weakest item and compare both exports.'),
  check('Your louder export wins every time. How do you check whether you actually improved it?', 'Turn it down until the two versions sound equally loud. Compare the kick attack, bass definition and space after the hook. If those got worse, back off the limiter or return to the earlier mix.'))

const mix = topic('mix', 'Mixing & finishing', 'Deliver a clean 60-second instrumental', arrangement, [selection, balance, space, finish], [
  quizItem(selection, 'A horn swells too late for a short rhythmic stab. Which change addresses that directly?', ['Faster attack', 'Longer reverb', 'Wider stereo'], 0, 'A quicker onset makes the accent speak on time.'),
  quizItem(balance, 'At 2:1, a sustained note sits 8 dB above threshold before compression. Roughly how far above after settling, with no makeup gain?', ['8 dB', '16 dB', '4 dB'], 2, 'Two input dB above threshold become one output dB above threshold in this example.'),
  quizItem(space, 'Distinct echoes continue into the next line. Which control limits repeat count?', ['Reverb pre-delay', 'Delay feedback', 'Pan'], 1, 'Less feedback sends less of each echo back for another repeat.'),
  quizItem(finish, 'A stereo guitar disappears in mono. What would you test first?', ['More master level', 'Bypass stereo widening', 'Faster tempo'], 1, 'Some widening creates differences that cancel when the two channels are summed.'),
])

const musicProductionBase: Subject = {
  id: 'music-production', title: 'Music Production', accent: '#0F766E', tint: 'rgba(15,118,110,0.12)',
  description: 'Hear how songs fit together. Program drums, write basslines and hooks, then mix a one-minute track in FL Studio.',
  nodes: [basics, drums, bass, melody, arrangement, mix],
}

export const musicProduction = introduce(withPractice(musicProductionBase, musicProductionCases), musicProductionOpening, musicProductionProject)
