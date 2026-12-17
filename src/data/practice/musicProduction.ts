import type { CaseStudy } from './expand'

export const musicProductionCases = {
  "mp-layers": {
    "question": "What disappears when the keyboard stops?",
    "mechanism": "Build a four-bar loop at 96 BPM. Give the kick a steady pulse, play one low bass note per bar and add short keyboard chords between beats. Hum a two-note phrase over it. Each part now gives your ear a different clue about the song.",
    "example": "Mute the keyboard for two bars without stopping playback. The kick still marks time and the bass still suggests a tonal center. Notice whether the space between beats feels emptier. Bring back the same chords as long sustained notes. The harmony returns immediately, but the original bouncing motion may still be missing.",
    "prompt": "How would you restore the bounce without adding another instrument?",
    "feedback": "Shorten the chords and return their attacks to the gaps between kicks. If the groove comes back, the keyboard was doing rhythmic work as well as supplying harmony."
  },
  "mp-count": {
    "question": "Where does a pickup belong in the Channel Rack?",
    "mechanism": "Use one bar of 4/4 split into sixteen equal steps. Count each beat as one e and a. The numbers fall on steps 1, 5, 9 and 13. The last syllable of beat four lands on step 16.",
    "example": "Place a kick on step 1 and a quiet clap on 16. Loop the bar several times. You hear the clap leading into the next kick, even though it appears at the far end of the pattern. At 100 BPM a beat lasts 600 milliseconds. Each step is a quarter of that, so the clap leads by 150 milliseconds.",
    "prompt": "Move the clap to step 15. How much warning do you hear now?",
    "feedback": "Two steps or 300 milliseconds. Count four and a over the loop. The clap now lands on the and, leaving one empty step before the next downbeat."
  },
  "mp-session": {
    "question": "Why did editing the chorus change the verse?",
    "mechanism": "A Playlist clip can refer to the same underlying pattern in several places. Moving a clip changes the arrangement. Editing notes in the shared pattern changes every occurrence that uses it.",
    "example": "Place one drum pattern in bars 1–4 and again in bars 5–8. Give the second occurrence its own unique pattern before adding a snare fill at the end. Play from bar three through bar six. The transition should stay plain until you reach the end of the second phrase.",
    "prompt": "The fill appears at both endings. What would you inspect first?",
    "feedback": "Check whether both clips still reference one pattern. Make an independent variation, remove the fill from the base pattern and compare the two endings again."
  },
  "mp-kit": {
    "question": "Which part of a snare makes it sound wide?",
    "mechanism": "Listen separately for the sharp beginning, the pitched body and the fading noise. The front helps locate the beat. The tail fills space after it. Two samples with similar attacks can leave very different amounts of room.",
    "example": "Put a short snare on beats two and four. Layer a clap underneath at low level. Shorten only the clap tail and listen to the guitar immediately afterward. If the guitar becomes easier to follow, the problem was overlap in time. Compare at a similar overall level so the louder version has no automatic advantage.",
    "prompt": "The hit sounds like two taps. Which control would you try before EQ?",
    "feedback": "Check the sample starts and relative timing. A late clap creates a second attack. Align the starts or keep a small deliberate offset if you prefer the spread."
  },
  "mp-grooves": {
    "question": "How can one kick change the direction of a bar?",
    "mechanism": "Keep the clap on beats two and four and closed hats on eighth notes. These are your reference points. Change one kick at a time so you can hear the consequence of placement.",
    "example": "Start with kicks on steps 1 and 9. Duplicate the pattern and move the second kick from 9 to 8. It now arrives one sixteenth before beat three. Tap your foot on the numbered beats while the pattern loops. Notice the tug into the third beat even though the tempo has stayed fixed.",
    "prompt": "How would you make the second version feel grounded at the start of a phrase?",
    "feedback": "Keep step 1 strong and return to a kick on 9 in the first bar of the next phrase. The stable pattern makes the earlier anticipation easier to hear."
  },
  "mp-feel": {
    "question": "Can a rigid grid still feel lively?",
    "mechanism": "Velocity controls the force of a note when the instrument responds to it. Alternating accents gives equal time intervals a pattern of emphasis. Compare that with moving the note starts.",
    "example": "Program eight equally spaced hats. Set alternating velocities near 90 and 50 on a 127-step scale. Listen once, then reverse the accents while leaving every start untouched. The stronger syllables shift from the beats to the spaces between them. Try the same experiment with a sample that changes tone at higher velocities.",
    "prompt": "Why might the two passes sound identical?",
    "feedback": "Check that velocity actually controls volume or timbre in the instrument and that processing is not flattening the contrast. Confirm the effect on one isolated hat first."
  },
  "mp-roots": {
    "question": "What makes the same chord feel different over another bass note?",
    "mechanism": "Play C, E and G together in the middle register. The bass supplies the lowest pitch your ear uses to interpret that group. Changing only the low note can redirect the harmony while the keyboard stays still.",
    "example": "Play low C for two bars, then low E for two bars. Both notes belong to the C major chord. With E underneath, the chord is in first inversion. Listen for how the bass line seems ready to move into F. Try that move and compare it with a direct jump from C to F.",
    "prompt": "What changes if low A replaces E under C, E and G?",
    "feedback": "Together the notes spell A, C, E and G, an A minor seventh chord. The keyboard recording is unchanged, yet the combined harmony has a different root."
  },
  "mp-pocket": {
    "question": "How long should a bass note last?",
    "mechanism": "Kick and bass can collide at their beginnings or overlap through their tails. Separate those two questions by keeping the starts fixed while changing only the bass releases.",
    "example": "Loop kicks on beats one and three. Sustain a bass note from beat one through beat three, then shorten it so it ends one sixteenth before the second kick. Listen at low volume. If the second kick becomes clearer, silence before the hit created contrast without a volume boost.",
    "prompt": "The first kick is still difficult to hear. Why?",
    "feedback": "You changed only the end of the note. Compare a softer bass attack or a slightly later entry to make room at the first onset."
  },
  "mp-riff": {
    "question": "How can you make a bass phrase answer itself?",
    "mechanism": "A listener can recognize a repeated rhythm even when the final pitch changes. Keep the opening identical, then use the final note to signal whether the phrase continues or rests.",
    "example": "Over an A minor chord, play low A on beat one, E on the and of two and G on beat four. Repeat the bar but end on A. The first ending can pull into the next bar while the second settles. Record both bars and swap their order to hear how the ending shapes expectation.",
    "prompt": "How would you create a third variation without introducing another pitch?",
    "feedback": "Leave the final beat silent or shorten its note. That gap makes the returning downbeat more prominent and leaves the pitch collection intact."
  },
  "mp-chords": {
    "question": "Can you connect two chords without jumping?",
    "mechanism": "A chord can be voiced in several orders. Follow each individual note as though a different singer held it. Smaller moves often make a progression easier to hear as connected lines.",
    "example": "Play C4, E4, G4 and then F4, A4, C5. Now replace the second voicing with C4, F4, A4. C stays still, E rises a semitone and G rises two semitones. Both versions contain the notes of F major, but the second keeps the entire keyboard part in a smaller range.",
    "prompt": "Why keep a low F under the second voicing?",
    "feedback": "It reinforces F as the bass foundation while the upper notes move economically. Compare both versions with and without that bass to hear the distinction."
  },
  "mp-hook": {
    "question": "Can you recognize a hook on one note?",
    "mechanism": "Separate rhythm from melody by clapping the phrase before choosing pitches. A memorable rest can distinguish two phrases that use exactly the same notes.",
    "example": "Clap on beat one, the and of two and beat three. Rest through beat four. Repeat the pattern three times, then play it on E, G and A. Record another version with an extra note on beat four. Sing the first phrase back after a short break and notice where you instinctively breathe.",
    "prompt": "If a brass response masks the hook, where could it enter?",
    "feedback": "Try a short reply on beat four and stop before the next beat one. The rest becomes a place for conversation between parts."
  },
  "mp-contour": {
    "question": "Where should the highest note appear?",
    "mechanism": "Draw the melody as a line that rises, stays still or falls. A high point attracts attention partly because of what came before it. Save it for the syllable or instrumental accent you want listeners to remember.",
    "example": "Play A, C, D, E as equal notes. Then try A, E, D, C at the same rhythm and volume. The first climbs toward its final note. The second reaches its peak early and relaxes afterward. Both use the same four pitches, so the order explains the change in direction.",
    "prompt": "How could you emphasize the final E without raising its pitch?",
    "feedback": "Lengthen it or leave a short silence before it. Compare each change independently to hear whether duration or anticipation works better."
  },
  "mp-levitating": {
    "question": "How do you separate what you hear from what you infer?",
    "mechanism": "Listen to a short passage of the reference twice. First tap the pulse and mark where a repeating part enters. Then hum its highest audible notes. Keep observations about timing separate from guesses about which instrument made them.",
    "example": "For a practice transcription, imagine hearing a bright attack between kicks and a softer tone extending underneath the next beat. Write those two observations on separate tracks. Recreate the rhythm with muted guitar and the sustain with keys. Compare the bounce with the recording, then check the linked production interview for evidence about the actual session.",
    "prompt": "If the recreation sounds convincing, what have you established?",
    "feedback": "You found one way to produce a similar effect. Several sound sources can fill that role. Use session evidence before naming the original source."
  },
  "mp-form": {
    "question": "How do you turn an eight-bar idea into a minute?",
    "mechanism": "At 96 BPM a beat lasts 60 divided by 96 seconds. Four beats take 2.5 seconds, so 24 bars last one minute. This gives you a concrete arrangement budget before adding any tracks.",
    "example": "Use four bars of drums and muted keys, eight bars of bass and guitar, eight bars with the main hook and four bars to close. The section boundaries occur at ten, thirty and fifty seconds. Play the timeline without watching the Playlist and mark where your ear notices a change.",
    "prompt": "The hook enters at thirty seconds but feels flat. What could change before it?",
    "feedback": "Thin the preceding two bars by removing the bass or shortening the guitar. Bringing the original parts back with the hook creates a clearer contrast."
  },
  "mp-build": {
    "question": "What makes a fill lead into the next section?",
    "mechanism": "A fill draws attention to a boundary. Decide where it should land first, then place its final sounds so they leave space for that arrival.",
    "example": "In the last bar before the hook, place snare hits on steps 13, 15 and 16. Return to a single kick on the next step 1. Try removing the final snare and muting the hats for that last sixteenth. Compare which version makes the returning kick feel more decisive.",
    "prompt": "Why might a longer reverb weaken the arrival?",
    "feedback": "Its tail can continue across the gap and cover the new attack. Shorten the decay or automate the send before raising the next kick."
  },
  "mp-selection": {
    "question": "Why does a horn patch sound late on the grid?",
    "mechanism": "The piano roll shows when a note begins. The sampled instrument may take time to reach its strongest audible attack. A swelling brass ensemble and a short articulated stab can respond very differently to the same MIDI.",
    "example": "Write three short offbeat accents over a drum loop. Compare a sustained horn patch with a short articulation at matched loudness. If the sustained version never reaches its full tone before release, moving the notes earlier may still leave an indistinct sound. Choose an articulation that fits the duration first.",
    "prompt": "What if the first stab is clear but the following notes smear together?",
    "feedback": "Listen to the release between notes and any overlapping reverb. A faster attack alone cannot remove sound left over from the previous note."
  },
  "mp-balance": {
    "question": "Can you hear the vocal without pushing it louder?",
    "mechanism": "Two parts may compete because they occupy the same register at the same moment. Test an arrangement change before committing to processing.",
    "example": "Loop a lead melody over dense keyboard chords. Lower the keys slightly, then restore their volume and move the highest chord note down an octave where it fits the voicing. Compare the lead at the same monitor level. The second version may reveal the melody while preserving the energy of the accompaniment.",
    "prompt": "What if the lead disappears only at the end of each phrase?",
    "feedback": "Inspect that specific overlap. Automate a short reduction in the competing part or adjust the phrase ending instead of raising the entire lead."
  },
  "mp-space": {
    "question": "When should the first echo arrive?",
    "mechanism": "Convert the tempo to milliseconds before choosing a delay. A quarter note lasts 60,000 divided by BPM. Halving that gives an eighth note, and adding half its length gives a dotted eighth.",
    "example": "At 100 BPM the quarter lasts 600 ms. An eighth lasts 300 ms and a dotted eighth lasts 450 ms. Send only the last guitar stab to a delay and compare those two times. The longer echo falls between different drum hits and creates another rhythmic voice.",
    "prompt": "The first echo sits perfectly but the fourth crowds the next phrase. What would you adjust?",
    "feedback": "Lower feedback so less signal returns for another pass. Keep the delay time fixed to preserve the placement you liked."
  },
  "mp-finish": {
    "question": "How do you make a fair comparison after export?",
    "mechanism": "A louder playback can feel more exciting even when the arrangement is identical. Match perceived volume before deciding whether a final change improved the track.",
    "example": "Export a short section containing the busiest chorus and a quiet ending. Bring the file into a clean session with no extra master processing. Match its apparent level to the earlier version and switch between them. Check whether the kick still has a clear front and whether the last echo finishes naturally.",
    "prompt": "The file sounds right except the last echo cuts off. What should you inspect?",
    "feedback": "Check the selected export range and tail handling. Leave room after the final note and listen through the new ending before changing the mix."
  }
} satisfies Record<string, CaseStudy>
