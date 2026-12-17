import { webDevelopmentOpening, webDevelopmentProject } from './introductions/webDevelopment.ts'
import { aiEngineeringOpening, aiEngineeringProject } from './introductions/aiEngineering.ts'
import { introduce } from './introductions/chapter.ts'
import { webDevelopmentCases } from './practice/webDevelopment.ts'
import { aiEngineeringCases } from './practice/aiEngineering.ts'
import { withPractice } from './practice/expand.ts'
import { agentSkillSections, pocockPath } from './agentSkills'

// ─── Block types ──────────────────────────────────────────────────────────────

export interface TextBlock { type: 'text'; body: string }
export interface CalloutBlock { type: 'callout'; body: string }
export interface CodeBlock { type: 'code'; lang: string; body: string }
export interface StepsBlock {
  type: 'steps'
  items: { title: string; body: string }[]
}
export interface CompareBlock {
  type: 'compare'
  left: { title: string; points: string[] }
  right: { title: string; points: string[] }
}
export interface ExampleBlock { type: 'example'; title: string; body: string }
export interface CheckBlock { type: 'check'; prompt: string; answer: string }
export type ReadingLinkBlock = { type: 'reading-link'; title: string; href: string }
export interface TokenBudgetBlock { type: 'token-budget' }
export type QueueCapacityBlock = { type: 'queue-capacity' }
export type WalkthroughBlock = { type: 'walkthrough'; label: string; frames: { title: string; body: string }[] }
export type Block = { type: 'beat-lab'; preset: import('./beats').Preset } | { type: 'simulation'; id: import('./labs').LabId; title: string } | { type: 'code-exercise'; id: import('./codeExercises').ExerciseId } | { type: 'pocock-simulator' } | QueueCapacityBlock | TextBlock | CalloutBlock | CodeBlock | StepsBlock | CompareBlock | ExampleBlock | CheckBlock | ReadingLinkBlock | TokenBudgetBlock | WalkthroughBlock

// ─── Content types ────────────────────────────────────────────────────────────

export interface Screen { id: string; title: string; blocks: Block[] }
export interface Lesson { id: string; title: string; minutes: number; screens: Screen[]; depth?: 'orientation' | 'fundamental' | 'standard' | 'advanced' | 'deep-dive' | 'workshop' }

export type QuestionType = 'mc' | 'tf'
export interface MCQuestion { id: string; type: 'mc'; prompt: string; options: string[]; answer: number; explanation: string }
export interface TFQuestion { id: string; type: 'tf'; prompt: string; answer: boolean; explanation: string }
type QuestionReview = { lessonId: string; screenId: string; title: string }
export type Question = (MCQuestion | TFQuestion) & { review?: QuestionReview }

export interface Quiz { id: string; version?: number; questions: Question[] }
export interface Section { id: string; title: string; lessons: Lesson[]; quiz: Quiz }
export interface Node { id: string; title: string; prereqs: string[]; sections: Section[] }
export interface Subject { id: string; title: string; accent: string; tint: string; description: string; nodes: Node[] }

// ─── AI Engineering content ───────────────────────────────────────────────────
// Topology mirrors the roadmap.sh/ai-engineer path.

const aiEngineeringBase: Subject = {
  id: 'ai-engineering',
  title: 'AI Engineering',
  accent: '#6A5AE0',
  tint: 'rgba(106,90,224,0.12)',
  description: 'Build production AI systems — from LLM fundamentals to RAG, agents, fine-tuning, and deployment.',
  nodes: [
    // ══════════════════════════════════════════════════════════════════════════
    // NODE 1: LLM Foundations
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'foundations',
      title: 'LLM Foundations',
      prereqs: [],
      sections: [
        // ── Section 1: What are LLMs ──────────────────────────────────────────
        {
          id: 'llm-basics',
          title: 'What are LLMs',
          lessons: [
            {
              id: 'prediction-machine',
              title: 'The prediction machine',
              minutes: 4,
              screens: [
                {
                  id: 'next-token',
                  title: 'Choose the next token',
                  blocks: [
                    { type: 'text', body: 'Imagine building autocomplete for a status page. After “Checkout is”, the model assigns a probability to each possible next token. A decoder chooses one of them. It can take the highest-probability token or sample from the distribution to allow more variety.' },
                    { type: 'example', title: 'Run the prediction twice', body: 'In a toy distribution, “ back” gets 0.55, “ slow” gets 0.35 and all other tokens share 0.10. Choosing “ back” makes “Checkout is back” the new input. Now “ online” is a plausible next piece. Choosing “ slow” on the first step would send the sentence in a different direction.' },
                    { type: 'check', prompt: 'Does 0.55 tell you the probability that checkout has recovered?', answer: 'It describes a continuation of this text. To verify recovery, look at an observation such as a successful checkout or a service monitor.' },
                    { type: 'reading-link', title: 'Jay Alammar · Follow one prediction through GPT-2', href: 'https://jalammar.github.io/illustrated-gpt2/' },
                  ],
                },
                {
                  id: 'generation-and-retrieval',
                  title: 'Give the generator evidence',
                  blocks: [
                    { type: 'text', body: 'A support assistant gets the question “How long do I have to cancel?” Even if it confidently completes the sentence “You have 30 days”, the training text may describe another company. The input needs evidence that identifies the applicable policy.' },
                    { type: 'example', title: 'Change the input', body: 'Your application fetches “Annual plans can be cancelled within 14 days” from policy P7 and supplies it with the question. An answer can now identify the plan, the deadline and the source. If the user has a monthly plan, P7 leaves the question open.' },
                    { type: 'check', prompt: 'A policy changes overnight. Which part of this system can you update first?', answer: 'Update the retrievable policy and verify the next request actually includes the new version. The generator can use the new text without a training run.' },
                    { type: 'reading-link', title: 'Lewis et al. · Why pair a retriever with a generator?', href: 'https://arxiv.org/abs/2005.11401' },
                  ],
                },
              ],
            },
            {
              id: 'tokens-context',
              title: 'Tokens & context',
              minutes: 5,
              screens: [
                {
                  id: 'tokenization',
                  title: 'Count what the model sees',
                  blocks: [
                    { type: 'text', body: 'Text enters the model as a sequence of integer IDs. A tokenizer decides where the pieces begin and end. Spaces, punctuation, code and writing systems can all change how a string splits. A character count alone cannot tell you whether a request will fit.' },
                    { type: 'example', title: 'Trace a tiny vocabulary', body: 'Imagine a tokenizer with pieces “pay”, “ment” and “s”, assigned IDs 7, 12 and 4. It could encode “payments” as [7, 12, 4]. A vocabulary with a single “payments” entry could encode the same string in one position. These IDs are invented for the example.' },
                    { type: 'check', prompt: 'Your English and Amharic prompts have the same character count. Can they share a measured token count?', answer: 'Encode each with the tokenizer for the model you will call. Equal character counts can produce different token counts, even within one language.' },
                    { type: 'reading-link', title: 'Hugging Face · Inspect how tokenizers split and encode text', href: 'https://huggingface.co/learn/llm-course/en/chapter2/4' },
                  ],
                },
                {
                  id: 'context-window',
                  title: 'Budget space for the answer',
                  blocks: [
                    { type: 'text', body: 'Before sending a request, count the instructions, conversation history, tool definitions and retrieved passages. They compete with the answer for a finite context window. A separate output limit can further restrict how much text the model returns.' },
                    { type: 'example', title: 'Make the budget fit', body: 'Suppose the window is 4,096 tokens and the input already uses 3,000. Reserving 800 for a reply leaves 296 spare. Adding a 500-token policy section would exceed that budget by 204. Replacing an obsolete passage can make room without losing the current instructions.' },
                    { type: 'token-budget' },
                    { type: 'check', prompt: 'If you trim 250 tokens from that enlarged input, how much headroom remains?', answer: '46 tokens. The revised total is 3,000 + 500 − 250 + 800 = 4,050. Compare the result with the 4,096-token window.' },
                    { type: 'reading-link', title: 'Anthropic · Choosing what belongs in a model’s context', href: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents' },
                  ],
                },
              ],
            },
            {
              id: 'transformers-plain',
              title: 'Transformers in plain English',
              minutes: 6,
              screens: [
                {
                  id: 'causal-attention',
                  title: 'Trace a causal attention mask',
                  blocks: [
                    { type: 'text', body: 'A transformer builds a representation for each token. In an attention head, a query from the current position is compared with keys at allowed positions. The resulting weights control how much each position’s value contributes. A causal mask excludes later positions so they cannot give away the next training target.' },
                    {
                      type: 'walkthrough', label: 'Explore which tokens are visible',
                      frames: [
                        { title: 'The', body: 'Treat each word as one token. At position 1, “The” can use only its own value. “cat” and “slept” are still masked.' },
                        { title: 'cat', body: 'At position 2 the available values come from “The” and “cat”. The model can combine them to form a context-sensitive representation of “cat”.' },
                        { title: 'slept', body: 'All three positions are available at position 3. Visibility permits a contribution. The learned weights decide its size.' },
                      ],
                    },
                    { type: 'check', prompt: 'Could the training program process all three positions together and still hide the future?', answer: 'Yes. The mask applies separately to each row of attention scores. Parallel computation can respect a different allowed prefix for every position.' },
                    { type: 'reading-link', title: 'The Illustrated GPT-2 · See masked self-attention in pictures', href: 'https://jalammar.github.io/illustrated-gpt2/' },
                  ],
                },
                {
                  id: 'layers-and-context',
                  title: 'Separate depth from context capacity',
                  blocks: [
                    { type: 'text', body: 'Within a layer, attention mixes information across allowed positions and a feed-forward network transforms each position. Repeating these operations gives later layers access to representations that earlier layers have already refined.' },
                    { type: 'example', title: 'Read two model cards', body: 'Model A has 16 layers and a 4,096-token window. Model B has 32 layers and the same window. A 4,300-token request exceeds both budgets. The extra layers change how much processing each position receives.' },
                    { type: 'check', prompt: 'Which property would you check before sending a long report?', answer: 'Check the supported context length and output limit, then tokenize the request. Layer count alone cannot answer whether the report fits.' },
                    { type: 'reading-link', title: 'Jay Alammar · Inspect the components of a decoder block', href: 'https://jalammar.github.io/illustrated-gpt2/' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'llm-basics-quiz',
            questions: [
              {
                id: 'q1', type: 'mc', prompt: 'What does a text-generation model predict at each step?',
                options: ['A distribution over possible next tokens', 'A fixed sentence selected from training data', 'One probability for the entire prompt', 'A list of similar documents'],
                answer: 0, explanation: 'The generator chooses from a next-token distribution, appends the chosen token, and repeats.',
                review: { lessonId: 'prediction-machine', screenId: 'next-token', title: 'Next-token prediction' },
              },
              {
                id: 'q2', type: 'tf', prompt: 'A plain model generation call automatically searches a company’s knowledge base.',
                answer: false, explanation: 'The application adds a retrieval step and passes the fetched material to the model when it needs to answer from a knowledge base.',
                review: { lessonId: 'prediction-machine', screenId: 'generation-and-retrieval', title: 'Generation and retrieval' },
              },
              {
                id: 'q3', type: 'mc', prompt: 'A 4,096-token window already has 3,200 input tokens. How much room remains in the window for output?',
                options: ['4,096 tokens', '3,200 tokens', '896 tokens', '1,096 tokens'],
                answer: 2, explanation: 'Subtract the 3,200 input tokens from the 4,096-token context capacity. A separate output limit may reduce this further.',
                review: { lessonId: 'tokens-context', screenId: 'context-window', title: 'Context windows' },
              },
              {
                id: 'q4', type: 'mc', prompt: 'Which positions can a token attend to in causal self-attention?',
                options: ['Only positions after it', 'Its position and earlier positions', 'Every position including future positions', 'Only the first token'],
                answer: 1, explanation: 'The causal mask leaves the current and earlier positions accessible and blocks future positions.',
                review: { lessonId: 'transformers-plain', screenId: 'causal-attention', title: 'Causal self-attention' },
              },
              {
                id: 'q5', type: 'tf', prompt: 'Adding transformer layers automatically increases the model’s context window.',
                answer: false, explanation: 'Layer count describes depth. Context capacity is a separate property of the model configuration.',
                review: { lessonId: 'transformers-plain', screenId: 'layers-and-context', title: 'Layers and context capacity' },
              },
            ],
          },
        },

        // ── Section 2: Training & Fine-tuning ─────────────────────────────────
        {
          id: 'training',
          title: 'Training & Fine-tuning',
          lessons: [
            {
              id: 'pre-training',
              title: 'Pre-training',
              minutes: 5,
              screens: [
                {
                  id: 'next-token-prediction-at-scale',
                  title: 'Build labels from ordinary text',
                  blocks: [
                    { type: 'text', body: 'A causal language model can learn from unlabelled documents because the document supplies its own targets. Shift a sequence by one position and each prefix has an observed next token. The loss penalizes assigning little probability to that target.' },
                    { type: 'example', title: 'One sentence supplies several examples', body: 'Treat “orders ship on Friday” as four tokens. After “orders”, the target is “ship”. After “orders ship”, it is “on”. After “orders ship on”, it is “Friday”. The training program can score those positions in parallel with a causal mask.' },
                    { type: 'code', lang: 'python', body: 'tokens = ["orders", "ship", "on", "Friday"]\nfor end in range(1, len(tokens)):\n    print(tokens[:end], "->", tokens[end])' },
                    { type: 'reading-link', title: 'Hugging Face · Build the inputs and labels for causal language modeling', href: 'https://huggingface.co/learn/llm-course/en/chapter7/6' },
                  ],
                },
                {
                  id: 'what-gets-learned',
                  title: 'Look for transfer beyond memorization',
                  blocks: [
                    { type: 'text', body: 'Updating weights over many contexts can teach patterns useful on new sentences. A model might learn that a weekday often follows “ships on”. It can also memorize repeated lines. A low loss on the documents used for training cannot distinguish those outcomes.' },
                    { type: 'example', title: 'Design a held-out check', body: 'Set aside notices from another month before training. Evaluate next-token loss on those unseen notices. If copies of the same notices leaked into both sets, a good score would tell you less about how the model handles new wording.' },
                    { type: 'check', prompt: 'Would predicting “Friday” well establish that your warehouse ships on Fridays?', answer: 'That prediction measures a pattern in the text. The warehouse schedule is a separate fact that you can check against current operations data.' },
                    { type: 'reading-link', title: 'Hugging Face · Compare training and evaluation loss', href: 'https://huggingface.co/learn/llm-course/en/chapter7/6' },
                  ],
                },
                {
                  id: 'the-cost-of-training',
                  title: 'Choose what needs to change',
                  blocks: [
                    { type: 'text', body: 'Training from scratch means learning the starting weights from a corpus. Compute depends on both the model and the amount of training data. For a product decision, first ask whether the gap is a missing fact, a recurring behavior, or a need for a different base model.' },
                    { type: 'example', title: 'Three requests from a support team', body: 'A new refund deadline can be supplied from the current policy. For thousands of approved replies in a distinctive house style, try demonstrations and evaluate whether fine-tuning improves consistency. Building a new base model is a different investment that needs its own data and compute case.' },
                    { type: 'check', prompt: 'How would you decide whether fine-tuning was worth it?', answer: 'Compare against a prompted baseline on held-out tickets. Score the style you wanted to improve and check factual accuracy so a formatting gain cannot hide a regression.' },
                    { type: 'reading-link', title: 'Hoffmann et al. · How model size and training tokens share a compute budget', href: 'https://arxiv.org/abs/2203.15556' },
                  ],
                },
              ],
            },
            {
              id: 'instruction-rlhf',
              title: 'Instruction tuning & RLHF',
              minutes: 8,
              screens: [
                {
                  id: 'base-model-vs-assistant',
                  title: 'From incident notes to an update',
                  blocks: [
                    { type: 'example', title: 'Imagine you run a status page', body: 'An engineer sends you these notes. “09:10 — checkout errors began. 09:25 — we rolled back a release. 09:30 — checkout recovered. Cause still under investigation.” You ask the model to write one sentence for customers using only confirmed facts.' },
                    { type: 'compare',
                      left: { title: 'One possible continuation', points: ['“09:45 — engineering began a follow-up review.”', 'It reads like the next log entry. The notes give us no evidence of a review.'] },
                      right: { title: 'A response to the request', points: ['“Checkout recovered at 09:30 after errors began at 09:10, and we’re still investigating the cause.”', 'Customers learn what happened, when service recovered, and what is still unknown.'] },
                    },
                    { type: 'text', body: 'A pretrained language model has practiced predicting what text comes next. Both a new log entry and a customer update are plausible continuations. Instruction tuning gives the model practice choosing a continuation that fulfills the request, even when the input looks like something it could keep writing.' },
                  ],
                },
                {
                  id: 'sft-rlhf-pipeline',
                  title: 'Learn from a worked answer',
                  blocks: [
                    { type: 'text', body: 'In supervised fine-tuning (SFT), each training example pairs an instruction and its context with a demonstration of a good answer. A writer could supply the customer update above as the demonstration. This gives the model a target even when several different answers would be acceptable.' },
                    { type: 'example', title: 'Zoom in on one prediction', body: 'During training, show the model the notes, the request, and the start of the demonstration, “Checkout recovered at”. The next piece of the target text comes from “09:30”. The less probability the model gives the correct next token, the larger the loss at that position. Training repeats this calculation across the answer and adjusts the weights.' },
                    { type: 'check', prompt: 'What would you vary in the demonstrations to teach when to mention a cause?', answer: 'Include incidents with a verified cause and incidents still under investigation. Write each update to reflect its evidence. If every example ends with “still investigating,” the model could learn to repeat that phrase even when the cause is known.' },
                    { type: 'reading-link', title: 'FLAN paper · How instruction tuning transfers to unseen tasks', href: 'https://arxiv.org/abs/2109.01652' },
                  ],
                },
                {
                  id: 'human-preference-pairs',
                  title: 'Which update would you publish?',
                  blocks: [
                    { type: 'text', body: 'Now give the incident notes and the same one-sentence request to the tuned model and sample two answers. In this stage of reinforcement learning from human feedback (RLHF), a reviewer compares the candidates. Try making the choice yourself.' },
                    { type: 'compare',
                      left: { title: 'Update A', points: ['“A faulty release caused checkout errors at 09:10, and checkout recovered at 09:30.”'] },
                      right: { title: 'Update B', points: ['“Checkout errors began at 09:10 and cleared at 09:30, and we’re investigating the cause.”'] },
                    },
                    { type: 'check', prompt: 'Both give the right times. Which would you publish, and which words decide it?', answer: 'Choose B. The rollback happened before recovery, but the notes leave the cause open. “A faulty release caused” turns the sequence of events into a diagnosis. B answers the customer while preserving that uncertainty.' },
                    { type: 'text', body: 'The training record contains the prompt, the preferred answer, and the other answer. A reviewer can supply that ordering without writing a new demonstration. The ordering tells us which answer they preferred for this prompt. It says nothing about how much better it was.' },
                  ],
                },
                {
                  id: 'reward-and-policy',
                  title: 'How a preference changes future answers',
                  blocks: [
                    { type: 'steps', items: [
                      { title: 'Train a reward model to predict choices', body: 'A separate model reads the prompt and one candidate and returns a score. For our training pair, the objective favors a higher score for B than for A. Across many pairs it can learn patterns that predict reviewer choices, then score fresh answers.' },
                      { title: 'Generate fresh answers and score them', body: 'The assistant being trained is called the policy. It samples new updates. The reward model scores each one, so a person does not have to rank every new batch. The score estimates preference and can be wrong.' },
                      { title: 'Update the assistant', body: 'In the InstructGPT approach, proximal policy optimization (PPO) nudges the policy toward responses that earn better rewards than expected. A penalty for drifting far from a frozen copy of the SFT model helps preserve behavior the assistant already learned.' },
                    ] },
                    { type: 'example', title: 'What changes for the customer?', body: 'On a later incident, the assistant may be more likely to acknowledge uncertainty when the evidence is incomplete. The training has changed its chances of generating different answers. Once deployed, the assistant can write an update without a reviewer choosing every word.' },
                    { type: 'reading-link', title: 'Hugging Face · An illustrated walkthrough of the RLHF loop', href: 'https://huggingface.co/blog/rlhf' },
                    { type: 'reading-link', title: 'InstructGPT paper · See Figure 2 and section 3.1 for the training procedure', href: 'https://arxiv.org/html/2203.02155v1' },
                  ],
                },
                {
                  id: 'test-the-learned-behavior',
                  title: 'Test what the assistant learned',
                  blocks: [
                    { type: 'text', body: 'Suppose the reward model gives high scores to polite updates ending in “we’re investigating.” The assistant could learn to use that ending everywhere. To check whether it learned to follow the evidence, use incidents held out of training and change one important detail.' },
                    { type: 'example', title: 'Try a new incident', body: '“14:00 — search failed. 14:12 — service recovered. Engineers confirmed an expired certificate caused the outage.” A draft says, “Search is back, and we’re investigating the cause.”' },
                    { type: 'check', prompt: 'How would you revise the draft, and what would you check across more incidents?', answer: '“Search recovered at 14:12 after an expired certificate caused an outage at 14:00.” Check whether the assistant names verified causes, leaves unresolved ones open, and follows the requested format in both cases. A single reward score can hide differences between those behaviors.' },
                  ],
                },
                {
                  id: 'lora-fine-tuning-on-a-budget',
                  title: 'Where LoRA fits in',
                  blocks: [
                    { type: 'text', body: 'Suppose you have thousands of incident notes paired with approved updates. SFT specifies what to learn from those pairs. Low-rank adaptation (LoRA) is a choice about which weights to train. You can use both together to teach the writing style of your status page.' },
                    { type: 'example', title: 'Count the weights in one layer', body: 'A 1,024 by 1,024 weight matrix has 1,048,576 entries. LoRA can freeze it and learn an adjustment using two smaller matrices. At rank 8, one is 1,024 by 8 and the other is 8 by 1,024. Their product has the original shape, but together they contain only 16,384 trainable entries.' },
                    { type: 'code', lang: 'python', body: 'width = 1024\nrank = 8\nfull_weights = width * width\nadapter_weights = width * rank + rank * width\nprint(full_weights // adapter_weights)  # 64 times fewer in this layer' },
                    { type: 'reading-link', title: 'LoRA paper · How low-rank updates adapt a frozen model', href: 'https://arxiv.org/abs/2106.09685' },
                    { type: 'reading-link', title: 'Hugging Face PEFT quicktour · Configure and train a LoRA adapter in Python', href: 'https://huggingface.co/docs/peft/quicktour' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'training-quiz',
            version: 3,
            questions: [
              {
                id: 'q1', type: 'mc', prompt: 'In the training sequence “orders ship on Friday”, which target follows the prefix “orders ship”?',
                options: ['orders', 'ship', 'on', 'Friday'],
                answer: 2, explanation: 'Shifting the training labels by one position gives the observed next token after each prefix.',
                review: { lessonId: 'pre-training', screenId: 'next-token-prediction-at-scale', title: 'Build labels from ordinary text' },
              },
              {
                id: 'q2', type: 'mc', prompt: 'A reviewer chooses one of two updates. In InstructGPT, which component directly learns to predict that choice?',
                options: ['The reward model', 'The tokenizer', 'The frozen reference policy', 'The retrieval index'],
                answer: 0, explanation: 'The preference pair trains a scorer. PPO can then use its scores on fresh answers.',
                review: { lessonId: 'instruction-rlhf', screenId: 'reward-and-policy', title: 'How a preference changes future answers' },
              },
              {
                id: 'q3', type: 'tf', prompt: 'A LoRA adapter can learn an update while the original weight matrix stays frozen.',
                answer: true, explanation: 'The two smaller trainable matrices represent an adjustment to the base layer.',
                review: { lessonId: 'instruction-rlhf', screenId: 'lora-fine-tuning-on-a-budget', title: 'Where LoRA fits in' },
              },
              {
                id: 'q4', type: 'mc', prompt: 'The current refund deadline changed yesterday. Which first experiment tests the new fact most directly?',
                options: ['Train a new base model', 'Lower the sampling temperature', 'Collect stylistic preference rankings', 'Supply the updated policy and inspect the answer'],
                answer: 3, explanation: 'Current text gives the generator access to the new deadline and lets you check which revision it used.',
                review: { lessonId: 'pre-training', screenId: 'the-cost-of-training', title: 'Choose what needs to change' },
              },
              {
                id: 'q5', type: 'tf', prompt: 'A high reward score establishes that an incident update contains only confirmed facts.',
                answer: false, explanation: 'The reward model estimates preference. Check the generated claims against the incident evidence.',
                review: { lessonId: 'instruction-rlhf', screenId: 'test-the-learned-behavior', title: 'Test what the assistant learned' },
              },
            ],
          },
        },
      ],
    },

    // ══════════════════════════════════════════════════════════════════════════
    // NODE 2: Prompt Engineering
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'prompting',
      title: 'Prompt Engineering',
      prereqs: ['foundations'],
      sections: [
        {
          id: 'prompt-fundamentals',
          title: 'Prompt fundamentals',
          lessons: [
            {
              id: 'system-prompts',
              title: 'System prompts',
              minutes: 4,
              screens: [
                {
                  id: 'the-two-message-structure',
                  title: 'Separate the rule from the ticket',
                  blocks: [
                    { type: 'text', body: 'An application that routes support tickets needs a stable task definition and a changing customer message. Put the routing rules in the application instruction channel your API provides. Send the ticket as user input so changing a ticket does not require rebuilding those rules.' },
                    { type: 'example', title: 'Route one request', body: 'Application instruction: “Return billing, account or other. Choose the team that can resolve the request.” User message: “I can sign in, but you charged me twice.” Billing is the useful label. The mention of signing in is background.' },
                    { type: 'reading-link', title: 'OpenAI · Message roles and instructions', href: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
                  ],
                },
                {
                  id: 'what-belongs-in-a-system-prompt',
                  title: 'Write a rule you can test',
                  blocks: [
                    { type: 'text', body: 'A role such as “helpful support expert” gives little guidance at a boundary. Define the allowed outputs, how to pick one, and what to do when information is missing. These decisions give you examples to test before shipping.' },
                    { type: 'example', title: 'Find the underspecified case', body: '“I need help” mentions neither a charge nor access. If the router must emit one label, specify “other when the request has too little detail”. Check that the UI sends other to a human queue instead of dropping the ticket.' },
                    { type: 'check', prompt: 'What test would catch a router that labels every payment-related word as billing?', answer: 'Try “My invoice email goes to an account I can no longer access. Please restore access.” Under a rule based on the requested action, the expected label is account.' },
                  ],
                },
                {
                  id: 'prompt-injection-risk',
                  title: 'Keep permissions in application code',
                  blocks: [
                    { type: 'text', body: 'A ticket or fetched document may contain text that looks like an instruction. Keeping it in a data field preserves its role. The surrounding application must still enforce which actions are available and which records the caller may read.' },
                    { type: 'example', title: 'Limit the consequence of a bad label', body: 'Give the router only three output choices and no tools that change invoices. Validate the label and map it to a queue in code. If the model picks the wrong label, review or reroute the ticket.' },
                    { type: 'check', prompt: 'Does a valid billing label authorize a refund?', answer: 'No. Routing and refund approval are separate decisions. The refund service must check the caller and the transaction under its own policy.' },
                    { type: 'reading-link', title: 'OpenAI · Handling untrusted inputs and limiting tool actions', href: 'https://developers.openai.com/api/docs/guides/agent-builder-safety' },
                  ],
                },
              ],
            },
            {
              id: 'few-shot',
              title: 'Few-shot prompting',
              minutes: 4,
              screens: [
                {
                  id: 'in-context-examples',
                  title: 'Teach the labels with examples',
                  blocks: [
                    { type: 'text', body: 'Few-shot prompting places a small set of demonstrations in the same request as a new task. The model can use the pairing between input and output when predicting an answer. Its weights stay fixed during the request.' },
                    { type: 'example', title: 'Teach a routing convention', body: 'Show “Charged twice” → billing and “Reset link expired” → account. Then ask about “My card was billed again”. A billing label follows the demonstrated convention even though the wording is new.' },
                    { type: 'reading-link', title: 'Anthropic · Choosing examples for a prompt', href: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/multishot-prompting' },
                  ],
                },
                {
                  id: 'what-makes-examples-good',
                  title: 'Use examples near the boundary',
                  blocks: [
                    { type: 'text', body: 'Three near-identical billing tickets mostly repeat one lesson. A better set covers cases where a tempting word points to the wrong queue. Keep the same output shape in each demonstration so the learner can infer which differences matter.' },
                    { type: 'example', title: 'Build a contrasting pair', body: '“My receipt is missing the tax amount” → billing. “The receipt was sent to an old address. Help me change my login email” → account. Both mention a receipt. The requested action explains the different labels.' },
                    { type: 'check', prompt: 'Which adds more information next: another duplicate charge or a ticket too vague to route?', answer: 'The vague ticket shows when to use other, a decision the existing examples have never demonstrated.' },
                  ],
                },
                {
                  id: 'when-to-use-few-shot',
                  title: 'Check whether examples earn their space',
                  blocks: [
                    { type: 'text', body: 'A zero-shot baseline describes the task without demonstrations. Compare it with the few-shot prompt on fresh tickets, keeping the model and scoring rule fixed. Examples cost context space on every request, so measure what they improve.' },
                    { type: 'example', title: 'Inspect the errors', body: 'Suppose the baseline gets 14 of 20 held-out tickets right and the example prompt gets 17. Inspect which cases changed. Gains on ambiguous tickets are encouraging. A new error on urgent account recovery may matter more than the aggregate suggests.' },
                    { type: 'check', prompt: 'Can the demonstrations double as your held-out test set?', answer: 'Use different tickets. Repeating an example tests whether the model can copy its label and makes generalization look easier than it is.' },
                    { type: 'reading-link', title: 'OpenAI · Few-shot learning and evaluating prompt changes', href: 'https://developers.openai.com/api/docs/guides/prompt-engineering' },
                  ],
                },
              ],
            },
            {
              id: 'chain-of-thought',
              title: 'Chain of thought',
              minutes: 5,
              screens: [
                {
                  id: 'reasoning-before-answering',
                  title: 'Make the result checkable',
                  blocks: [
                    { type: 'text', body: 'Multi-step tasks can fail even when each individual operation is easy. Ask for the quantities and assumptions a reader needs to verify the result. For exact arithmetic, a calculator or a short program gives you an independent check.' },
                    { type: 'example', title: 'Inspect a billing calculation', body: 'A team has 12 seats at $15 per month, with a 10% discount on the subtotal and a $5 fee added afterward. Subtotal $180, discount $18, final $167. Those three fields make a misplaced fee or discount visible.' },
                    { type: 'code', lang: 'python', body: 'subtotal = 12 * 1500  # cents\ndiscount = subtotal // 10\nprint(subtotal - discount + 500)  # 16700 cents' },
                    { type: 'reading-link', title: 'Wei et al. · The original chain-of-thought experiments', href: 'https://arxiv.org/abs/2201.11903' },
                  ],
                },
                {
                  id: 'zero-shot-vs-few-shot-cot',
                  title: 'Choose what to demonstrate',
                  blocks: [
                    { type: 'text', body: 'The original chain-of-thought experiments included worked examples showing intermediate steps. A zero-shot task has no demonstrations. A reasoning model may already handle the task with a direct instruction. Specify the output you need and test on your own inputs.' },
                    { type: 'example', title: 'Compare two prompts', body: 'Prompt A requests the subtotal, discount and final charge. Prompt B also includes a worked invoice with a different seat count. Evaluate both on unseen invoices, including a zero discount and a different fee. Score the numbers rather than the length of the explanation.' },
                    { type: 'reading-link', title: 'OpenAI · Prompting reasoning models directly', href: 'https://developers.openai.com/api/docs/guides/reasoning-best-practices' },
                  ],
                },
                {
                  id: 'when-cot-helps-and-when-it-doesn-t',
                  title: 'Check the assumption behind the math',
                  blocks: [
                    { type: 'text', body: 'A detailed calculation can still apply the wrong contract. Separate the rule the user supplied from the arithmetic that follows it. If the rule is ambiguous, ask a narrow question or state the assumption alongside the result.' },
                    { type: 'example', title: 'Move the fee', body: 'If the same 10% discount also applies to the $5 fee, the calculation becomes ($180 + $5) × 0.90 = $166.50. Both totals are arithmetically consistent. Only the contract can resolve which one to charge.' },
                    { type: 'check', prompt: 'The customer disputes the $0.50 difference. Which evidence settles it?', answer: 'Find whether the fee participates in the discount. Repeating either calculation with more explanation cannot determine that business rule.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'prompt-fundamentals-quiz',
            version: 2,
            questions: [
              {
                id: 'q1', type: 'mc', prompt: 'Where should a support router put a customer’s changing ticket text?',
                options: ['In the allowed label enum', 'In the user input alongside separate application instructions', 'In a new model checkpoint', 'In the developer instruction as a new routing rule'],
                answer: 1, explanation: 'The ticket supplies the data to classify. The application’s routing policy stays stable across tickets.',
                review: { lessonId: 'system-prompts', screenId: 'the-two-message-structure', title: 'Separate the rule from the ticket' },
              },
              {
                id: 'q2', type: 'tf', prompt: 'Removing a few-shot example from the next request reverses a weight update.',
                answer: false, explanation: 'Few-shot demonstrations influence the current context without updating model weights.',
                review: { lessonId: 'few-shot', screenId: 'in-context-examples', title: 'Teach the labels with examples' },
              },
              {
                id: 'q3', type: 'mc', prompt: 'Your router misclassifies every mention of “invoice” as billing. Which demonstration best tests the boundary?',
                options: ['A second copy of an existing billing example', 'A longer invoice with the same request', 'A ticket mentioning an invoice but requesting account access', 'An instruction to use fewer tokens'],
                answer: 2, explanation: 'The contrasting example separates the keyword from the action that determines the correct label.',
                review: { lessonId: 'few-shot', screenId: 'what-makes-examples-good', title: 'Use examples near the boundary' },
              },
              {
                id: 'q4', type: 'mc', prompt: 'Which is a fair test of adding demonstrations?',
                options: ['Keep the model fixed and compare both prompts on fresh labeled tickets', 'Score only the examples in the prompt', 'Switch model and examples together', 'Count the length of each answer'],
                answer: 0, explanation: 'Fresh cases test transfer while holding the model constant makes the prompt comparison easier to interpret.',
                review: { lessonId: 'few-shot', screenId: 'when-to-use-few-shot', title: 'Check whether examples earn their space' },
              },
              {
                id: 'q5', type: 'tf', prompt: 'A correct subtotal settles whether a separate fee qualifies for a discount.',
                answer: false, explanation: 'That depends on the contract. Valid arithmetic can still implement the wrong fee rule.',
                review: { lessonId: 'chain-of-thought', screenId: 'when-cot-helps-and-when-it-doesn-t', title: 'Check the assumption behind the math' },
              },
            ],
          },
        },
        {
          id: 'advanced-prompting',
          title: 'Advanced techniques',
          lessons: [
            {
              id: 'react-tool-use',
              title: 'ReAct & tool use',
              minutes: 5,
              screens: [
                {
                  id: 'reason-act',
                  title: 'Connect a question to an observation',
                  blocks: [
                    { type: 'text', body: 'A model can propose an action when the answer depends on outside information. In ReAct, an observation from the environment informs the next decision. For a support app, the observation might be a parcel status returned by the carrier.' },
                    { type: 'example', title: 'Track order A17', body: 'The customer asks “Has A17 shipped?” The model requests a lookup. The service returns “label created, no carrier scan”. A grounded reply reports that a label exists and shipment is unconfirmed. A guessed delivery date would add a fact the service never supplied.' },
                    { type: 'reading-link', title: 'ReAct paper · How observations inform the next action', href: 'https://arxiv.org/abs/2210.03629' },
                  ],
                },
                {
                  id: 'function-calling-api',
                  title: 'Follow the call across the boundary',
                  blocks: [
                    { type: 'text', body: 'Register a tool name, its purpose and its argument schema. A model response may request a call. Your application validates the arguments, checks access, runs the lookup and returns the result associated with that call. The next model turn can use the result.' },
                    { type: 'example', title: 'Distinguish request from result', body: 'The proposed arguments {"order_id":"A17"} identify a record. They contain no shipment status. Only after the authorized lookup returns {"status":"label_created"} does the assistant have an observation to report.' },
                    { type: 'check', prompt: 'The model produced a valid lookup request but the carrier timed out. Can the UI show “shipped”?', answer: 'Show that the lookup could not confirm the status. A valid call request proves neither that the call succeeded nor that the parcel shipped.' },
                    { type: 'reading-link', title: 'OpenAI · The function-calling request and response flow', href: 'https://developers.openai.com/api/docs/guides/function-calling' },
                  ],
                },
                {
                  id: 'tool-design-principles',
                  title: 'Give tool results clear meanings',
                  blocks: [
                    { type: 'text', body: 'Design the result so the model can distinguish success, missing data and a temporary failure. Derive the customer identity from the authenticated session. The order identifier supplied by the model selects a record within the permitted scope.' },
                    { type: 'example', title: 'Try three fixtures', body: 'A17 returns label_created. A99 returns unavailable for this customer. A carrier timeout returns temporarily_unavailable. Test that each becomes a different user-facing answer and that the timeout never becomes a claim about the parcel.' },
                    { type: 'reading-link', title: 'Anthropic · Design tool responses an agent can act on', href: 'https://www.anthropic.com/engineering/writing-tools-for-agents' },
                  ],
                },
              ],
            },
            {
              id: 'structured-output',
              title: 'Structured output',
              minutes: 4,
              screens: [
                {
                  id: 'why-structured-output-matters',
                  title: 'Give the interface a contract',
                  blocks: [
                    { type: 'text', body: 'A UI may need to route a ticket and decide whether to show a follow-up question. Free-form prose forces the frontend to guess. A schema can specify a queue enum and a required boolean, so the rendering code has a predictable shape.' },
                    { type: 'example', title: 'Read two responses', body: '{"queue":"billing","needs_followup":false} gives the client both decisions. {"queue":"billing"} also parses as JSON, but leaves the second decision unanswered. A JSON parser checks syntax. A schema validator can reject the missing field.' },
                    { type: 'reading-link', title: 'OpenAI · Compare JSON mode with Structured Outputs', href: 'https://developers.openai.com/api/docs/guides/structured-outputs' },
                  ],
                },
                {
                  id: 'pydantic-instructor',
                  title: 'Validate before using the result',
                  blocks: [
                    { type: 'text', body: 'A typed validator such as Pydantic can check the response at the application boundary. Define required fields, acceptable values and types. If the endpoint supports strict structured output, supply a supported schema there as well. Handle refusals and incomplete responses separately.' },
                    { type: 'example', title: 'Exercise a minimal validator', body: 'This dependency-free version checks the same two field constraints. Try changing false to the string “false”. A truthy string would produce the wrong UI state if it slipped through.' },
                    { type: 'code', lang: 'python', body: 'import json\n\nrecord = json.loads(\'{"queue":"billing","needs_followup":false}\')\nvalid = (\n    set(record) == {"queue", "needs_followup"}\n    and record["queue"] in ("billing", "account", "other")\n    and isinstance(record["needs_followup"], bool)\n)\nprint(valid)  # True' },
                  ],
                },
                {
                  id: 'when-to-use-each-approach',
                  title: 'Test meaning after validating shape',
                  blocks: [
                    { type: 'text', body: 'A response can satisfy every structural constraint and still describe the ticket incorrectly. Test both layers. First reject incomplete or invalid records. Then compare valid records against labels assigned to representative tickets.' },
                    { type: 'example', title: 'Catch a valid mistake', body: '“Please unlock my account” produces {"queue":"billing","needs_followup":false}. Both values are legal. A routing evaluation with an expected account label catches the error. Tightening the boolean type would leave it untouched.' },
                    { type: 'check', prompt: 'What should the app do if the model response is cut off halfway through the record?', answer: 'Treat it as incomplete and follow a defined fallback or retry policy. Do not treat missing fields as confirmed decisions.' },
                    { type: 'reading-link', title: 'Structured Outputs guide · Handling incomplete responses and refusals', href: 'https://developers.openai.com/api/docs/guides/structured-outputs' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'advanced-prompting-quiz',
            version: 2,
            questions: [
              {
                id: 'q1', type: 'mc', prompt: 'In the parcel example, which item is an observation?',
                options: ['The order ID typed by the user', 'The definition of the lookup tool', 'The proposed arguments', 'The carrier’s returned status'],
                answer: 3, explanation: 'An observation is the result available after the action has run.',
                review: { lessonId: 'react-tool-use', screenId: 'reason-act', title: 'Connect a question to an observation' },
              },
              {
                id: 'q2', type: 'tf', prompt: 'Parsing a response as JSON proves the required follow-up field is present.',
                answer: false, explanation: 'An object can be valid JSON and omit a required field. Check its schema.',
                review: { lessonId: 'structured-output', screenId: 'why-structured-output-matters', title: 'Give the interface a contract' },
              },
              {
                id: 'q3', type: 'mc', prompt: 'An order lookup has valid arguments. What still belongs in the handler?',
                options: ['Generate an order ID with the model', 'Verify access using the authenticated session', 'Trust the queue selected by the model', 'Treat a timeout as delivery confirmation'],
                answer: 1, explanation: 'Matching the expected type and format does not establish permission to read that order.',
                review: { lessonId: 'react-tool-use', screenId: 'tool-design-principles', title: 'Give tool results clear meanings' },
              },
              {
                id: 'q4', type: 'mc', prompt: 'A valid enum value routes an unlock request to billing. Which test detects this?',
                options: ['Check that the JSON parser succeeds', 'Check only that queue is a string', 'Compare the route with the expected label for that ticket', 'Require the same enum again'],
                answer: 2, explanation: 'The error is in the meaning of an allowed value, so a labeled task evaluation catches it.',
                review: { lessonId: 'structured-output', screenId: 'when-to-use-each-approach', title: 'Test meaning after validating shape' },
              },
              {
                id: 'q5', type: 'tf', prompt: 'Seeing a tool-call request is enough to show the user the parcel has shipped.',
                answer: false, explanation: 'The app still has to run the lookup and inspect the actual observation.',
                review: { lessonId: 'react-tool-use', screenId: 'function-calling-api', title: 'Follow the call across the boundary' },
              },
            ],
          },
        },
      ],
    },

    // ══════════════════════════════════════════════════════════════════════════
    // NODE 3: Embeddings & Vector Search
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'embeddings-search',
      title: 'Embeddings & Search',
      prereqs: ['foundations'],
      sections: [
        {
          id: 'embeddings',
          title: 'Embeddings',
          lessons: [
            {
              id: 'text-becomes-vectors',
              title: 'Text becomes vectors',
              minutes: 4,
              screens: [
                {
                  id: 'dense-representations',
                  title: 'Represent a passage as numbers',
                  blocks: [
                    { type: 'text', body: 'Suppose your help center calls its login link a “sign-in email”, while users search for “passwordless login”. A retrieval encoder maps a passage into a fixed-length vector of numbers. Its training makes the relative positions of compatible query and passage vectors useful for matching different wording.' },
                    { type: 'example', title: 'Follow one article into the index', body: 'Keep article 42, its text “Request a new sign-in email”, and its vector together. When a query vector lands near that article, use ID 42 to fetch the actual instructions. You cannot read the instructions back from a similarity score.' },
                    { type: 'reading-link', title: 'Sentence Transformers · Semantic search for questions and passages', href: 'https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html' },
                  ],
                },
                {
                  id: 'embedding-models-to-know',
                  title: 'Pick an encoder for the task',
                  blocks: [
                    { type: 'text', body: 'Matching two similar questions is a symmetric task. Finding a paragraph that answers a short question is asymmetric. Some retrieval models provide different encoding instructions for queries and documents. Follow the model’s prescribed pair so both sides land in a compatible space.' },
                    { type: 'example', title: 'Build a tiny evaluation set', body: 'Collect queries like “link timed out”, “I lost my second factor” and their correct article IDs. Compare encoders by how often the right article appears in the first few results. Include the languages and product terms your users actually type.' },
                    { type: 'check', prompt: 'A new encoder also emits 768 numbers. Can you query the old index with it immediately?', answer: 'Matching lengths only make the arithmetic possible. The learned coordinates may be different. Build and test an index with the new model’s document encoder before switching queries.' },
                  ],
                },
                {
                  id: 'embedding-do-s-and-don-ts',
                  title: 'Keep text and vectors in sync',
                  blocks: [
                    { type: 'text', body: 'Store a content version alongside each embedding. If article 42 changes from a password-reset procedure to a sign-in email procedure, an old vector can still attract password-reset queries even while the displayed text has changed.' },
                    { type: 'example', title: 'Plan an encoder migration', body: 'Build a second index from the same document snapshot, record the model and encoding settings, and run your held-out queries against both. Switch the query encoder and index together once the new pair meets your retrieval targets.' },
                    { type: 'reading-link', title: 'Sentence Transformers · Query and document encoding', href: 'https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html' },
                  ],
                },
              ],
            },
            {
              id: 'meaning-as-distance',
              title: 'Meaning as distance',
              minutes: 5,
              screens: [
                {
                  id: 'similar-meaning-nearby-vectors',
                  title: 'Rank candidates by direction',
                  blocks: [
                    { type: 'text', body: 'Imagine a two-dimensional teaching example. A query points in direction (1, 0). Passage A points to (0.8, 0.6) and passage B to (0, 1). All three vectors have length one. The smaller angle between query and A makes A the closer directional match.' },
                    { type: 'example', title: 'Read the scores', body: 'Cosine similarity equals 1 for identical directions and 0 for perpendicular directions. Here A scores 0.8 and B scores 0. These numbers rank the two candidates. A score of 0.8 does not establish an 80% chance that the passage answers the question.' },
                    { type: 'reading-link', title: 'Sentence Transformers · How scoring produces a ranked list', href: 'https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html' },
                  ],
                },
                {
                  id: 'similarity-metrics',
                  title: 'Compute the score yourself',
                  blocks: [
                    { type: 'text', body: 'A dot product sums the products of corresponding coordinates. Cosine divides the dot product by both vector lengths. With unit vectors those lengths are one, so the two scores coincide. Match the scoring method to the encoder and index configuration.' },
                    { type: 'code', lang: 'python', body: 'from math import hypot\n\ndef cosine(a, b):\n    return sum(x * y for x, y in zip(a, b)) / (hypot(*a) * hypot(*b))\n\nprint(cosine((1, 0), (8, 6)))  # 0.8\nprint(cosine((1, 0), (0, 1)))  # 0.0' },
                    { type: 'check', prompt: 'Scale (8, 6) to (80, 60). Which score stays the same?', answer: 'Cosine remains 0.8 because the direction stays fixed. Its dot product with (1, 0) grows from 8 to 80.' },
                    { type: 'reading-link', title: 'pgvector · Distance operators and supported metrics', href: 'https://github.com/pgvector/pgvector' },
                  ],
                },
                {
                  id: 'keyword-vs-semantic-search',
                  title: 'Match wording and identifiers',
                  blocks: [
                    { type: 'text', body: 'A dense retriever can find related meaning when words differ. A lexical retriever rewards matching terms. The difference matters when a single digit changes which procedure applies.' },
                    { type: 'example', title: 'Try a paraphrase and a code', body: '“My sign-in email expired” may match “request a fresh login link” with few shared words. For “E-104”, “E-140” is a dangerous near match if it names a different product error. Keep an exact identifier field or a lexical search path alongside semantic retrieval.' },
                    { type: 'check', prompt: 'How would you detect a search improvement that actually broke code lookups?', answer: 'Report retrieval quality separately for paraphrase queries and identifier queries. A single average can hide a loss in one group.' },
                    { type: 'reading-link', title: 'Anthropic · Combining semantic retrieval with lexical search', href: 'https://www.anthropic.com/engineering/contextual-retrieval' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'embeddings-quiz',
            version: 2,
            questions: [
              {
                id: 'q1', type: 'mc', prompt: 'What should be stored with a passage vector so a result can show the original instructions?',
                options: ['Only its length', 'Its passage ID and retrievable text', 'The last query score', 'Only a list of model names'],
                answer: 1, explanation: 'The vector ranks the passage. Its identity links the result back to readable source text.',
                review: { lessonId: 'text-becomes-vectors', screenId: 'dense-representations', title: 'Represent a passage as numbers' },
              },
              {
                id: 'q2', type: 'tf', prompt: 'Equal output dimensions alone guarantee compatible query and document vectors.',
                answer: false, explanation: 'Different encoders may learn different coordinates even when both emit the same number of values.',
                review: { lessonId: 'text-becomes-vectors', screenId: 'embedding-models-to-know', title: 'Pick an encoder for the task' },
              },
              {
                id: 'q3', type: 'mc', prompt: 'For query (1, 0), a passage vector changes from (8, 6) to (80, 60). Which quantity stays constant?',
                options: ['Its dot product with the query', 'Its vector length', 'Its first coordinate', 'Its cosine similarity with the query'],
                answer: 3, explanation: 'Both coordinates scale together, so direction and cosine similarity stay fixed.',
                review: { lessonId: 'meaning-as-distance', screenId: 'similarity-metrics', title: 'Compute the score yourself' },
              },
              {
                id: 'q4', type: 'mc', prompt: 'Users search both paraphrases and precise error codes. What evaluation exposes a regression on codes?',
                options: ['Report relevance separately for each query type', 'Count the number of vectors', 'Average all vector lengths', 'Score only the paraphrases'],
                answer: 0, explanation: 'A per-group breakdown can show a drop in identifier lookups even when the overall average rises.',
                review: { lessonId: 'meaning-as-distance', screenId: 'keyword-vs-semantic-search', title: 'Match wording and identifiers' },
              },
              {
                id: 'q5', type: 'tf', prompt: 'If an indexed passage changes meaning, leaving its old vector can attract stale matches.',
                answer: true, explanation: 'The ranking would use a representation of the old text while the reader sees the new passage.',
                review: { lessonId: 'text-becomes-vectors', screenId: 'embedding-do-s-and-don-ts', title: 'Keep text and vectors in sync' },
              },
            ],
          },
        },
        {
          id: 'vector-databases',
          title: 'Vector databases',
          lessons: [
            {
              id: 'why-vector-dbs',
              title: 'Why vector databases?',
              minutes: 4,
              screens: [
                {
                  id: 'the-scale-problem',
                  title: 'Start with an exact baseline',
                  blocks: [
                    { type: 'text', body: 'An exact nearest-neighbor scan scores every eligible vector and sorts or selects the closest. For n passages with d coordinates, computing every dot product takes work proportional to n × d. Filtering by workspace first can make an exact scan affordable.' },
                    { type: 'example', title: 'Estimate a query', body: 'With 50,000 eligible passages and 384 coordinates per vector, a full scan visits 19.2 million coordinate pairs. That is a work count, not a latency prediction. Benchmark it on your hardware and query mix before choosing an index.' },
                    { type: 'reading-link', title: 'pgvector · Exact and approximate nearest-neighbor search', href: 'https://github.com/pgvector/pgvector' },
                  ],
                },
                {
                  id: 'hnsw-the-dominant-index',
                  title: 'Trade exploration for recall',
                  blocks: [
                    { type: 'text', body: 'HNSW builds a layered graph of neighboring vectors. A search navigates a sparse upper layer, then explores a larger neighborhood below. Visiting a subset can speed queries while missing some neighbors an exact search would return.' },
                    { type: 'example', title: 'Measure recall at five', body: 'An exact query returns A, B, C, D, E. Your approximate index returns A, C, D, F, G. Three of the exact five survived, so recall@5 is 3/5 = 0.60. Try a larger search budget and compare recall and latency on the same query set.' },
                    { type: 'check', prompt: 'Would recall@5 of 1.0 prove these were good help articles?', answer: 'It proves agreement with exact vector search on that query. Human relevance labels tell you whether the embedding ranking itself found useful articles.' },
                    { type: 'reading-link', title: 'pgvector · HNSW index options and query-time tuning', href: 'https://github.com/pgvector/pgvector' },
                  ],
                },
                {
                  id: 'which-vector-store',
                  title: 'Choose with a workload test',
                  blocks: [
                    { type: 'text', body: 'Compare storage choices using the filters, writes and latency targets your app actually needs. A Postgres extension can keep vectors next to account metadata. A separately operated search service brings a different deployment and synchronization boundary.' },
                    { type: 'example', title: 'Test a filtered query', body: 'Time searches scoped to one small workspace as well as one large one. Record p95 latency, recall against exact results, indexing time after an edit, and whether the returned records satisfy the filter. Row count alone cannot select a winner.' },
                    { type: 'check', prompt: 'A faster index returns only two eligible passages when you requested five. What should you investigate?', answer: 'Check how filters interact with candidate exploration. Compare with exact search on the eligible rows and inspect whether five eligible records exist.' },
                    { type: 'reading-link', title: 'pgvector · Filtering, iterative scans and monitoring', href: 'https://github.com/pgvector/pgvector' },
                  ],
                },
              ],
            },
            {
              id: 'semantic-search-code',
              title: 'Build a semantic search',
              minutes: 5,
              screens: [
                {
                  id: 'ingest-embed-and-store',
                  title: 'Build a searchable collection',
                  blocks: [
                    { type: 'text', body: 'For each passage, store a stable ID, the searchable text, its vector and the version it came from. At query time you need both the number used for ranking and the text that explains the result.' },
                    { type: 'example', title: 'Make a miniature index', body: 'Imagine two help pages, login and delivery. For a transparent example, assign hand-made unit vectors (0.8, 0.6) and (0, 1). A real application would obtain these coordinates from a retrieval encoder and replace the record when a passage changes.' },
                    { type: 'reading-link', title: 'Sentence Transformers · Index and search a corpus', href: 'https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html' },
                  ],
                },
                {
                  id: 'query-find-similar-chunks',
                  title: 'Run an exact search locally',
                  blocks: [
                    { type: 'text', body: 'Encode the query in the compatible space, score eligible passages and return the highest scores with their passage IDs. The toy vectors below let you run the ranking without an API key or a database.' },
                    { type: 'code', lang: 'python', body: 'pages = {"login": (0.8, 0.6), "delivery": (0.0, 1.0)}\nquery = (1.0, 0.0)\n\ndef score(page):\n    return sum(a * b for a, b in zip(query, pages[page]))\n\nfor page in sorted(pages, key=score, reverse=True):\n    print(page, score(page))  # login 0.8, then delivery 0.0' },
                    { type: 'check', prompt: 'Change the query to (0, 1). Which article wins?', answer: 'Delivery scores 1.0 and login scores 0.6. Changing the query changed both scores without modifying the stored passages.' },
                  ],
                },
                {
                  id: 'hybrid-search',
                  title: 'Combine two rankings by position',
                  blocks: [
                    { type: 'text', body: 'Lexical and vector searches use different score scales. Reciprocal rank fusion (RRF) assigns a contribution of 1/(k + rank) for each list containing a document, then adds the contributions. Rank starts at one. The constant k controls how strongly early positions count.' },
                    { type: 'example', title: 'Fuse a tiny pair of lists', body: 'Suppose lexical search ranks [A, B] and vector search ranks [C, B]. Use k = 1 for easy arithmetic. A and C each earn 1/2. B earns 1/3 from each list, totaling 2/3, and moves to first place.' },
                    { type: 'check', prompt: 'If neither retriever finds the correct article, can fusion recover it?', answer: 'Fusion reorders the union of supplied candidates. To recover a missing article, improve first-stage coverage or the indexed content.' },
                    { type: 'reading-link', title: 'Microsoft Learn · Work through reciprocal rank fusion', href: 'https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'vector-dbs-quiz',
            version: 2,
            questions: [
              {
                id: 'q1', type: 'mc', prompt: 'How many coordinate pairs are visited when scoring 50,000 vectors of length 384 in a full scan?',
                options: ['50,384', '384,000', '19,200,000', '50,000'],
                answer: 2, explanation: 'Each of the 50,000 passages contributes 384 coordinates, giving 19.2 million pairs.',
                review: { lessonId: 'why-vector-dbs', screenId: 'the-scale-problem', title: 'Start with an exact baseline' },
              },
              {
                id: 'q2', type: 'mc', prompt: 'An approximate top five contains three of the exact top five. What is recall@5 against the exact baseline?',
                options: ['0.40', '0.60', '0.80', '1.00'],
                answer: 1, explanation: 'Three retrieved exact neighbors divided by five expected neighbors gives 0.60.',
                review: { lessonId: 'why-vector-dbs', screenId: 'hnsw-the-dominant-index', title: 'Trade exploration for recall' },
              },
              {
                id: 'q3', type: 'tf', prompt: 'A row count alone establishes which vector store meets a workload’s latency target.',
                answer: false, explanation: 'Filters, hardware, index configuration and query mix affect the observed latency.',
                review: { lessonId: 'why-vector-dbs', screenId: 'which-vector-store', title: 'Choose with a workload test' },
              },
              {
                id: 'q4', type: 'mc', prompt: 'What does reciprocal rank fusion use to combine lexical and dense search results?',
                options: ['Only raw cosine values', 'Average token lengths', 'Only the lexical scores', 'Positions of each document in the ranked lists'],
                answer: 3, explanation: 'RRF sums rank-dependent contributions, so incompatible raw score scales can be combined.',
                review: { lessonId: 'semantic-search-code', screenId: 'hybrid-search', title: 'Combine two rankings by position' },
              },
              {
                id: 'q5', type: 'tf', prompt: 'With unit vectors, the toy search can change its ranking by changing only the query.',
                answer: true, explanation: 'A different query changes its dot product with each stored passage vector.',
                review: { lessonId: 'semantic-search-code', screenId: 'query-find-similar-chunks', title: 'Run an exact search locally' },
              },
            ],
          },
        },
      ],
    },

    // ══════════════════════════════════════════════════════════════════════════
    // NODE 4: RAG
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'rag',
      title: 'Retrieval-Augmented Generation',
      prereqs: ['embeddings-search'],
      sections: [
        {
          id: 'rag-basics',
          title: 'RAG basics',
          lessons: [
            {
              id: 'why-rag',
              title: 'Why RAG?',
              minutes: 4,
              screens: [
                {
                  id: 'the-knowledge-problem',
                  title: 'Answer from a changing handbook',
                  blocks: [
                    { type: 'text', body: 'A support assistant must tell a customer when annual-plan cancellation is available. Even a fluent model may have seen a different company’s rule or an older edition. Retrieval-augmented generation (RAG) supplies selected source material when the question arrives.' },
                    { type: 'example', title: 'Test a policy change', body: 'Last month your handbook said 30 days. Today section P7 says “Annual plans may be cancelled within 14 days of purchase.” Ask the same question before and after updating the searchable copy. Inspect which version actually entered the prompt.' },
                    { type: 'reading-link', title: 'Lewis et al. · Retrieval-augmented generation for knowledge-intensive tasks', href: 'https://arxiv.org/abs/2005.11401' },
                  ],
                },
                {
                  id: 'the-rag-intuition',
                  title: 'Check evidence and answer separately',
                  blocks: [
                    { type: 'text', body: 'A RAG system can fail in two places. Retrieval can miss the relevant passage. Generation can mishandle a passage that was retrieved. Save the retrieved IDs alongside the answer so you can tell those failures apart.' },
                    { type: 'example', title: 'Diagnose two wrong answers', body: 'Run 1 retrieves only P3, a monthly-plan policy, and replies “30 days”. First investigate retrieval. Run 2 retrieves the current annual P7 and still replies “30 days”. Now inspect conflicting context, the prompt and the generator.' },
                    { type: 'check', prompt: 'Does a citation to P7 establish that an answer is supported?', answer: 'Compare the claim with the passage. “All plans have 14 days” goes beyond P7 even if the citation is genuine.' },
                    { type: 'reading-link', title: 'Anthropic · Measuring failures to retrieve the evidence', href: 'https://www.anthropic.com/engineering/contextual-retrieval' },
                  ],
                },
                {
                  id: 'when-not-to-use-rag',
                  title: 'Choose the right source of truth',
                  blocks: [
                    { type: 'text', body: 'Use document retrieval when the answer depends on finding relevant text. When the customer asks whether their particular refund has cleared, a transaction record can answer more directly. A single request can need both sources.' },
                    { type: 'example', title: 'Split a two-part question', body: '“Am I eligible, and has my refund been sent?” Retrieve the applicable policy for eligibility and look up the authorized transaction for payment status. If the lookup is unavailable, explain what the policy says and leave payment status unresolved.' },
                    { type: 'check', prompt: 'What should the app do when it has only a policy for annual plans and the user never named their plan?', answer: 'Ask which plan they have or give a clearly conditional answer. The retrieved passage cannot determine the customer’s plan.' },
                  ],
                },
              ],
            },
            {
              id: 'rag-architecture',
              title: 'RAG architecture',
              minutes: 5,
              screens: [
                {
                  id: 'ingest-pipeline',
                  title: 'Turn source pages into evidence',
                  blocks: [
                    { type: 'text', body: 'Ingestion prepares material before a user asks a question. Preserve enough metadata to trace every chunk back to its document, revision and access scope. Otherwise the model might quote a sentence nobody can verify or retrieve an obsolete rule.' },
                    { type: 'example', title: 'Index a single clause', body: 'Split handbook revision 8 at its headings. Store the annual-plan clause with chunk ID P7-r8, heading “Cancellation”, source ID P7 and its workspace. Embed the chunk and publish the text and vector together. Retire superseded chunks when the revision goes live.' },
                    { type: 'reading-link', title: 'Microsoft Learn · Preparing chunks for retrieval', href: 'https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents' },
                  ],
                },
                {
                  id: 'query-pipeline',
                  title: 'Trace a question through retrieval',
                  blocks: [
                    { type: 'text', body: 'The question takes a different path from the source document. Follow the records below and notice where you could observe a failure before it reaches the customer.' },
                    {
                      type: 'walkthrough', label: 'Follow the annual-plan question',
                      frames: [
                        { title: 'Question', body: '“Can I cancel an annual plan after ten days?” The app obtains the workspace from the session and encodes the question for retrieval.' },
                        { title: 'Candidates', body: 'Search within the allowed workspace. The current annual-plan chunk P7-r8 and a monthly-plan chunk P3-r4 are candidates. Select evidence for the annual plan.' },
                        { title: 'Model input', body: 'The generator receives the user question and the text of P7-r8, including the 14-day window. Document IDs alone would provide no policy wording.' },
                        { title: 'Answer and evidence', body: '“Yes, ten days is within the 14-day annual-plan window [P7-r8].” The UI can resolve the ID to the source. Check that the passage supports the condition and the conclusion.' },
                      ],
                    },
                    { type: 'reading-link', title: 'RAG paper · How retrieval conditions generation', href: 'https://arxiv.org/abs/2005.11401' },
                  ],
                },
                {
                  id: 'the-augmented-prompt',
                  title: 'Make missing evidence visible',
                  blocks: [
                    { type: 'text', body: 'Give the generator a question, labeled passages and a clear response contract. Ask for a passage identifier for each policy claim. Define how to handle insufficient material so you can test it on questions the handbook cannot answer.' },
                    { type: 'example', title: 'Remove a crucial passage', body: 'Send only “P3: Monthly subscriptions renew automatically” and ask about the annual cancellation window. A useful response identifies the missing annual terms. An answer of “14 days” would be unsupported in this run, even if that happens to be the real policy.' },
                    { type: 'check', prompt: 'Which change requires re-embedding documents: changing answer formatting or switching to an incompatible retrieval encoder?', answer: 'Switching encoders requires compatible document vectors. You can change the generator’s output format and evaluate it with the existing index.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'rag-basics-quiz',
            version: 2,
            questions: [
              {
                id: 'q1', type: 'mc', prompt: 'The answer gives last month’s deadline and the retrieved text contains only last month’s policy. Where would you investigate first?',
                options: ['Response formatting', 'The visible citation style', 'Index freshness and retrieval', 'The maximum output length'],
                answer: 2, explanation: 'The generator never received the current policy. Check ingestion and the selected passages first.',
                review: { lessonId: 'why-rag', screenId: 'the-rag-intuition', title: 'Check evidence and answer separately' },
              },
              {
                id: 'q2', type: 'mc', prompt: 'Which change requires new compatible document vectors?',
                options: ['Changing the response to bullets', 'Changing font size', 'Adding a citation to the UI', 'Switching to an incompatible retrieval encoder'],
                answer: 3, explanation: 'The query and document representations need compatible coordinates.',
                review: { lessonId: 'rag-architecture', screenId: 'the-augmented-prompt', title: 'Make missing evidence visible' },
              },
              {
                id: 'q3', type: 'tf', prompt: 'A document describing refund processing establishes whether a specific payment has cleared.',
                answer: false, explanation: 'The status of that transaction requires a current authorized record.',
                review: { lessonId: 'why-rag', screenId: 'when-not-to-use-rag', title: 'Choose the right source of truth' },
              },
              {
                id: 'q4', type: 'mc', prompt: 'What should the generator receive to ground the annual-plan answer?',
                options: ['Only the document ID', 'The applicable passage text and its identifier', 'Only a similarity score', 'The number of documents in the index'],
                answer: 1, explanation: 'The text contains the policy. Its ID allows the reader to trace the generated claim.',
                review: { lessonId: 'rag-architecture', screenId: 'query-pipeline', title: 'Trace a question through retrieval' },
              },
              {
                id: 'q5', type: 'tf', prompt: 'A response can cite the correct policy and still overstate who qualifies.',
                answer: true, explanation: 'An annual-plan clause cannot support a claim about every plan.',
                review: { lessonId: 'why-rag', screenId: 'the-rag-intuition', title: 'Check evidence and answer separately' },
              },
            ],
          },
        },
        {
          id: 'advanced-rag',
          title: 'Advanced RAG',
          lessons: [
            {
              id: 'chunking-strategies',
              title: 'Chunking strategies',
              minutes: 4,
              screens: [
                {
                  id: 'why-chunking-matters',
                  title: 'Keep the exception with the rule',
                  blocks: [
                    { type: 'text', body: 'A retrieval unit needs enough local context to answer a question and enough focus to match the query. Splitting at a fixed length can separate a rule from its exception. Embedding an entire manual can bury the same rule among unrelated topics.' },
                    { type: 'example', title: 'Cut at the wrong boundary', body: 'The handbook says “Returns are accepted within 30 days. Customized items are excluded.” If a split puts the second sentence alone, searching “Can I return an engraved item?” might retrieve only the general rule. Keep the heading and exception accessible together.' },
                    { type: 'reading-link', title: 'Microsoft Learn · Trade-offs in document chunking', href: 'https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents' },
                  ],
                },
                {
                  id: 'chunking-approaches',
                  title: 'Compare boundaries with real questions',
                  blocks: [
                    { type: 'text', body: 'Fixed-size windows are simple to reproduce. Overlap repeats text near a boundary. Heading-aware splitting can preserve sections, while semantic splitting looks for topic changes. Each choice changes the set of passages your retriever can return.' },
                    { type: 'example', title: 'Measure a boundary failure', body: 'Index the same handbook twice, once in fixed windows and once by heading. For ten exception questions, record whether the top results include both the rule and exception. Also count duplicate text entering the prompt. Additional overlap may improve coverage while wasting context.' },
                    { type: 'check', prompt: 'Why could a heading-aware splitter still fail?', answer: 'A long section may contain several policies, or a rule may refer to a different section. Inspect retrieved text and follow cross-references where needed.' },
                  ],
                },
                {
                  id: 'parent-child-chunking',
                  title: 'Search narrowly and read in context',
                  blocks: [
                    { type: 'text', body: 'A parent-child design indexes small passages for matching and retains a link to the enclosing section. Once a child matches, fetch its parent for the generator. This lets the search unit and the reading unit serve different needs.' },
                    { type: 'example', title: 'Follow the parent ID', body: 'Child C9 says “Customized items are excluded” and points to parent R2, “Returns”. A match on C9 fetches R2, which supplies the normal 30-day rule and its exception. Deduplicate parents when multiple children point at R2.' },
                    { type: 'check', prompt: 'Why avoid returning the whole handbook for each child match?', answer: 'Repeated, unrelated sections consume the context budget and make the evidence harder to locate. Fetch the smallest parent that restores the needed context.' },
                    { type: 'reading-link', title: 'Anthropic · How isolated chunks lose their context', href: 'https://www.anthropic.com/engineering/contextual-retrieval' },
                  ],
                },
              ],
            },
            {
              id: 'reranking',
              title: 'Re-ranking',
              minutes: 4,
              screens: [
                {
                  id: 'the-two-stage-retrieval-pattern',
                  title: 'Separate finding from ordering',
                  blocks: [
                    { type: 'text', body: 'A first-stage retriever quickly finds plausible passages. A second-stage ranker spends more computation on that shortlist. The first stage needs coverage. The second needs to put the most useful of the available candidates near the top.' },
                    { type: 'example', title: 'Locate the bottleneck', body: 'For “Can I return an engraved item?”, the exception ranks 12th in a list of 20. A reranker can move it into the two passages you send to the generator. If you retrieve only ten candidates, it will never reach the reranker.' },
                    { type: 'reading-link', title: 'Sentence Transformers · The retrieve-and-rerank pipeline', href: 'https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html' },
                  ],
                },
                {
                  id: 'cross-encoders-vs-bi-encoders',
                  title: 'See both texts together',
                  blocks: [
                    { type: 'text', body: 'A bi-encoder encodes the query and passage separately, so passage vectors can be computed in advance. A cross-encoder reads the pair jointly and produces a relevance score. It can use detailed interactions between the question and wording of a candidate, at the cost of scoring each pair.' },
                    { type: 'example', title: 'Compare two candidate pairs', body: 'Pair the query about engraving with “return label instructions”, then with “customized products, including engraved items, are final sale”. The latter directly settles eligibility. Both contain returns-related terms, so a first-stage match alone may leave them in the wrong order.' },
                    { type: 'check', prompt: 'With 30 candidates for each of 10 queries, how many query–passage pairs need scores?', answer: '300 pairs. Batching can reduce overhead, but the cross-encoder still has 300 distinct pairs to evaluate.' },
                    { type: 'reading-link', title: 'Sentence Transformers · Why use a cross-encoder on a shortlist?', href: 'https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html' },
                  ],
                },
                {
                  id: 'cohere-rerank-in-practice',
                  title: 'Evaluate the order you send downstream',
                  blocks: [
                    { type: 'text', body: 'A reranking call takes a query and an ordered candidate list. Keep the original IDs: when the service returns result indices, use them to retrieve the corresponding passage and metadata. A score belongs to a particular query and passage.' },
                    { type: 'example', title: 'Map indices back to evidence', body: 'Candidates arrive as [R1 general terms, R2 customized items, R3 mailing labels]. If the service returns indices [1, 0], the new order is R2 then R1. Using one-based indexing here would attach the wrong text and citation.' },
                    { type: 'check', prompt: 'Which two measurements distinguish a weak retriever from a weak reranker?', answer: 'Check whether the labeled passage appears anywhere in the first-stage pool. For queries where it does, check its position in the final list. Also time both stages on the same queries.' },
                    { type: 'reading-link', title: 'Cohere · Read a rerank response and its document indices', href: 'https://docs.cohere.com/reference/rerank' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'advanced-rag-quiz',
            version: 2,
            questions: [
              {
                id: 'q1', type: 'mc', prompt: 'A matched child passage says “customized items are excluded”. Why fetch its parent section?',
                options: ['To recover the rule and its scope', 'To bypass the client’s context limit', 'To skip searching for the child', 'To guarantee the answer is correct'],
                answer: 0, explanation: 'The surrounding section can explain what customized items are excluded from.',
                review: { lessonId: 'chunking-strategies', screenId: 'parent-child-chunking', title: 'Search narrowly and read in context' },
              },
              {
                id: 'q2', type: 'mc', prompt: 'Which operation describes a cross-encoder reranker?',
                options: ['Precompute a single query-independent score per passage', 'Merge ranks from separate lists', 'Read a query and a candidate jointly to score their relevance', 'Split a document by heading'],
                answer: 2, explanation: 'The score depends on interactions between the particular query and candidate.',
                review: { lessonId: 'reranking', screenId: 'cross-encoders-vs-bi-encoders', title: 'See both texts together' },
              },
              {
                id: 'q3', type: 'tf', prompt: 'A reranker working on ten passages can promote a relevant passage ranked twelfth by the first-stage retriever.',
                answer: false, explanation: 'That passage never entered its candidate set. Increase coverage or improve the first stage.',
                review: { lessonId: 'reranking', screenId: 'the-two-stage-retrieval-pattern', title: 'Separate finding from ordering' },
              },
              {
                id: 'q4', type: 'mc', prompt: 'For candidates [general, custom, mailing], which passage corresponds to zero-based result index 1?',
                options: ['general', 'custom', 'mailing', 'none'],
                answer: 1, explanation: 'The result index points back to the input order. Resolve that ID before displaying a citation.',
                review: { lessonId: 'reranking', screenId: 'cohere-rerank-in-practice', title: 'Evaluate the order you send downstream' },
              },
              {
                id: 'q5', type: 'tf', prompt: 'Increasing overlap can add duplicate text to the generation context.',
                answer: true, explanation: 'Adjacent chunks deliberately share text. If both are retrieved, the repeated portion uses context space twice.',
                review: { lessonId: 'chunking-strategies', screenId: 'chunking-approaches', title: 'Compare boundaries with real questions' },
              },
            ],
          },
        },
      ],
    },

    // ══════════════════════════════════════════════════════════════════════════
    // NODE 5: AI Agents
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'agents',
      title: 'AI Agents',
      prereqs: ['prompting'],
      sections: [
        // ── Section 1: Agent fundamentals ────────────────────────────────────
        {
          id: 'agent-fundamentals',
          title: 'Agent fundamentals',
          lessons: [
            {
              id: 'agent-loop',
              title: 'The agent loop',
              minutes: 5,
              screens: [
                {
                  id: 'chatbot-vs-agent',
                  title: 'Decide who chooses the next step',
                  blocks: [
                    { type: 'text', body: 'A workflow follows a sequence you specify in code. An agent can choose a next action based on what it just observed. For a known task such as looking up one order and formatting its status, a fixed workflow may be enough. A request with missing or conflicting details can need branching.' },
                    { type: 'example', title: 'Find the delayed parcel', body: 'A customer asks why a parcel is late and gives an order ID. The order may have no tracking number, one parcel, or multiple shipments. An agent can inspect the order first, then decide which carrier lookup or clarification is appropriate.' },
                    { type: 'reading-link', title: 'Anthropic · Workflows, agents and when each fits', href: 'https://www.anthropic.com/engineering/building-effective-agents' },
                  ],
                },
                {
                  id: 'observe-think-act',
                  title: 'Follow a parcel investigation',
                  blocks: [
                    { type: 'text', body: 'At each turn, the application supplies the observations so far and the tools available. The model can request an action or produce an answer. The application executes authorized actions, records the results and determines whether another turn is allowed.' },
                    {
                      type: 'walkthrough', label: 'Follow the parcel lookup',
                      frames: [
                        { title: 'Start', body: 'The customer asks about order A17. The agent requests an order lookup using their authenticated session.' },
                        { title: 'Observe the order', body: 'The order tool returns two tracking IDs, T1 and T2. The agent requests carrier status for the two parcels.' },
                        { title: 'Observe the carrier', body: 'T1 was delivered. T2 is awaiting pickup. The evidence now supports separate answers for each parcel.' },
                        { title: 'Finish', body: 'Report both statuses. No tool supplied a cause for the pickup delay, so leave the cause open. The run ends with the observations available for review.' },
                      ],
                    },
                    { type: 'reading-link', title: 'ReAct paper · Acting on observations', href: 'https://arxiv.org/abs/2210.03629' },
                  ],
                },
                {
                  id: 'controlling-the-loop',
                  title: 'Recognize when to stop',
                  blocks: [
                    { type: 'text', body: 'Define an outcome and a budget for the loop. Count tool calls or turns, set a timeout, and distinguish successful completion from running out of attempts. A final model message alone cannot prove the user’s goal was achieved.' },
                    { type: 'example', title: 'Break a repeated lookup', body: 'The carrier times out twice for T2. The order lookup still established that there are two parcels. End the run with the available status, what remains unknown and a retry option. Recording a partial result helps a later retry resume without inventing progress.' },
                    { type: 'check', prompt: 'The response says “both delivered” and the loop ended normally. What should your evaluation check?', answer: 'Compare the claim to the tool observations. A clean stop describes program control flow. Task success requires a supported answer for each parcel.' },
                    { type: 'reading-link', title: 'Anthropic · Stopping conditions for agent loops', href: 'https://www.anthropic.com/engineering/building-effective-agents' },
                  ],
                },
              ],
            },
            {
              id: 'agent-memory',
              title: 'Agent memory',
              minutes: 4,
              screens: [
                {
                  id: 'four-types-of-memory',
                  title: 'Choose what deserves to persist',
                  blocks: [
                    { type: 'text', body: 'An agent may need working state for this thread and longer-lived information for future tasks. Useful distinctions include facts or preferences (semantic memory), specific past events (episodic memory), and instructions for how to work (procedural memory). Each serves a different question.' },
                    { type: 'example', title: 'Classify a delivery conversation', body: '“Use pickup by default” is a preference. “Parcel T2 was collected Tuesday” records an event. “Verify the address before scheduling” is a procedure. The two tracking IDs for the current lookup can stay in thread state.' },
                    { type: 'reading-link', title: 'LangChain · Short-term memory and types of long-term memory', href: 'https://docs.langchain.com/oss/python/concepts/memory' },
                  ],
                },
                {
                  id: 'in-context-vs-external-memory',
                  title: 'Bring back only relevant history',
                  blocks: [
                    { type: 'text', body: 'Durable storage keeps information between sessions. To influence a model call, relevant records still have to reach that call, perhaps through retrieval or a tool. Scope reads and writes to the authenticated user and workspace.' },
                    { type: 'example', title: 'Start a fresh thread', body: 'The customer says “Ship this one as usual”. Fetch their saved delivery preference and include it with the request. If no preference is found, ask what “usual” means. Another customer’s matching words are irrelevant to this decision.' },
                    { type: 'check', prompt: 'A preference still exists in the database. Why might the assistant ask for it again?', answer: 'The read could have used the wrong scope, failed, or omitted the record from the input. Inspect retrieval and the assembled context before changing the model.' },
                    { type: 'reading-link', title: 'Anthropic · Retrieving context when an agent needs it', href: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents' },
                  ],
                },
                {
                  id: 'memory-in-practice',
                  title: 'Handle corrections and exceptions',
                  blocks: [
                    { type: 'text', body: 'Decide which facts can be updated, which have an expiry date, and which apply only to one request. A summary can save context space, but compressing away a qualifier can silently change future behavior.' },
                    { type: 'example', title: 'One delivery or all deliveries?', body: '“Send this parcel to my office today” overrides the saved pickup preference for this order. “From now on, use my office” is a durable change. Store the instruction at the right scope and test a new thread after both statements.' },
                    { type: 'check', prompt: 'What test would catch a memory leak between customers?', answer: 'Set different preferences for two test accounts. Ask the same ambiguous question in clean sessions and verify the records read and the answers produced for each account.' },
                    { type: 'reading-link', title: 'LangChain · Scoping and updating memories', href: 'https://docs.langchain.com/oss/python/concepts/memory' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'agent-fundamentals-quiz',
            version: 2,
            questions: [
              {
                id: 'q1', type: 'mc', prompt: 'Which task feature most directly motivates an agent loop?',
                options: ['All inputs already determine a single fixed action', 'Every response uses JSON', 'The UI has a chat box', 'The next useful action depends on a new observation'],
                answer: 3, explanation: 'An agent can choose a follow-up after seeing a result, such as whether an order has one shipment or two.',
                review: { lessonId: 'agent-loop', screenId: 'chatbot-vs-agent', title: 'Decide who chooses the next step' },
              },
              {
                id: 'q2', type: 'tf', prompt: 'An exhausted call budget should count as successful completion.',
                answer: false, explanation: 'It is a stopping condition. Record what was verified and what remains unknown.',
                review: { lessonId: 'agent-loop', screenId: 'controlling-the-loop', title: 'Recognize when to stop' },
              },
              {
                id: 'q3', type: 'mc', prompt: 'A saved preference should inform a new session. Which step makes it available?',
                options: ['Scope and retrieve it, then include it in context', 'Increase the maximum output length', 'Rename the agent', 'Repeat the last tool schema'],
                answer: 0, explanation: 'Durable data affects a model turn only when the application makes the relevant record available.',
                review: { lessonId: 'agent-memory', screenId: 'in-context-vs-external-memory', title: 'Bring back only relevant history' },
              },
              {
                id: 'q4', type: 'tf', prompt: '“Send this parcel to the office today” is evidence of a permanent new default.',
                answer: false, explanation: 'The instruction applies to one parcel. A durable preference needs a broader instruction.',
                review: { lessonId: 'agent-memory', screenId: 'memory-in-practice', title: 'Handle corrections and exceptions' },
              },
              {
                id: 'q5', type: 'mc', prompt: 'T1 was delivered. T2 awaits pickup. Which answer follows both observations?',
                options: ['The whole order arrived', 'Both parcels await pickup', 'One parcel arrived and the other awaits pickup', 'T2 will arrive tomorrow'],
                answer: 2, explanation: 'The statuses belong to different parcels. The observations contain no delivery estimate for T2.',
                review: { lessonId: 'agent-loop', screenId: 'observe-think-act', title: 'Follow a parcel investigation' },
              },
            ],
          },
        },

        // ── Section 2: Building agents ─────────────────────────────────────
        {
          id: 'building-agents',
          title: 'Building agents',
          lessons: [
            {
              id: 'tool-design',
              title: 'Designing tools',
              minutes: 4,
              screens: [
                {
                  id: 'what-makes-a-good-tool',
                  title: 'Design around a user task',
                  blocks: [
                    { type: 'text', body: 'A useful tool has a purpose a model can distinguish from its neighbors and returns the information needed for the next decision. Start from a representative request and work backward to the smallest meaningful operation.' },
                    { type: 'example', title: 'Replace a vague lookup', body: 'For “where is my parcel?”, lookup_shipment(order_id) can return each tracking ID, status and observation time. A generic search_everything(query) might return invoices and support notes too. Compare how often the agent selects the right action and how much irrelevant text comes back.' },
                    { type: 'reading-link', title: 'Anthropic · Choosing and describing tools for agents', href: 'https://www.anthropic.com/engineering/writing-tools-for-agents' },
                  ],
                },
                {
                  id: 'writing-tool-schemas',
                  title: 'Make input constraints explicit',
                  blocks: [
                    { type: 'text', body: 'Describe the argument shape and what each field identifies. Enums can prevent misspelled choices and required fields can catch omissions. Validate again in the handler. Resolve the caller’s identity from the session before fetching any record.' },
                    { type: 'example', title: 'Inspect the contract', body: 'lookup_shipment expects order_id to identify the shop order, such as A17. A tracking number such as T2 is a different identifier. Describe this distinction and return a useful correction if the caller supplies the wrong kind.' },
                    { type: 'check', prompt: 'Can a well-formed order ID prove that the caller owns the order?', answer: 'The format check only recognizes the identifier. The service must separately look up the order within the caller’s authorized scope.' },
                    { type: 'reading-link', title: 'OpenAI · Defining tools and handling their arguments', href: 'https://developers.openai.com/api/docs/guides/function-calling' },
                  ],
                },
                {
                  id: 'handling-tool-errors',
                  title: 'Make failure actionable',
                  blocks: [
                    { type: 'text', body: 'Separate permanent input problems from transient service failures. Give the agent enough information to choose between correcting a field, asking the user, retrying within budget or ending with a partial result.' },
                    { type: 'example', title: 'Compare two errors', body: 'invalid_order_id means the same argument will fail again. carrier_timeout may succeed on a later attempt. A lookup is read-only. If the tool instead creates a shipping label, a lost response could mean creation already succeeded. Reconcile the existing operation before retrying.' },
                    { type: 'check', prompt: 'A new label request timed out. What should the user hear until you reconcile it?', answer: 'Report that creation is unconfirmed. Check the operation record using its request ID. A timeout alone cannot tell you whether the carrier created a label.' },
                    { type: 'reading-link', title: 'Anthropic · Writing helpful errors and evaluating tools', href: 'https://www.anthropic.com/engineering/writing-tools-for-agents' },
                  ],
                },
              ],
            },
            {
              id: 'multi-agent',
              title: 'Multi-agent systems',
              minutes: 5,
              screens: [
                {
                  id: 'why-split-into-agents',
                  title: 'Find genuinely independent work',
                  blocks: [
                    { type: 'text', body: 'Consider a release review with three inputs: support tickets, performance measurements and user interviews. Separate workers can inspect those sources concurrently if each can make progress independently. If every step needs the previous answer, coordination can add delay instead.' },
                    { type: 'example', title: 'Draw the dependency first', body: 'A support worker can count checkout complaints while a performance worker checks latency. A recommendation about launch readiness depends on both. Running that recommendation before evidence arrives just creates rework.' },
                    { type: 'reading-link', title: 'Anthropic · How a multi-agent research system divides work', href: 'https://www.anthropic.com/engineering/multi-agent-research-system' },
                  ],
                },
                {
                  id: 'orchestrator-worker-pattern',
                  title: 'Give each worker an evidence contract',
                  blocks: [
                    { type: 'text', body: 'A coordinator defines each subtask, collects results and synthesizes an answer. Each assignment should name the question, the input boundaries and the evidence to return. Separate contexts help focus each worker but can hide disagreements.' },
                    { type: 'example', title: 'Reconcile two reports', body: 'One worker reports 12 complaints among 100 beta users. Another reports 2 among 80 paid users. Adding the numerators and denominators assumes comparable, disjoint groups. Ask for cohort definitions, time ranges and source IDs before combining the counts.' },
                    { type: 'check', prompt: 'Is agreement between two workers independent confirmation?', answer: 'Only if the underlying evidence supports that interpretation. Two workers quoting the same ticket are two summaries of one observation.' },
                    { type: 'reading-link', title: 'Anthropic · Orchestrator–worker workflows', href: 'https://www.anthropic.com/engineering/building-effective-agents' },
                  ],
                },
                {
                  id: 'single-vs-multi-agent',
                  title: 'Measure whether coordination pays off',
                  blocks: [
                    { type: 'text', body: 'Run the same held-out tasks with a single agent and with workers. Track answer quality, evidence coverage, latency, model usage and partial failures. A faster happy path can still lose when one slow worker delays the entire response.' },
                    { type: 'example', title: 'Handle a missing report', body: 'The ticket and interview workers finish but performance data is unavailable. Preserve their evidence, mark the missing measurements, and qualify the recommendation. Counting the absent result as “no performance issues” would turn a service failure into a false finding.' },
                    { type: 'check', prompt: 'A single agent already meets the quality and latency targets on one-source lookups. What would justify adding a worker?', answer: 'A measured improvement on a real unmet need, such as independent analysis of an additional source. Worker count itself measures neither quality nor coverage.' },
                    { type: 'reading-link', title: 'Anthropic · Evaluating multi-agent systems in practice', href: 'https://www.anthropic.com/engineering/multi-agent-research-system' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'building-agents-quiz',
            version: 2,
            questions: [
              {
                id: 'q1', type: 'mc', prompt: 'Which detail helps distinguish an order lookup from a tracking-number lookup?',
                options: ['The inference temperature', 'The meaning and format of the required identifier', 'The number of tools in the registry', 'The name of the frontend framework'],
                answer: 1, explanation: 'A well-described input tells the model whether it needs an order ID such as A17 or a tracking ID such as T2.',
                review: { lessonId: 'tool-design', screenId: 'writing-tool-schemas', title: 'Make input constraints explicit' },
              },
              {
                id: 'q2', type: 'tf', prompt: 'A timeout during label creation proves the carrier made no label.',
                answer: false, explanation: 'The server may have completed the write before the response was lost. Reconcile the request before retrying.',
                review: { lessonId: 'tool-design', screenId: 'handling-tool-errors', title: 'Make failure actionable' },
              },
              {
                id: 'q3', type: 'mc', prompt: 'Which pair of release-review tasks can proceed independently?',
                options: ['Approve a report and then read it', 'Interpret a result and then collect it', 'Synthesize a missing worker’s conclusion and then gather evidence', 'Inspect support tickets and inspect performance measurements'],
                answer: 3, explanation: 'Each worker can analyze its own data before the coordinator combines the findings.',
                review: { lessonId: 'multi-agent', screenId: 'why-split-into-agents', title: 'Find genuinely independent work' },
              },
              {
                id: 'q4', type: 'mc', prompt: 'Two workers report complaints in different cohorts. What must the coordinator check before pooling the counts?',
                options: ['Cohort overlap, definitions and time ranges', 'Whether both summaries have equal length', 'Whether both workers used one prompt', 'Whether one worker can rewrite both reports'],
                answer: 0, explanation: 'Different or overlapping populations can make pooled counts misleading. Verify what each count represents.',
                review: { lessonId: 'multi-agent', screenId: 'orchestrator-worker-pattern', title: 'Give each worker an evidence contract' },
              },
              {
                id: 'q5', type: 'tf', prompt: 'If a performance worker fails, the coordinator can conclude no performance issues were found.',
                answer: false, explanation: 'A failed lookup supplies no measurements. Report that gap and qualify the recommendation.',
                review: { lessonId: 'multi-agent', screenId: 'single-vs-multi-agent', title: 'Measure whether coordination pays off' },
              },
            ],
          },
        },
      ],
    },
  ],
}

const webDevelopmentBase: Subject = {
  id: 'web-dev',
  title: 'Web development',
  accent: '#0F766E',
  tint: 'rgba(15,118,110,0.12)',
  description: 'HTML, CSS, JavaScript, and beyond.',
  nodes: [
    // ─────────────────────────────────────────────────────────────
    // Node 1 — Internet
    // ─────────────────────────────────────────────────────────────
    {
      id: 'internet',
      title: 'Internet',
      prereqs: [],
      sections: [
        {
          id: 'internet-how-it-works',
          title: 'How does the internet work?',
          lessons: [
            {
              id: 'packets-and-routers',
              title: 'Packets, routers, and protocols',
              minutes: 5,
              screens: [
                {
                  id: 'a-network-of-networks',
                  title: 'A network of networks',
                  blocks: [
                    { type: 'text', body: 'The internet is not one network. It is tens of thousands of independently run networks (ISPs, universities, companies, cloud providers) that agree to exchange traffic with each other. No single computer or company runs it.' },
                    { type: 'callout', body: 'Your laptop never talks to a website directly. It hands data to the next machine along, which hands it to the next, until it arrives.' },
                  ],
                },
                {
                  id: 'data-travels-in-packets',
                  title: 'Data travels in packets',
                  blocks: [
                    {
                      type: 'steps',
                      items: [
                        { title: 'Split', body: 'Your data is broken into small packets, each labelled with a source and destination IP address.' },
                        { title: 'Forward', body: 'Routers read the destination address and pass each packet one hop closer. Packets from one file may take different routes.' },
                        { title: 'Reassemble', body: 'The receiving computer puts packets back in order, asking for any missing ones to be resent.' },
                      ],
                    },
                  ],
                },
                {
                  id: 'ip-and-tcp-divide-work',
                  title: 'IP and TCP divide work',
                  blocks: [
                    {
                      type: 'compare',
                      left: { title: 'IP (Internet Protocol)', points: ['Addresses every device', 'Routes packets hop by hop', 'Best effort: packets can drop or arrive out of order', 'No idea what the data means'] },
                      right: { title: 'TCP (Transmission Control Protocol)', points: ['Opens a connection between two programs', 'Numbers packets so they can be reordered', 'Retransmits lost packets', 'Gives apps a reliable byte stream'] },
                    },
                    { type: 'text', body: 'Layering is the trick. IP only worries about getting packets closer to their destination. TCP, running on the two end computers, turns that unreliable delivery into a dependable stream that HTTP can build on.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'internet-how-it-works-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "packets-and-routers", "screenId": "data-travels-in-packets", "title": "Data travels in packets"}, type: 'mc',
                prompt: 'What does a router do?',
                options: ['Forwards packets toward their destination using the IP address', 'Stores copies of websites so they load faster', 'Translates domain names into IP addresses', 'Guarantees packets arrive in the right order'],
                answer: 0,
                explanation: 'Routers make one decision per packet: which neighbour gets it closer to the destination IP. Caching is a CDN job, name lookup is DNS, and ordering is handled by TCP on the end computers.' },
              { id: 'q2', review: {"lessonId": "packets-and-routers", "screenId": "data-travels-in-packets", "title": "Data travels in packets"}, type: 'tf',
                prompt: 'Every packet of a file must follow the same path across the internet.',
                answer: false,
                explanation: 'Each packet is routed independently, so packets can take different paths and arrive out of order. TCP on the receiving machine reorders them.' },
              { id: 'q3', review: {"lessonId": "packets-and-routers", "screenId": "ip-and-tcp-divide-work", "title": "IP and TCP divide work"}, type: 'mc',
                prompt: 'Which protocol is responsible for resending data that got lost on the way?',
                options: ['TCP', 'IP', 'HTTP', 'DNS'],
                answer: 0,
                explanation: 'IP is deliberately best effort and never retries. TCP tracks which packets were acknowledged and retransmits the missing ones, so HTTP above it can assume a reliable stream.' },
              { id: 'q4', review: {"lessonId": "packets-and-routers", "screenId": "a-network-of-networks", "title": "A network of networks"}, type: 'tf',
                prompt: 'A single central organisation routes all internet traffic.',
                answer: false,
                explanation: 'ICANN coordinates names and number allocation, but it routes nothing. Traffic flows between independently operated networks that exchange routes with each other.' },
              { id: 'q5', review: {"lessonId": "packets-and-routers", "screenId": "ip-and-tcp-divide-work", "title": "IP and TCP divide work"}, type: 'mc',
                prompt: 'What is an IP address used for?',
                options: ['Identifying where a packet should be delivered', 'Giving a website a human-readable name', 'Encrypting traffic between two devices', 'Permanently identifying a network card'],
                answer: 0,
                explanation: 'An IP address is the delivery address routers read. Human-readable names are domains, encryption is TLS, and the permanent hardware identifier is a MAC address, which never leaves the local network.' },
            ],
          },
        },
        {
          id: 'internet-http',
          title: 'What is HTTP?',
          lessons: [
            {
              id: 'requests-and-responses',
              title: 'Requests and responses',
              minutes: 5,
              screens: [
                {
                  id: 'a-request-then-a-response',
                  title: 'A request, then a response',
                  blocks: [
                    { type: 'text', body: 'HTTP is the language browsers and servers use. The client sends a request naming a method and a path; the server answers with a status code, headers, and usually a body. HTTP/1.1 messages are plain text you can read.' },
                    { type: 'code', lang: 'http', body: `GET /index.html HTTP/1.1
Host: example.com
Accept: text/html

HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8
Content-Length: 1256

<!doctype html>
<html>...</html>` },
                  ],
                },
                {
                  id: 'methods-say-what-you-want',
                  title: 'Methods say what you want',
                  blocks: [
                    {
                      type: 'compare',
                      left: { title: 'GET', points: ['Retrieves a resource', 'Parameters go in the URL query string', 'Safe and idempotent: repeating it changes nothing', 'Responses can be cached'] },
                      right: { title: 'POST', points: ['Submits data for the server to process', 'Data goes in the request body', 'Not idempotent: repeating may create duplicates', 'Not cached by default'] },
                    },
                    { type: 'text', body: 'PUT replaces a resource and DELETE removes one. Both are idempotent: sending the same request twice leaves the server in the same state as sending it once.' },
                  ],
                },
                {
                  id: 'status-codes-at-a-glance',
                  title: 'Status codes at a glance',
                  blocks: [
                    { type: 'text', body: '1xx is informational, 2xx success (200 OK, 201 Created), 3xx redirection (301, 304), 4xx a client mistake (400, 401, 403, 404), and 5xx a server failure (500, 503). The first digit tells you whose problem it is.' },
                    { type: 'callout', body: 'HTTP is stateless: each request stands alone. Logins and carts work because cookies send state back with every request.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'internet-http-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "requests-and-responses", "screenId": "status-codes-at-a-glance", "title": "Status codes at a glance"}, type: 'mc',
                prompt: 'A server responds with status 404. What does it mean?',
                options: ['The server has no resource at that URL', 'The server crashed while handling the request', 'You must log in before viewing the page', 'The resource moved to a new URL'],
                answer: 0,
                explanation: '4xx codes blame the request. 404 means nothing exists at that path. A crash is 500, missing authentication is 401, and a move is a 3xx redirect such as 301.' },
              { id: 'q2', review: {"lessonId": "requests-and-responses", "screenId": "a-request-then-a-response", "title": "A request, then a response"}, type: 'tf',
                prompt: 'HTTP is stateless: the server does not remember previous requests by itself.',
                answer: true,
                explanation: 'Each request is independent. Sessions are built on top, usually by the server setting a cookie that the browser sends back with every later request.' },
              { id: 'q3', review: {"lessonId": "requests-and-responses", "screenId": "status-codes-at-a-glance", "title": "Status codes at a glance"}, type: 'mc',
                prompt: 'Which HTTP method is NOT idempotent by definition?',
                options: ['POST', 'PUT', 'DELETE', 'GET'],
                answer: 0,
                explanation: 'Idempotent means repeating a request has the same effect as sending it once. Deleting or replacing the same resource twice ends in the same state; posting a form twice can create two orders.' },
              { id: 'q4', review: {"lessonId": "requests-and-responses", "screenId": "a-request-then-a-response", "title": "A request, then a response"}, type: 'tf',
                prompt: 'HTTPS uses different methods and status codes from HTTP.',
                answer: false,
                explanation: 'HTTPS is ordinary HTTP sent through an encrypted TLS connection. Methods, headers, and status codes are identical; only the transport is protected.' },
              { id: 'q5', review: {"lessonId": "requests-and-responses", "screenId": "methods-say-what-you-want", "title": "Methods say what you want"}, type: 'mc',
                prompt: 'When a form is submitted with method="post", where does the browser put the field values?',
                options: ['In the request body', 'In the URL query string', 'In the Host header', 'In a cookie'],
                answer: 0,
                explanation: 'POST sends form data in the body, encoded as application/x-www-form-urlencoded by default. With method="get" the same values would be appended to the URL instead.' },
            ],
          },
        },
        {
          id: 'internet-domain-names',
          title: 'What is a domain name?',
          lessons: [
            {
              id: 'names-for-numbers',
              title: 'Names for numbers',
              minutes: 4,
              screens: [
                {
                  id: 'why-domain-names-exist',
                  title: 'Why domain names exist',
                  blocks: [
                    { type: 'text', body: 'Computers find each other by IP address, such as 93.184.215.14. People remember names. A domain name is a human-readable label that DNS maps to IP addresses, so a site can move to new servers without changing its name.' },
                  ],
                },
                {
                  id: 'read-a-domain-right-to-left',
                  title: 'Read a domain right to left',
                  blocks: [
                    {
                      type: 'steps',
                      items: [
                        { title: 'Top-level domain', body: 'The last label: .com, .org, .uk. Each TLD is run by a registry.' },
                        { title: 'Second-level domain', body: 'The part you register, like example in example.com.' },
                        { title: 'Subdomains', body: 'Labels to the left, like www or api. The domain owner creates as many as they like in their DNS settings.' },
                      ],
                    },
                    { type: 'callout', body: 'Domains are a hierarchy. Each level only needs to know about the level directly below it.' },
                  ],
                },
                {
                  id: 'registries-versus-domain-registrars',
                  title: 'Registries versus domain registrars',
                  blocks: [
                    {
                      type: 'compare',
                      left: { title: 'Registry', points: ['Operates the database for one TLD', 'Example: Verisign runs .com', 'Rarely sells to the public directly'] },
                      right: { title: 'Registrar', points: ['Accredited company that sells registrations', 'Where you buy and renew a domain', 'Lets you set which nameservers it uses'] },
                    },
                    { type: 'text', body: 'You do not buy a domain outright. You register it for a period, usually one to ten years, and must renew it or it becomes available to others.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'internet-domain-names-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "names-for-numbers", "screenId": "read-a-domain-right-to-left", "title": "Read a domain right to left"}, type: 'mc',
                prompt: 'In blog.example.co.uk, which part is the top-level domain?',
                options: ['uk', 'co.uk', 'example', 'blog'],
                answer: 0,
                explanation: 'The TLD is always the last label. co.uk behaves like a public suffix where people register names, but technically it is a second-level domain under .uk.' },
              { id: 'q2', review: {"lessonId": "names-for-numbers", "screenId": "registries-versus-domain-registrars", "title": "Registries versus domain registrars"}, type: 'tf',
                prompt: 'Registering a domain gives you permanent ownership of it.',
                answer: false,
                explanation: 'Registration lasts a fixed term. If you do not renew, the name expires and can eventually be registered by someone else.' },
              { id: 'q3', review: {"lessonId": "names-for-numbers", "screenId": "registries-versus-domain-registrars", "title": "Registries versus domain registrars"}, type: 'mc',
                prompt: 'Who decides what api.example.com points to?',
                options: ['Whoever controls DNS for example.com', 'The registrar that sold example.com', 'The .com registry', 'ICANN'],
                answer: 0,
                explanation: 'Subdomains are records inside the domain owner\'s own DNS zone. The registry and registrar only record which nameservers are authoritative for example.com.' },
              { id: 'q4', review: {"lessonId": "names-for-numbers", "screenId": "why-domain-names-exist", "title": "Why domain names exist"}, type: 'tf',
                prompt: 'A site can move to a server with a new IP address without changing its domain name.',
                answer: true,
                explanation: 'That is the point of the indirection. Update the DNS record and, once caches expire, visitors using the same name reach the new server.' },
              { id: 'q5', review: {"lessonId": "names-for-numbers", "screenId": "why-domain-names-exist", "title": "Why domain names exist"}, type: 'mc',
                prompt: 'What does a domain registrar do?',
                options: ['Sells and manages domain registrations for customers', 'Operates the master database for a TLD', 'Stores and serves your website files', 'Answers DNS lookups for every internet user'],
                answer: 0,
                explanation: 'Registrars are the retail layer: they take your order and pass it to the registry. The TLD database is the registry, file serving is hosting, and lookups are answered by resolvers and nameservers.' },
            ],
          },
        },
        {
          id: 'internet-hosting',
          title: 'What is hosting?',
          lessons: [
            {
              id: 'where-sites-live',
              title: 'Where websites live',
              minutes: 4,
              screens: [
                {
                  id: 'a-computer-that-answers-requests',
                  title: 'A computer that answers requests',
                  blocks: [
                    { type: 'text', body: 'Hosting means your site runs on a server that is always on, always connected, and reachable at a public IP address. Your domain\'s DNS points at that server, and it responds to every browser that asks.' },
                  ],
                },
                {
                  id: 'static-versus-dynamic-hosting',
                  title: 'Static versus dynamic hosting',
                  blocks: [
                    {
                      type: 'compare',
                      left: { title: 'Static hosting', points: ['Serves pre-built HTML, CSS, JS, and images', 'Often fronted by a CDN close to users', 'Cheap, fast, little to maintain', 'No code runs per request'] },
                      right: { title: 'Dynamic hosting', points: ['Runs server code on each request', 'Can read databases and personalise pages', 'Needs runtime updates and monitoring', 'Costs scale with traffic and compute'] },
                    },
                  ],
                },
                {
                  id: 'shared-vps-and-serverless',
                  title: 'Shared, VPS, and serverless',
                  blocks: [
                    { type: 'text', body: 'Shared hosting puts many sites on one machine. A VPS gives you an isolated virtual machine with root access. Serverless platforms run your functions on demand and bill per use; servers still exist, but the provider manages them.' },
                    { type: 'callout', body: 'A frontend app compiled to static files can live on any static host or CDN. You need a server only when code must run per request.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'internet-hosting-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "where-sites-live", "screenId": "static-versus-dynamic-hosting", "title": "Static versus dynamic hosting"}, type: 'mc',
                prompt: 'A React app is built into static HTML, CSS, and JS files with no server rendering. What does it need to be hosted?',
                options: ['Any static file host or CDN', 'A server running Node.js', 'A database server', 'A VPS with root access'],
                answer: 0,
                explanation: 'Once built, the files are just files. The browser downloads and runs the JavaScript. Node is only needed if the server must render or compute something per request.' },
              { id: 'q2', review: {"lessonId": "where-sites-live", "screenId": "a-computer-that-answers-requests", "title": "A computer that answers requests"}, type: 'tf',
                prompt: 'A CDN keeps copies of your files on servers near users to reduce latency.',
                answer: true,
                explanation: 'Distance costs time. A CDN caches responses at edge locations around the world so most requests never travel to your origin server.' },
              { id: 'q3', review: {"lessonId": "where-sites-live", "screenId": "shared-vps-and-serverless", "title": "Shared, VPS, and serverless"}, type: 'mc',
                prompt: 'What is the main advantage of a VPS over shared hosting?',
                options: ['Isolated resources and root access to configure the server', 'It is always cheaper', 'You no longer have to maintain the server', 'It includes a global CDN automatically'],
                answer: 0,
                explanation: 'A VPS gives you your own slice of a machine and full control. That control means more maintenance, not less, and it usually costs more than shared hosting.' },
              { id: 'q4', review: {"lessonId": "where-sites-live", "screenId": "shared-vps-and-serverless", "title": "Shared, VPS, and serverless"}, type: 'tf',
                prompt: 'Serverless means your code runs without any servers.',
                answer: false,
                explanation: 'Your code still runs on servers. "Serverless" means you do not provision or manage them; the provider starts and scales them for you.' },
              { id: 'q5', review: {"lessonId": "where-sites-live", "screenId": "a-computer-that-answers-requests", "title": "A computer that answers requests"}, type: 'mc',
                prompt: 'What connects your domain name to your hosting server?',
                options: ['DNS records that point the name at the host', 'Uploading the domain to the server', 'The SSL certificate', 'The registrar storing your files'],
                answer: 0,
                explanation: 'An A, AAAA, or CNAME record tells resolvers where the name lives. Certificates prove identity for HTTPS but do not route anything.' },
            ],
          },
        },
        {
          id: 'internet-dns',
          title: 'DNS and how it works',
          lessons: [
            {
              id: 'name-to-address',
              title: 'How a name becomes an address',
              minutes: 5,
              screens: [
                {
                  id: 'the-internet-s-distributed-phone-book',
                  title: 'The internet\'s distributed phone book',
                  blocks: [
                    { type: 'callout', body: 'DNS answers one question: what IP address belongs to this name? No single server knows every answer; each one knows who to ask next.' },
                    { type: 'text', body: 'Answers are cached at every level (browser, operating system, resolver) for a time set by each record\'s TTL. Caching is why DNS is fast and why changes take time to spread.' },
                  ],
                },
                {
                  id: 'resolving-a-name-step-by-step',
                  title: 'Resolving a name step by step',
                  blocks: [
                    {
                      type: 'steps',
                      items: [
                        { title: 'Check caches', body: 'The browser and operating system look for a recent answer first.' },
                        { title: 'Ask a resolver', body: 'A recursive resolver (your ISP\'s, or a public one) does the lookup on your behalf.' },
                        { title: 'Root server', body: 'Replies with a referral: "ask the .com servers".' },
                        { title: 'TLD server', body: 'Replies with the authoritative nameservers for example.com.' },
                        { title: 'Authoritative server', body: 'Returns the actual record. The resolver caches it for the TTL and hands it back.' },
                      ],
                    },
                  ],
                },
                {
                  id: 'common-dns-record-types',
                  title: 'Common DNS record types',
                  blocks: [
                    { type: 'text', body: 'A maps a name to an IPv4 address, AAAA to IPv6. CNAME makes one name an alias of another. MX names mail servers. TXT holds text, often for domain verification. You can query them yourself with dig.' },
                    { type: 'code', lang: 'bash', body: `dig example.com A +short
dig example.com AAAA +short
dig example.com MX +short
dig www.github.com CNAME +short` },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'internet-dns-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "name-to-address", "screenId": "resolving-a-name-step-by-step", "title": "Resolving a name step by step"}, type: 'mc',
                prompt: 'Which server holds the definitive DNS records for example.com?',
                options: ['The authoritative nameserver for example.com', 'A root server', 'Your recursive resolver', 'The .com TLD server'],
                answer: 0,
                explanation: 'Root and TLD servers only refer you onward, and resolvers only cache. The authoritative nameserver is where the owner\'s records actually live.' },
              { id: 'q2', review: {"lessonId": "name-to-address", "screenId": "the-internet-s-distributed-phone-book", "title": "The internet's distributed phone book"}, type: 'tf',
                prompt: 'After you change a DNS record, every user sees the new value immediately.',
                answer: false,
                explanation: 'Resolvers and devices keep cached answers until the old record\'s TTL expires. Lowering the TTL before a planned change makes the switch faster.' },
              { id: 'q3', review: {"lessonId": "name-to-address", "screenId": "common-dns-record-types", "title": "Common DNS record types"}, type: 'mc',
                prompt: 'Which record type maps a name to an IPv6 address?',
                options: ['AAAA', 'A', 'CNAME', 'MX'],
                answer: 0,
                explanation: 'A is for 32-bit IPv4 addresses; AAAA is for 128-bit IPv6 addresses, four times the size, hence four As. CNAME aliases names and MX names mail servers.' },
              { id: 'q4', review: {"lessonId": "name-to-address", "screenId": "resolving-a-name-step-by-step", "title": "Resolving a name step by step"}, type: 'mc',
                prompt: 'A resolver asks a root server about www.example.com. What does the root server reply?',
                options: ['A referral to the .com TLD servers', 'The IP address of www.example.com', 'The authoritative nameservers for example.com', 'An error, because roots only answer cached names'],
                answer: 0,
                explanation: 'Root servers only know who runs each TLD. Each step narrows the search: root to TLD, TLD to authoritative server, authoritative server to the answer.' },
              { id: 'q5', review: {"lessonId": "name-to-address", "screenId": "common-dns-record-types", "title": "Common DNS record types"}, type: 'tf',
                prompt: 'A CNAME record points a name at another name rather than at an IP address.',
                answer: true,
                explanation: 'A CNAME says "this name is an alias for that name". The resolver then looks up the target name to get the IP address.' },
            ],
          },
        },
        {
          id: 'internet-browsers',
          title: 'Browsers and how they work',
          lessons: [
            {
              id: 'url-to-pixels',
              title: 'From URL to pixels',
              minutes: 6,
              screens: [
                {
                  id: 'what-happens-after-enter',
                  title: 'What happens after Enter',
                  blocks: [
                    {
                      type: 'steps',
                      items: [
                        { title: 'Look up', body: 'DNS turns the hostname into an IP address.' },
                        { title: 'Connect', body: 'The browser opens a connection and, for HTTPS, negotiates TLS encryption.' },
                        { title: 'Request', body: 'It sends an HTTP GET and receives HTML.' },
                        { title: 'Parse', body: 'HTML becomes the DOM; CSS becomes the CSSOM. Further files are fetched as they are discovered.' },
                        { title: 'Render', body: 'Visible nodes and styles form a render tree, then the browser runs layout, paint, and compositing.' },
                      ],
                    },
                  ],
                },
                {
                  id: 'parsing-builds-two-trees',
                  title: 'Parsing builds two trees',
                  blocks: [
                    { type: 'text', body: 'The DOM holds the document structure; the CSSOM holds the styles. Their combination keeps only what will be drawn, so display: none elements are left out. A plain script tag pauses HTML parsing until it downloads and runs.' },
                    { type: 'code', lang: 'html', body: `<!doctype html>
<html lang="en">
  <head>
    <link rel="stylesheet" href="styles.css">
    <!-- defer: download in parallel, run after parsing -->
    <script src="app.js" defer></script>
  </head>
  <body>
    <h1>Hello</h1>
  </body>
</html>` },
                  ],
                },
                {
                  id: 'layout-paint-and-compositing',
                  title: 'Layout, paint, and compositing',
                  blocks: [
                    {
                      type: 'compare',
                      left: { title: 'Layout (reflow)', points: ['Computes each box\'s size and position', 'Triggered by width, font size, adding elements', 'Can cascade through the whole page', 'The most expensive step'] },
                      right: { title: 'Paint and composite', points: ['Paint fills in colours, text, shadows', 'Triggered by colour or background changes', 'transform and opacity can skip layout and paint', 'Compositing is often done on the GPU'] },
                    },
                    { type: 'callout', body: 'For smooth animation, animate transform and opacity. They avoid recalculating layout on every frame.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'internet-browsers-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "url-to-pixels", "screenId": "parsing-builds-two-trees", "title": "Parsing builds two trees"}, type: 'mc',
                prompt: 'Which element is left out of the render tree?',
                options: ['An element with display: none', 'An element with visibility: hidden', 'An element with opacity: 0', 'An element positioned off-screen'],
                answer: 0,
                explanation: 'display: none removes the element from rendering entirely. visibility: hidden and opacity: 0 still take up space and go through layout, and off-screen elements are still laid out.' },
              { id: 'q2', review: {"lessonId": "url-to-pixels", "screenId": "parsing-builds-two-trees", "title": "Parsing builds two trees"}, type: 'tf',
                prompt: 'A script tag in the head without async or defer pauses HTML parsing until the script downloads and runs.',
                answer: true,
                explanation: 'Scripts can modify the document as it is parsed, so the parser waits for classic scripts. defer and async let the download happen in parallel.' },
              { id: 'q3', review: {"lessonId": "url-to-pixels", "screenId": "layout-paint-and-compositing", "title": "Layout, paint, and compositing"}, type: 'mc',
                prompt: 'Changing which property is most likely to trigger layout?',
                options: ['width', 'color', 'opacity', 'transform'],
                answer: 0,
                explanation: 'Width changes the box geometry, which can push other elements around, so layout must rerun. Colour only needs a repaint; opacity and transform can usually be handled by the compositor alone.' },
              { id: 'q4', review: {"lessonId": "url-to-pixels", "screenId": "parsing-builds-two-trees", "title": "Parsing builds two trees"}, type: 'mc',
                prompt: 'What does the CSSOM represent?',
                options: ['The parsed styles that apply to the document', 'The pixels drawn on screen', 'The DOM after JavaScript has run', 'The list of files the page downloaded'],
                answer: 0,
                explanation: 'Just as HTML is parsed into the DOM, CSS is parsed into the CSSOM. The browser combines the two to work out what each visible element looks like.' },
              { id: 'q5', review: {"lessonId": "url-to-pixels", "screenId": "parsing-builds-two-trees", "title": "Parsing builds two trees"}, type: 'tf',
                prompt: 'Scripts marked defer run in document order after the HTML has been parsed.',
                answer: true,
                explanation: 'Deferred scripts download in parallel but execute in the order they appear, once parsing finishes and before DOMContentLoaded fires. async scripts run as soon as each one arrives, in any order.' },
            ],
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────
    // Node 2 — HTML
    // The current roadmap.sh node has no sub-topics; sections follow
    // the sub-topics from earlier editions of the same roadmap.
    // ─────────────────────────────────────────────────────────────
    {
      id: 'html',
      title: 'HTML',
      prereqs: ['internet'],
      sections: [
        {
          id: 'html-basics',
          title: 'Learn the basics',
          lessons: [
            {
              id: 'elements-and-documents',
              title: 'Elements, tags, and documents',
              minutes: 5,
              screens: [
                {
                  id: 'anatomy-of-an-element',
                  title: 'Anatomy of an element',
                  blocks: [
                    { type: 'code', lang: 'html', body: `<a href="https://developer.mozilla.org" title="MDN">Read the docs</a>

<img src="cat.jpg" alt="A ginger cat asleep on a keyboard">` },
                    { type: 'text', body: 'An element is an opening tag, optional attributes, content, and a closing tag. Attributes like href and alt add information. Void elements such as img, input, and br have no content and no closing tag.' },
                  ],
                },
                {
                  id: 'the-minimal-document-skeleton',
                  title: 'The minimal document skeleton',
                  blocks: [
                    { type: 'code', lang: 'html', body: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>My first page</title>
  </head>
  <body>
    <h1>Hello, web</h1>
    <p>This is a paragraph.</p>
  </body>
</html>` },
                    { type: 'text', body: 'The doctype puts the browser in standards mode. The head holds metadata that is not displayed; the body holds everything visible. The lang attribute tells screen readers and translators which language to use.' },
                  ],
                },
                {
                  id: 'block-and-inline-elements',
                  title: 'Block and inline elements',
                  blocks: [
                    {
                      type: 'compare',
                      left: { title: 'Block by default', points: ['Starts on a new line', 'Stretches to the full available width', 'Examples: div, p, h1, ul, section'] },
                      right: { title: 'Inline by default', points: ['Flows inside a line of text', 'Only as wide as its content', 'Examples: span, a, strong, em, code'] },
                    },
                    { type: 'callout', body: 'HTML describes meaning and structure. CSS decides how things display, so any element can be made block or inline.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'html-basics-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "elements-and-documents", "screenId": "the-minimal-document-skeleton", "title": "The minimal document skeleton"}, type: 'mc',
                prompt: 'What does <!doctype html> do?',
                options: ['Tells the browser to render in standards mode', 'Downloads the HTML specification', 'Sets the page language to English', 'Enables JavaScript on the page'],
                answer: 0,
                explanation: 'Without a doctype, browsers fall back to quirks mode, which emulates old bugs. Language is set with the lang attribute, and JavaScript runs either way.' },
              { id: 'q2', review: {"lessonId": "elements-and-documents", "screenId": "anatomy-of-an-element", "title": "Anatomy of an element"}, type: 'tf',
                prompt: 'An img element needs a closing </img> tag.',
                answer: false,
                explanation: 'img is a void element: it can never have content, so it has no closing tag. The same applies to input, br, meta, and link.' },
              { id: 'q3', review: {"lessonId": "elements-and-documents", "screenId": "the-minimal-document-skeleton", "title": "The minimal document skeleton"}, type: 'mc',
                prompt: 'Which element belongs inside <head>?',
                options: ['<title>', '<h1>', '<nav>', '<main>'],
                answer: 0,
                explanation: 'The head holds metadata about the document: title, meta tags, stylesheets. h1, nav, and main are visible content and belong in the body.' },
              { id: 'q4', review: {"lessonId": "elements-and-documents", "screenId": "block-and-inline-elements", "title": "Block and inline elements"}, type: 'tf',
                prompt: 'Whether an element displays as block or inline can be changed with CSS.',
                answer: true,
                explanation: 'Block and inline are default display values from the browser stylesheet. display: block on a span, or display: inline on a div, overrides them.' },
              { id: 'q5', review: {"lessonId": "elements-and-documents", "screenId": "the-minimal-document-skeleton", "title": "The minimal document skeleton"}, type: 'mc',
                prompt: 'What does the viewport meta tag do?',
                options: ['Makes mobile browsers lay out at the device width', 'Sets the default font size', 'Prevents users from zooming', 'Is required for images to load on mobile'],
                answer: 0,
                explanation: 'Without it, mobile browsers lay pages out on a virtual desktop around 980px wide and shrink the result. width=device-width makes responsive CSS work as intended.' },
            ],
          },
        },
        {
          id: 'html-semantic',
          title: 'Writing semantic HTML',
          lessons: [
            {
              id: 'meaning-over-appearance',
              title: 'Meaning over appearance',
              minutes: 5,
              screens: [
                {
                  id: 'why-semantic-markup-matters',
                  title: 'Why semantic markup matters',
                  blocks: [
                    {
                      type: 'compare',
                      left: { title: 'Generic divs', points: ['Looks fine once styled', 'Screen readers see no structure', 'Search engines guess at what matters', 'Keyboard behaviour must be rebuilt by hand'] },
                      right: { title: 'Semantic elements', points: ['Same look once styled', 'Landmarks let users jump between regions', 'Clear signals about the main content', 'Buttons, links, and inputs work out of the box'] },
                    },
                  ],
                },
                {
                  id: 'landmark-elements-in-practice',
                  title: 'Landmark elements in practice',
                  blocks: [
                    { type: 'code', lang: 'html', body: `<body>
  <header>
    <nav><a href="/">Home</a> <a href="/blog">Blog</a></nav>
  </header>
  <main>
    <article>
      <h1>Learning HTML</h1>
      <p>Semantic elements describe what content is.</p>
    </article>
    <aside>Related posts</aside>
  </main>
  <footer>&copy; 2026 My site</footer>
</body>` },
                  ],
                },
                {
                  id: 'pick-the-right-element',
                  title: 'Pick the right element',
                  blocks: [
                    { type: 'callout', body: 'If clicking it goes somewhere, use <a href>. If clicking it does something on this page, use <button>.' },
                    { type: 'text', body: 'Use headings h1 to h6 to outline the page in order, without skipping levels for visual size. article is self-contained content, section is a themed group with a heading, and div is for styling when nothing else fits.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'html-semantic-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "meaning-over-appearance", "screenId": "pick-the-right-element", "title": "Pick the right element"}, type: 'mc',
                prompt: 'An element opens a dropdown menu on the current page. Which should you use?',
                options: ['<button type="button">', '<a href="#">', '<div onclick="...">', '<span role="link">'],
                answer: 0,
                explanation: 'It performs an action rather than navigating, so it is a button. A button is focusable, works with Enter and Space, and is announced correctly. href="#" misleads assistive tech and changes the URL.' },
              { id: 'q2', review: {"lessonId": "meaning-over-appearance", "screenId": "why-semantic-markup-matters", "title": "Why semantic markup matters"}, type: 'tf',
                prompt: '<section> and <div> mean the same thing to assistive technology.',
                answer: false,
                explanation: 'div carries no meaning. section represents a thematic grouping, and when it has an accessible name, for example from a heading, it is exposed as a region landmark.' },
              { id: 'q3', review: {"lessonId": "meaning-over-appearance", "screenId": "landmark-elements-in-practice", "title": "Landmark elements in practice"}, type: 'mc',
                prompt: 'How many visible <main> elements should a page have?',
                options: ['One', 'One per article', 'As many as needed', 'None; main is deprecated'],
                answer: 0,
                explanation: 'main marks the dominant content of the page, so there is one visible at a time. Screen reader users jump straight to it to skip repeated navigation.' },
              { id: 'q4', review: {"lessonId": "meaning-over-appearance", "screenId": "why-semantic-markup-matters", "title": "Why semantic markup matters"}, type: 'tf',
                prompt: 'Semantic elements help screen reader users because landmarks can be used to jump between page regions.',
                answer: true,
                explanation: 'header, nav, main, and footer map to landmark roles. Screen readers list them so users can skip directly to the region they want.' },
              { id: 'q5', review: {"lessonId": "meaning-over-appearance", "screenId": "pick-the-right-element", "title": "Pick the right element"}, type: 'mc',
                prompt: 'What is <article> for?',
                options: ['Self-contained content that makes sense on its own', 'Any block that has a heading', 'The wrapper around all main content', 'A sidebar of related links'],
                answer: 0,
                explanation: 'An article could be syndicated by itself: a blog post, a comment, a product card. The main wrapper is main, and tangential content is aside.' },
            ],
          },
        },
        {
          id: 'html-forms',
          title: 'Forms and validations',
          lessons: [
            {
              id: 'collecting-input',
              title: 'Collecting user input',
              minutes: 5,
              screens: [
                {
                  id: 'a-properly-labelled-form',
                  title: 'A properly labelled form',
                  blocks: [
                    { type: 'code', lang: 'html', body: `<form action="/signup" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <label for="pw">Password</label>
  <input id="pw" name="password" type="password"
         minlength="8" required>

  <button type="submit">Sign up</button>
</form>` },
                    { type: 'text', body: 'name is the key sent to the server; id links the input to its label. A label\'s for attribute matches an input\'s id, so clicking the label focuses the field and screen readers announce it.' },
                  ],
                },
                {
                  id: 'validation-built-into-html',
                  title: 'Validation built into HTML',
                  blocks: [
                    { type: 'text', body: 'Attributes like required, type="email", minlength, max, and pattern let the browser check input before submitting. It blocks submission and shows a message, and you can style failures with the :invalid pseudo-class.' },
                    { type: 'callout', body: 'Client-side validation is for user experience, not security. Anyone can bypass it, so the server must validate everything again.' },
                  ],
                },
                {
                  id: 'input-types-do-real-work',
                  title: 'Input types do real work',
                  blocks: [
                    {
                      type: 'compare',
                      left: { title: 'type="text" everywhere', points: ['Generic keyboard on phones', 'No built-in checks', 'You write all validation yourself'] },
                      right: { title: 'Specific input types', points: ['email, tel, number show suited keyboards', 'date opens a native picker', 'email and url get format checks for free'] },
                    },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'html-forms-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "collecting-input", "screenId": "a-properly-labelled-form", "title": "A properly labelled form"}, type: 'mc',
                prompt: 'Which attribute sets the key a field\'s value is submitted under?',
                options: ['name', 'id', 'for', 'value'],
                answer: 0,
                explanation: 'Form data is sent as name=value pairs. A field without a name is not submitted at all. id is for labels, CSS, and scripts.' },
              { id: 'q2', review: {"lessonId": "collecting-input", "screenId": "validation-built-into-html", "title": "Validation built into HTML"}, type: 'tf',
                prompt: 'If an input has required and type="email", the server does not need to validate it.',
                answer: false,
                explanation: 'Browser checks are trivially bypassed with devtools or a direct HTTP request. Always validate on the server; treat client checks as helpful feedback.' },
              { id: 'q3', review: {"lessonId": "collecting-input", "screenId": "a-properly-labelled-form", "title": "A properly labelled form"}, type: 'mc',
                prompt: 'How do you associate a <label> with an <input>?',
                options: ['Set the label\'s for to the input\'s id', 'Give them the same name', 'Add a placeholder to the input', 'Put aria-label on the label'],
                answer: 0,
                explanation: 'for="email" connects to id="email". Wrapping the input inside the label also works. Matching names do nothing, and a placeholder is not a label.' },
              { id: 'q4', review: {"lessonId": "collecting-input", "screenId": "validation-built-into-html", "title": "Validation built into HTML"}, type: 'tf',
                prompt: 'A <button> inside a <form> submits the form by default.',
                answer: true,
                explanation: 'The default type of a button in a form is submit. Use type="button" for buttons that should only run JavaScript, or they will submit unexpectedly.' },
              { id: 'q5', review: {"lessonId": "collecting-input", "screenId": "a-properly-labelled-form", "title": "A properly labelled form"}, type: 'mc',
                prompt: 'Why should a placeholder not replace a label?',
                options: ['It disappears as soon as the user starts typing', 'Placeholders are not supported on mobile', 'Placeholders break built-in validation', 'Placeholders are sent with the form data'],
                answer: 0,
                explanation: 'Once text is entered, the hint is gone, so users forget what the field wanted. Placeholder text is often low contrast too. It is never submitted and works fine on mobile.' },
            ],
          },
        },
        {
          id: 'html-accessibility',
          title: 'Accessibility',
          lessons: [
            {
              id: 'building-for-everyone',
              title: 'Building for everyone',
              minutes: 5,
              screens: [
                {
                  id: 'who-accessibility-is-for',
                  title: 'Who accessibility is for',
                  blocks: [
                    { type: 'text', body: 'People use the web with screen readers, keyboards only, voice control, zoom, and high contrast. Accessibility makes your site work for all of them, plus anyone with a broken trackpad or bright sunlight. WCAG is the standard most laws reference.' },
                  ],
                },
                {
                  id: 'a-practical-accessibility-checklist',
                  title: 'A practical accessibility checklist',
                  blocks: [
                    {
                      type: 'steps',
                      items: [
                        { title: 'Text alternatives', body: 'Give meaningful images alt text; use alt="" for decorative ones.' },
                        { title: 'Keyboard access', body: 'Every control is reachable with Tab and shows a visible focus style.' },
                        { title: 'Contrast', body: 'Normal text needs at least 4.5:1 contrast against its background (WCAG AA).' },
                        { title: 'Labels', body: 'Every form field has a label that is announced with it.' },
                        { title: 'Native elements', body: 'Reach for button, a, and input before building custom widgets.' },
                      ],
                    },
                  ],
                },
                {
                  id: 'native-first-aria-second',
                  title: 'Native first, ARIA second',
                  blocks: [
                    { type: 'code', lang: 'html', body: `<!-- Needs role, tabindex, and key handlers to be usable -->
<div class="btn" onclick="save()">Save</div>

<!-- Focusable, works with Enter and Space, announced as a button -->
<button type="button" onclick="save()">Save</button>` },
                    { type: 'callout', body: 'ARIA changes what assistive tech announces, not how an element behaves. If a native element does the job, use it.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'html-accessibility-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "building-for-everyone", "screenId": "a-practical-accessibility-checklist", "title": "A practical accessibility checklist"}, type: 'mc',
                prompt: 'What alt value should a purely decorative image have?',
                options: ['alt=""', 'No alt attribute at all', 'alt="image"', 'alt="decorative"'],
                answer: 0,
                explanation: 'An empty alt tells screen readers to skip the image. Leaving alt out entirely can make them read the file name, and words like "image" add noise.' },
              { id: 'q2', review: {"lessonId": "building-for-everyone", "screenId": "native-first-aria-second", "title": "Native first, ARIA second"}, type: 'tf',
                prompt: 'Adding role="button" to a div makes it fully keyboard accessible.',
                answer: false,
                explanation: 'The role only changes how it is announced. You would still need tabindex="0" and handlers for Enter and Space. A real button provides all of that for free.' },
              { id: 'q3', review: {"lessonId": "building-for-everyone", "screenId": "a-practical-accessibility-checklist", "title": "A practical accessibility checklist"}, type: 'mc',
                prompt: 'What is the minimum WCAG AA contrast ratio for normal-sized body text?',
                options: ['4.5:1', '3:1', '7:1', '2:1'],
                answer: 0,
                explanation: '4.5:1 is AA for normal text. 3:1 applies to large text (about 24px, or 18.66px bold), and 7:1 is the stricter AAA level.' },
              { id: 'q4', review: {"lessonId": "building-for-everyone", "screenId": "a-practical-accessibility-checklist", "title": "A practical accessibility checklist"}, type: 'tf',
                prompt: 'Removing focus outlines with outline: none, without a replacement style, harms keyboard users.',
                answer: true,
                explanation: 'The focus ring is how keyboard users know where they are. If you dislike the default, restyle it, for example with :focus-visible, rather than removing it.' },
              { id: 'q5', review: {"lessonId": "building-for-everyone", "screenId": "native-first-aria-second", "title": "Native first, ARIA second"}, type: 'mc',
                prompt: 'You need an accessible toggle control. What is the best starting point?',
                options: ['A native element such as button or a checkbox input', 'A div with aria-label', 'A span with tabindex="1"', 'An element hidden from screen readers with aria-hidden'],
                answer: 0,
                explanation: 'Native controls already handle focus, keyboard, and announcements. Positive tabindex values scramble the tab order, and aria-hidden would hide the control from assistive tech entirely.' },
            ],
          },
        },
        {
          id: 'html-seo',
          title: 'SEO basics',
          lessons: [
            {
              id: 'helping-search-engines',
              title: 'Helping search engines understand',
              minutes: 4,
              screens: [
                {
                  id: 'how-search-engines-see-pages',
                  title: 'How search engines see pages',
                  blocks: [
                    {
                      type: 'steps',
                      items: [
                        { title: 'Crawl', body: 'Bots follow links and sitemaps to discover URLs and download them.' },
                        { title: 'Render', body: 'Google runs JavaScript to see the final page, but rendering may be delayed.' },
                        { title: 'Index', body: 'The content is analysed and stored, keyed by what it is about.' },
                        { title: 'Rank', body: 'For each search, indexed pages are ordered by relevance and quality.' },
                      ],
                    },
                  ],
                },
                {
                  id: 'head-tags-that-matter',
                  title: 'Head tags that matter',
                  blocks: [
                    { type: 'code', lang: 'html', body: `<head>
  <title>Sourdough Starter Guide | Bake Lab</title>
  <meta name="description"
        content="Make a sourdough starter in 7 days with flour and water.">
  <link rel="canonical" href="https://example.com/sourdough-starter">
</head>` },
                    { type: 'text', body: 'The title is usually the clickable headline in results. The description may be used as the snippet. canonical names the preferred URL when the same content is reachable at several addresses.' },
                  ],
                },
                {
                  id: 'what-helps-and-what-doesn-t',
                  title: 'What helps and what doesn\'t',
                  blocks: [
                    {
                      type: 'compare',
                      left: { title: 'Helps', points: ['Unique, useful content', 'One clear h1 and logical headings', 'Descriptive link text', 'Fast, mobile-friendly pages'] },
                      right: { title: 'Myths and mistakes', points: ['Meta keywords (Google ignores them)', 'Keyword stuffing', 'Hidden text for bots', 'Content only visible after a click or login'] },
                    },
                    { type: 'callout', body: 'Good SEO is mostly good HTML: clear structure that both people and machines can read.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'html-seo-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "helping-search-engines", "screenId": "what-helps-and-what-doesn-t", "title": "What helps and what doesn't"}, type: 'tf',
                prompt: 'Google uses the meta keywords tag as a ranking signal.',
                answer: false,
                explanation: 'Google has ignored meta keywords for web ranking since at least 2009, because it was so easily abused. The words on the page itself matter instead.' },
              { id: 'q2', review: {"lessonId": "helping-search-engines", "screenId": "head-tags-that-matter", "title": "Head tags that matter"}, type: 'mc',
                prompt: 'What does <link rel="canonical"> do?',
                options: ['Tells search engines which URL is preferred among duplicates', 'Redirects visitors to another URL', 'Stops search engines from crawling the page', 'Raises the page\'s ranking directly'],
                answer: 0,
                explanation: 'It consolidates signals from duplicate URLs, like ?ref= variants, onto one. It does not redirect users (that is a 301) or block crawling (that is robots.txt).' },
              { id: 'q3', review: {"lessonId": "helping-search-engines", "screenId": "head-tags-that-matter", "title": "Head tags that matter"}, type: 'tf',
                prompt: 'The meta description is always shown as the snippet in search results.',
                answer: false,
                explanation: 'Search engines may write their own snippet from the page text when it better matches the query. A good description raises the odds it is used, but nothing guarantees it.' },
              { id: 'q4', review: {"lessonId": "helping-search-engines", "screenId": "how-search-engines-see-pages", "title": "How search engines see pages"}, type: 'mc',
                prompt: 'A path is disallowed in robots.txt. What happens?',
                options: ['Well-behaved crawlers skip it, but the URL can still be indexed if linked', 'The page is guaranteed to be removed from search results', 'The page becomes password protected', 'Browsers refuse to load the page'],
                answer: 0,
                explanation: 'robots.txt controls crawling, not indexing. A blocked URL can still appear in results, without a description. To keep a page out, use a noindex directive and let it be crawled.' },
              { id: 'q5', review: {"lessonId": "helping-search-engines", "screenId": "what-helps-and-what-doesn-t", "title": "What helps and what doesn't"}, type: 'mc',
                prompt: 'Which link text helps both SEO and accessibility most?',
                options: ['Read our sourdough starter guide', 'Click here', 'More', 'https://example.com/p?id=42'],
                answer: 0,
                explanation: 'Descriptive text tells search engines what the target is about, and screen reader users browsing a list of links can understand it out of context.' },
            ],
          },
        },
      ],
    },

    {
      id: 'accessibility',
      title: 'Accessibility',
      prereqs: ['html'],
      sections: [
        { id: 'accessibility-intro', title: 'Accessibility', lessons: [{ id: 'accessibility-lesson', title: 'Accessibility', minutes: 5, screens: [] }], quiz: { id: 'accessibility-quiz', questions: [] } },
      ],
    },
    // ─────────────────────────────────────────────────────────────
    // Node 3 — CSS
    // ─────────────────────────────────────────────────────────────
    {
      id: 'css',
      title: 'CSS',
      prereqs: ['html'],
      sections: [
        {
          id: 'css-basics',
          title: 'Learn the basics',
          lessons: [
            {
              id: 'selectors-cascade-box',
              title: 'Selectors, cascade, and box model',
              minutes: 6,
              screens: [
                {
                  id: 'anatomy-of-a-css-rule',
                  title: 'Anatomy of a CSS rule',
                  blocks: [
                    { type: 'code', lang: 'css', body: `/* selector { property: value; } */
p {
  color: #334155;
  line-height: 1.6;
}

.card h2 {
  font-size: 1.25rem;
}

#signup:hover {
  background: #0f766e;
}` },
                    { type: 'text', body: 'A selector picks elements; declarations style them. Type selectors match tags, .class matches classes, #id matches one id, and :hover is a pseudo-class for a state. Combining them with a space targets descendants.' },
                  ],
                },
                {
                  id: 'how-the-cascade-picks-winners',
                  title: 'How the cascade picks winners',
                  blocks: [
                    {
                      type: 'steps',
                      items: [
                        { title: 'Importance and origin', body: '!important declarations and the origin of the styles (browser, user, author) are compared first.' },
                        { title: 'Specificity', body: 'More specific selectors win: ids beat classes, attributes, and pseudo-classes, which beat type selectors.' },
                        { title: 'Source order', body: 'If everything else ties, the declaration that appears last wins.' },
                      ],
                    },
                    { type: 'text', body: 'Separately, some properties inherit. Text properties like color and font-family pass to children; box properties like margin, border, and background do not.' },
                  ],
                },
                {
                  id: 'every-element-is-a-box',
                  title: 'Every element is a box',
                  blocks: [
                    { type: 'code', lang: 'css', body: `.box {
  width: 200px;
  padding: 20px;
  border: 2px solid;
  margin: 16px;
}
/* content-box (default): 200 + 40 + 4 = 244px wide */

*, *::before, *::after {
  box-sizing: border-box;
}
/* border-box: the box stays 200px wide */` },
                    { type: 'callout', body: 'Content, padding, border, margin: from the inside out. border-box makes width mean the visible box, which is why most projects set it globally.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'css-basics-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "selectors-cascade-box", "screenId": "how-the-cascade-picks-winners", "title": "How the cascade picks winners"}, type: 'mc',
                prompt: 'Which selector has the highest specificity?',
                options: ['#header .link', '.nav .item .link', 'body div ul li a', 'a:hover'],
                answer: 0,
                explanation: 'Specificity compares ids first, then classes, then types. One id outranks any number of classes, so #header .link (1,1,0) beats .nav .item .link (0,3,0).' },
              { id: 'q2', review: {"lessonId": "selectors-cascade-box", "screenId": "how-the-cascade-picks-winners", "title": "How the cascade picks winners"}, type: 'tf',
                prompt: 'When two rules have equal specificity, the one that comes later wins.',
                answer: true,
                explanation: 'Source order is the final tie-breaker in the cascade. That is why the order of stylesheets and rules matters.' },
              { id: 'q3', review: {"lessonId": "selectors-cascade-box", "screenId": "every-element-is-a-box", "title": "Every element is a box"}, type: 'mc',
                prompt: 'With the default box-sizing, an element has width: 100px, padding: 10px, and border: 1px solid. How wide does it render?',
                options: ['122px', '100px', '111px', '120px'],
                answer: 0,
                explanation: 'content-box adds padding and border outside the width: 100 + 10 + 10 + 1 + 1 = 122px. With border-box, it would render at exactly 100px.' },
              { id: 'q4', review: {"lessonId": "selectors-cascade-box", "screenId": "how-the-cascade-picks-winners", "title": "How the cascade picks winners"}, type: 'tf',
                prompt: 'All CSS properties are inherited by child elements.',
                answer: false,
                explanation: 'Only some are. color, font, and line-height inherit; margin, padding, border, and background do not, otherwise every nested element would get its own border.' },
              { id: 'q5', review: {"lessonId": "selectors-cascade-box", "screenId": "every-element-is-a-box", "title": "Every element is a box"}, type: 'mc',
                prompt: 'A paragraph with margin-bottom: 20px sits directly above one with margin-top: 30px. How big is the gap?',
                options: ['30px', '50px', '20px', '25px'],
                answer: 0,
                explanation: 'Adjacent vertical margins between blocks collapse into the larger of the two. Horizontal margins, and margins inside flex or grid containers, do not collapse.' },
            ],
          },
        },
        {
          id: 'css-layouts',
          title: 'Making layouts',
          lessons: [
            {
              id: 'flexbox-and-grid',
              title: 'Flexbox and Grid',
              minutes: 6,
              screens: [
                {
                  id: 'one-axis-versus-two',
                  title: 'One axis versus two',
                  blocks: [
                    {
                      type: 'compare',
                      left: { title: 'Flexbox', points: ['Lays items out along one axis', 'Content decides sizes, then space is shared', 'Great for toolbars, nav bars, centring', 'Wrapped rows size independently'] },
                      right: { title: 'Grid', points: ['Controls rows and columns together', 'The container defines the tracks', 'Great for page layouts and card grids', 'Items line up across rows and columns'] },
                    },
                  ],
                },
                {
                  id: 'flexbox-in-a-toolbar',
                  title: 'Flexbox in a toolbar',
                  blocks: [
                    { type: 'code', lang: 'css', body: `.toolbar {
  display: flex;
  justify-content: space-between; /* main axis */
  align-items: center;            /* cross axis */
  gap: 12px;
}

.toolbar .search {
  flex: 1; /* take the remaining space */
}` },
                    { type: 'text', body: 'justify-content works along the main axis, which is horizontal by default. align-items works on the cross axis. Set flex-direction: column and the two swap.' },
                  ],
                },
                {
                  id: 'grid-for-whole-layouts',
                  title: 'Grid for whole layouts',
                  blocks: [
                    { type: 'code', lang: 'css', body: `.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.page {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-areas: "sidebar main";
}
.page .sidebar { grid-area: sidebar; }
.page .content { grid-area: main; }` },
                    { type: 'callout', body: 'The fr unit shares leftover space. minmax with auto-fill gives a responsive grid with no media queries.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'css-layouts-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "flexbox-and-grid", "screenId": "flexbox-in-a-toolbar", "title": "Flexbox in a toolbar"}, type: 'mc',
                prompt: 'In a flex container with flex-direction: column, which way does justify-content align items?',
                options: ['Vertically', 'Horizontally', 'Both directions', 'Neither; only align-items works in columns'],
                answer: 0,
                explanation: 'justify-content always follows the main axis. In a column, the main axis runs top to bottom, so it distributes items vertically and align-items handles the horizontal.' },
              { id: 'q2', review: {"lessonId": "flexbox-and-grid", "screenId": "grid-for-whole-layouts", "title": "Grid for whole layouts"}, type: 'tf',
                prompt: 'In a grid, the fr unit divides up the space left after fixed-size tracks are placed.',
                answer: true,
                explanation: 'In "240px 1fr 2fr", 240px is reserved first, then the rest is split into three shares: one for the middle track, two for the last.' },
              { id: 'q3', review: {"lessonId": "flexbox-and-grid", "screenId": "grid-for-whole-layouts", "title": "Grid for whole layouts"}, type: 'mc',
                prompt: 'Cards must line up in both rows and columns on a dashboard. Which tool fits best?',
                options: ['CSS Grid', 'Flexbox with flex-wrap', 'Floats', 'Absolute positioning'],
                answer: 0,
                explanation: 'Wrapped flex rows are sized independently, so columns drift out of alignment. Grid defines shared tracks, so every row lines up.' },
              { id: 'q4', review: {"lessonId": "flexbox-and-grid", "screenId": "flexbox-in-a-toolbar", "title": "Flexbox in a toolbar"}, type: 'tf',
                prompt: 'The gap property works in Flexbox as well as Grid.',
                answer: true,
                explanation: 'gap started in Grid but is supported in flex layouts in all modern browsers, replacing margin hacks for spacing between items.' },
              { id: 'q5', review: {"lessonId": "flexbox-and-grid", "screenId": "grid-for-whole-layouts", "title": "Grid for whole layouts"}, type: 'mc',
                prompt: 'An element with position: absolute is positioned relative to what?',
                options: ['Its nearest positioned ancestor', 'Always its direct parent', 'Always the viewport', 'Always the body element'],
                answer: 0,
                explanation: 'It looks up for the closest ancestor with position other than static, falling back to the initial containing block. position: fixed is the one tied to the viewport.' },
            ],
          },
        },
        {
          id: 'css-responsive',
          title: 'Responsive design',
          lessons: [
            {
              id: 'layouts-that-adapt',
              title: 'Layouts that adapt',
              minutes: 5,
              screens: [
                {
                  id: 'fluid-first-breakpoints-second',
                  title: 'Fluid first, breakpoints second',
                  blocks: [
                    { type: 'text', body: 'Responsive design means one page adapts to any screen. Start with flexible layouts and relative units, then add media queries only where the design breaks. It depends on the viewport meta tag being set.' },
                    { type: 'callout', body: 'Choose breakpoints where your content breaks, not where specific devices happen to be.' },
                  ],
                },
                {
                  id: 'media-queries-mobile-first',
                  title: 'Media queries, mobile first',
                  blocks: [
                    { type: 'code', lang: 'css', body: `.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

@media (min-width: 48rem) {
  .grid { grid-template-columns: 1fr 1fr; }
}

@media (min-width: 64rem) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}` },
                    { type: 'text', body: 'Base styles serve the smallest screen. Each min-width query adds to them as space grows. Smaller screens download the same CSS but simply ignore rules that do not apply.' },
                  ],
                },
                {
                  id: 'flexible-units-and-images',
                  title: 'Flexible units and images',
                  blocks: [
                    { type: 'code', lang: 'css', body: `img {
  max-width: 100%;
  height: auto;
}

h1 {
  font-size: clamp(1.75rem, 4vw, 3rem);
}` },
                    { type: 'text', body: 'rem is relative to the root font size, so it respects the user\'s browser settings. clamp() sets a fluid value with a floor and ceiling. Container queries let a component respond to its container rather than the viewport.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'css-responsive-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "layouts-that-adapt", "screenId": "media-queries-mobile-first", "title": "Media queries, mobile first"}, type: 'mc',
                prompt: 'What does mobile-first CSS mean?',
                options: ['Base styles target small screens; min-width queries add styles for larger ones', 'Build a separate site for mobile visitors', 'Write desktop styles, then override them with max-width queries', 'Hide non-essential content on phones'],
                answer: 0,
                explanation: 'You start from the simplest, narrowest layout and progressively enhance. Overriding desktop styles downward tends to produce more CSS and more conflicts.' },
              { id: 'q2', review: {"lessonId": "layouts-that-adapt", "screenId": "fluid-first-breakpoints-second", "title": "Fluid first, breakpoints second"}, type: 'tf',
                prompt: 'Without the viewport meta tag, phones lay pages out about 980px wide and scale down, so media queries may not behave as expected.',
                answer: true,
                explanation: 'Mobile browsers assume legacy desktop sites. width=device-width tells them the page is designed for the real screen width.' },
              { id: 'q3', review: {"lessonId": "layouts-that-adapt", "screenId": "flexible-units-and-images", "title": "Flexible units and images"}, type: 'mc',
                prompt: 'What is 1rem equal to?',
                options: ['The font size of the root html element', 'The font size of the parent element', 'Always exactly 16px', '1% of the viewport width'],
                answer: 0,
                explanation: 'rem means root em. The default is often 16px, but users can change it, which is why rem respects accessibility settings. Parent-relative sizing is em; 1vw is 1% of the viewport width.' },
              { id: 'q4', review: {"lessonId": "layouts-that-adapt", "screenId": "flexible-units-and-images", "title": "Flexible units and images"}, type: 'mc',
                prompt: 'What does font-size: clamp(1rem, 2.5vw, 2rem) produce?',
                options: ['A size that tracks 2.5vw but never goes below 1rem or above 2rem', 'The average of the three values', 'Always 2.5vw', 'A random value within the range'],
                answer: 0,
                explanation: 'clamp(min, preferred, max) uses the preferred value and clamps it to the bounds, giving fluid type that stays readable on small and huge screens.' },
              { id: 'q5', review: {"lessonId": "layouts-that-adapt", "screenId": "media-queries-mobile-first", "title": "Media queries, mobile first"}, type: 'tf',
                prompt: 'Container queries let a component change its styles based on its container\'s size instead of the viewport.',
                answer: true,
                explanation: 'With container-type set on a parent, @container rules respond to that parent\'s width. The same card can then adapt in a sidebar and in a wide main column.' },
            ],
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────
    // Node 4 — JavaScript
    // ─────────────────────────────────────────────────────────────
    {
      id: 'javascript',
      title: 'JavaScript',
      prereqs: ['css'],
      sections: [
        {
          id: 'js-basics',
          title: 'Learn the basics',
          lessons: [
            {
              id: 'values-functions-scope',
              title: 'Values, functions, and scope',
              minutes: 6,
              screens: [
                {
                  id: 'variables-and-their-types',
                  title: 'Variables and their types',
                  blocks: [
                    { type: 'code', lang: 'js', body: `const name = 'Ada';  // cannot be reassigned
let count = 0;       // can be reassigned
count += 1;

typeof name;      // 'string'
typeof count;     // 'number'
typeof null;      // 'object' (a historic quirk)

const user = { name, langs: ['js'] };
user.langs.push('css'); // fine: const locks the binding, not the value` },
                    { type: 'text', body: 'Use const by default and let when a value must change. Both are block-scoped. Avoid var, which is function-scoped and causes surprising bugs inside loops and blocks.' },
                  ],
                },
                {
                  id: 'functions-are-ordinary-values',
                  title: 'Functions are ordinary values',
                  blocks: [
                    { type: 'code', lang: 'js', body: `const double = (n) => n * 2;
[1, 2, 3].map(double); // [2, 4, 6]

function makeCounter() {
  let count = 0;
  return () => ++count;
}

const next = makeCounter();
next(); // 1
next(); // 2` },
                    { type: 'callout', body: 'A closure is a function that remembers the variables around where it was created, even after that outer function has returned.' },
                  ],
                },
                {
                  id: 'equality-and-truthiness-rules',
                  title: 'Equality and truthiness rules',
                  blocks: [
                    {
                      type: 'compare',
                      left: { title: '== (loose)', points: ['Converts types before comparing', "'0' == 0 is true", 'null == undefined is true', 'Rules are hard to remember'] },
                      right: { title: '=== (strict)', points: ['No type conversion', "'0' === 0 is false", 'null === undefined is false', 'Use it by default'] },
                    },
                    { type: 'text', body: 'In conditions, these values are falsy: false, 0, -0, 0n, empty string, null, undefined, and NaN. Everything else is truthy, including "0", "false", empty arrays, and empty objects.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'js-basics-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "values-functions-scope", "screenId": "variables-and-their-types", "title": "Variables and their types"}, type: 'mc',
                prompt: 'const arr = [1]; arr.push(2); What happens?',
                options: ['arr becomes [1, 2]', 'TypeError: assignment to constant variable', 'arr stays [1]', 'SyntaxError'],
                answer: 0,
                explanation: 'const stops you reassigning the variable, as in arr = [], but the array it points to is still mutable. Object.freeze is what prevents mutation.' },
              { id: 'q2', review: {"lessonId": "values-functions-scope", "screenId": "equality-and-truthiness-rules", "title": "Equality and truthiness rules"}, type: 'tf',
                prompt: "'0' == 0 is true, but '0' === 0 is false.",
                answer: true,
                explanation: 'Loose equality converts the string to a number before comparing. Strict equality checks the types first, and a string is never equal to a number.' },
              { id: 'q3', review: {"lessonId": "values-functions-scope", "screenId": "equality-and-truthiness-rules", "title": "Equality and truthiness rules"}, type: 'mc',
                prompt: 'Which value is truthy?',
                options: ["'0'", '0', "''", 'NaN'],
                answer: 0,
                explanation: "Any non-empty string is truthy, even '0' or 'false'. The number 0, the empty string, and NaN are all on the short list of falsy values." },
              { id: 'q4', review: {"lessonId": "values-functions-scope", "screenId": "variables-and-their-types", "title": "Variables and their types"}, type: 'tf',
                prompt: 'let and const are block-scoped, while var is function-scoped.',
                answer: true,
                explanation: 'A let declared inside an if block does not exist outside it. A var leaks out to the whole enclosing function, a classic source of loop bugs.' },
              { id: 'q5', review: {"lessonId": "values-functions-scope", "screenId": "values-functions-scope-field-case", "title": "Work through the case"}, type: 'mc',
                prompt: 'What does a closure allow a function to do?',
                options: ['Use variables from the scope it was created in, after that scope has returned', 'Be called before it is declared', 'Run on a separate thread', 'Read every variable in every other function'],
                answer: 0,
                explanation: 'makeCounter has returned, yet the arrow function still reads and updates count. Calling functions before their declaration is hoisting, a different concept.' },
            ],
          },
        },
        {
          id: 'js-dom',
          title: 'Learn DOM manipulation',
          lessons: [
            {
              id: 'changing-the-page',
              title: 'Changing the page with JavaScript',
              minutes: 5,
              screens: [
                {
                  id: 'the-dom-is-a-live-tree',
                  title: 'The DOM is a live tree',
                  blocks: [
                    { type: 'text', body: 'The browser turns HTML into a tree of objects called the DOM. JavaScript reads and changes those objects, and the browser re-renders. You are editing the live page, not the HTML file the server sent.' },
                  ],
                },
                {
                  id: 'select-listen-then-update',
                  title: 'Select, listen, then update',
                  blocks: [
                    { type: 'code', lang: 'html', body: `<button id="like">Like</button>
<p id="count">0 likes</p>

<script>
  const button = document.querySelector('#like');
  const output = document.querySelector('#count');
  let likes = 0;

  button.addEventListener('click', () => {
    likes += 1;
    output.textContent = likes + ' likes';
  });
</script>` },
                    { type: 'text', body: 'querySelector takes any CSS selector and returns the first match, or null. addEventListener runs your function whenever the event fires. The script sits after the elements, so they exist when it runs.' },
                  ],
                },
                {
                  id: 'adding-content-without-xss',
                  title: 'Adding content without XSS',
                  blocks: [
                    {
                      type: 'compare',
                      left: { title: 'textContent', points: ['Inserts plain text', 'Tags show up as literal characters', 'Safe for user-provided data'] },
                      right: { title: 'innerHTML', points: ['Parses a string as HTML', 'Can inject elements and attributes', 'Untrusted data here enables XSS attacks'] },
                    },
                    { type: 'code', lang: 'js', body: `const li = document.createElement('li');
li.textContent = 'Buy <b>milk</b>'; // shown literally, never parsed
document.querySelector('ul').append(li);` },
                    { type: 'callout', body: 'Events bubble up from the clicked element through its ancestors. One listener on a parent can handle clicks for every child.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'js-dom-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "changing-the-page", "screenId": "select-listen-then-update", "title": "Select, listen, then update"}, type: 'mc',
                prompt: 'What does document.querySelectorAll(".item") return?',
                options: ['A static NodeList of all matches', 'A live HTMLCollection that updates automatically', 'A regular JavaScript array', 'Only the first matching element'],
                answer: 0,
                explanation: 'querySelectorAll returns a snapshot NodeList; elements added later are not included. getElementsByClassName returns a live HTMLCollection. Neither is a true array, though NodeList has forEach.' },
              { id: 'q2', review: {"lessonId": "changing-the-page", "screenId": "adding-content-without-xss", "title": "Adding content without XSS"}, type: 'tf',
                prompt: 'Setting innerHTML to text typed by a user can open the page to cross-site scripting.',
                answer: true,
                explanation: 'The string is parsed as HTML, so something like <img src=x onerror=...> runs code. Use textContent for untrusted data, or sanitise it first.' },
              { id: 'q3', review: {"lessonId": "changing-the-page", "screenId": "changing-the-page-field-case", "title": "Work through the case"}, type: 'mc',
                prompt: 'Why does event delegation work?',
                options: ['Events bubble from the target up through its ancestors', 'Listeners are copied to child elements automatically', 'The browser batches all events onto the document', 'Only parent elements can receive click events'],
                answer: 0,
                explanation: 'A click on a list item also fires on the ul above it. One listener on the parent can check event.target, which also covers items added later.' },
              { id: 'q4', review: {"lessonId": "changing-the-page", "screenId": "select-listen-then-update", "title": "Select, listen, then update"}, type: 'tf',
                prompt: 'A plain script in the head that calls document.querySelector("#like") will find a button defined later in the body.',
                answer: false,
                explanation: 'The script runs as soon as the parser reaches it, before the body exists, so it returns null. Use defer, place the script at the end of body, or wait for DOMContentLoaded.' },
              { id: 'q5', review: {"lessonId": "changing-the-page", "screenId": "select-listen-then-update", "title": "Select, listen, then update"}, type: 'mc',
                prompt: 'What does event.preventDefault() do in a form\'s submit handler?',
                options: ['Stops the browser\'s default submission and page navigation', 'Stops the event from bubbling to parent elements', 'Removes the event listener', 'Clears every field in the form'],
                answer: 0,
                explanation: 'It cancels the built-in action so your JavaScript can send the data with fetch instead. Stopping bubbling is a separate method, stopPropagation().' },
            ],
          },
        },
        {
          id: 'js-fetch',
          title: 'Fetch API and Ajax (XHR)',
          lessons: [
            {
              id: 'talking-to-servers',
              title: 'Talking to servers',
              minutes: 6,
              screens: [
                {
                  id: 'network-requests-are-asynchronous',
                  title: 'Network requests are asynchronous',
                  blocks: [
                    { type: 'text', body: 'Network requests take time, and JavaScript runs on the page\'s main thread. Instead of freezing the page, fetch returns a Promise right away. await pauses only the surrounding async function; the page keeps responding.' },
                    {
                      type: 'compare',
                      left: { title: 'XMLHttpRequest (XHR)', points: ['The original Ajax API', 'Event and callback based', 'Verbose to set up', 'Built-in upload progress events'] },
                      right: { title: 'fetch', points: ['Modern replacement', 'Promise based, works with async/await', 'Concise request options', 'Streams response bodies'] },
                    },
                  ],
                },
                {
                  id: 'fetching-json-and-checking-errors',
                  title: 'Fetching JSON and checking errors',
                  blocks: [
                    { type: 'code', lang: 'js', body: `async function loadUser(id) {
  const res = await fetch('https://jsonplaceholder.typicode.com/users/' + id);
  if (!res.ok) {
    throw new Error('HTTP ' + res.status);
  }
  return res.json();
}

loadUser(1)
  .then((user) => console.log(user.name))
  .catch((err) => console.error(err));` },
                    { type: 'callout', body: 'fetch rejects only on network failure. A 404 or 500 still resolves, so always check res.ok.' },
                  ],
                },
                {
                  id: 'sending-json-to-servers',
                  title: 'Sending JSON to servers',
                  blocks: [
                    { type: 'code', lang: 'js', body: `async function addTodo(title) {
  const res = await fetch('/api/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, done: false }),
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}` },
                    { type: 'text', body: 'fetch does not serialise objects for you, so convert them with JSON.stringify and set the Content-Type header. Requests to another origin also need the server to allow it with CORS headers.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'js-fetch-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "talking-to-servers", "screenId": "fetching-json-and-checking-errors", "title": "Fetching JSON and checking errors"}, type: 'mc',
                prompt: 'fetch() requests a URL that returns 404. What happens to the promise?',
                options: ['It resolves with a response whose ok is false', 'It rejects with an error', 'It resolves with null', 'It throws synchronously'],
                answer: 0,
                explanation: 'From fetch\'s point of view the request succeeded: a server answered. It rejects only when no response arrives, like a network failure or CORS block. Checking res.ok is your job.' },
              { id: 'q2', review: {"lessonId": "talking-to-servers", "screenId": "network-requests-are-asynchronous", "title": "Network requests are asynchronous"}, type: 'tf',
                prompt: 'await freezes the whole browser tab until the request finishes.',
                answer: false,
                explanation: 'await suspends only the async function it is in. The event loop keeps handling clicks, rendering, and other code, then resumes the function when the promise settles.' },
              { id: 'q3', review: {"lessonId": "talking-to-servers", "screenId": "sending-json-to-servers", "title": "Sending JSON to servers"}, type: 'mc',
                prompt: 'Why wrap the body in JSON.stringify when POSTing JSON with fetch?',
                options: ['fetch does not serialise plain objects; they would be sent as "[object Object]"', 'fetch only allows string bodies on GET requests', 'It encrypts the request body', 'It compresses the data before sending'],
                answer: 0,
                explanation: 'A plain object passed as body is converted with toString(), which produces "[object Object]". JSON.stringify produces the text the server expects. GET requests cannot have a body at all.' },
              { id: 'q4', review: {"lessonId": "talking-to-servers", "screenId": "fetching-json-and-checking-errors", "title": "Fetching JSON and checking errors"}, type: 'tf',
                prompt: 'response.json() returns a Promise rather than the parsed data directly.',
                answer: true,
                explanation: 'The body may still be streaming in when the headers arrive. json() reads it to the end and parses it, so you need to await it too.' },
              { id: 'q5', review: {"lessonId": "talking-to-servers", "screenId": "sending-json-to-servers", "title": "Sending JSON to servers"}, type: 'mc',
                prompt: 'A page on https://app.example fetches https://api.other.example, and the browser blocks reading the response. What is the likely cause?',
                options: ['The API does not send CORS headers allowing app.example', 'fetch cannot make requests to other domains', 'Both sites must share the same TLS certificate', 'The browser requires XHR for cross-origin requests'],
                answer: 0,
                explanation: 'Browsers allow cross-origin requests but only expose the response if the server opts in with Access-Control-Allow-Origin. XHR is bound by exactly the same rules.' },
            ],
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────
    // Node 5 — Version Control
    // ─────────────────────────────────────────────────────────────
    {
      id: 'version-control',
      title: 'Version control',
      prereqs: ['javascript'],
      sections: [
        {
          id: 'version-control-git',
          title: 'Git',
          lessons: [
            {
              id: 'snapshots-and-branches',
              title: 'Snapshots, commits, and branches',
              minutes: 6,
              screens: [
                {
                  id: 'why-use-version-control',
                  title: 'Why use version control',
                  blocks: [
                    { type: 'text', body: 'Version control records the history of your project so you can see what changed, when, and why, undo mistakes, and work in parallel with others. Git is a distributed system: every clone holds the full history.' },
                    { type: 'callout', body: 'Each Git commit is a snapshot of the whole project. A branch is just a movable pointer to one commit.' },
                  ],
                },
                {
                  id: 'three-places-changes-live',
                  title: 'Three places changes live',
                  blocks: [
                    {
                      type: 'steps',
                      items: [
                        { title: 'Working directory', body: 'The files you edit. Git notices changes but records nothing yet.' },
                        { title: 'Staging area', body: 'git add chooses exactly which changes go into the next commit.' },
                        { title: 'Repository', body: 'git commit saves the staged snapshot with a message, an author, and a link to its parent commit.' },
                      ],
                    },
                  ],
                },
                {
                  id: 'an-everyday-git-workflow',
                  title: 'An everyday Git workflow',
                  blocks: [
                    { type: 'code', lang: 'bash', body: `git init
git add index.html
git commit -m "Add homepage"

git switch -c feature/nav     # create and move to a branch
# ...edit files, add, commit...

git switch main
git merge feature/nav
git log --oneline --graph` },
                    {
                      type: 'compare',
                      left: { title: 'git merge', points: ['Joins two histories with a merge commit', 'Keeps history exactly as it happened', 'Safe on shared branches'] },
                      right: { title: 'git rebase', points: ['Replays your commits on top of another branch', 'Produces a straight, linear history', 'Rewrites commit hashes; avoid on shared branches'] },
                    },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'version-control-git-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "snapshots-and-branches", "screenId": "an-everyday-git-workflow", "title": "An everyday Git workflow"}, type: 'mc',
                prompt: 'What is a Git branch?',
                options: ['A lightweight, movable pointer to a commit', 'A full copy of every project file', 'A separate repository on the server', 'A folder inside the .git directory holding changed files'],
                answer: 0,
                explanation: 'A branch is a tiny file containing a commit hash. Each new commit moves the pointer forward, which is why branching in Git is instant and cheap.' },
              { id: 'q2', review: {"lessonId": "snapshots-and-branches", "screenId": "three-places-changes-live", "title": "Three places changes live"}, type: 'tf',
                prompt: 'Running git commit with no flags includes every modified file in your working directory.',
                answer: false,
                explanation: 'Only staged changes are committed. You choose them with git add; the -a flag stages modified tracked files automatically.' },
              { id: 'q3', review: {"lessonId": "snapshots-and-branches", "screenId": "three-places-changes-live", "title": "Three places changes live"}, type: 'mc',
                prompt: 'How does Git model each commit?',
                options: ['As a snapshot of the whole project', 'As a list of line-by-line diffs from the previous commit', 'As just the names of the files that changed', 'As an archive uploaded to a server'],
                answer: 0,
                explanation: 'A commit points to a full tree of files. Unchanged files are reused rather than copied, and storage may be compressed internally, but conceptually every commit is complete.' },
              { id: 'q4', review: {"lessonId": "snapshots-and-branches", "screenId": "why-use-version-control", "title": "Why use version control"}, type: 'tf',
                prompt: 'Git and GitHub are the same thing.',
                answer: false,
                explanation: 'Git is the version control tool that runs on your machine. GitHub is a hosting service for Git repositories, adding pull requests and collaboration features.' },
              { id: 'q5', review: {"lessonId": "snapshots-and-branches", "screenId": "an-everyday-git-workflow", "title": "An everyday Git workflow"}, type: 'mc',
                prompt: 'Why is rebasing a branch others have already pulled risky?',
                options: ['It rewrites commits with new hashes, so histories diverge', 'It deletes the remote branch', 'It merges unrelated projects together', 'It cannot be undone'],
                answer: 0,
                explanation: 'Rebased commits are new objects. Teammates still have the old ones, so their next pull produces duplicates and conflicts. A rebase can be undone locally through the reflog.' },
            ],
          },
        },
      ],
    },

    {
      id: 'vcs-hosting',
      title: 'VCS hosting',
      prereqs: ['version-control'],
      sections: [
        { id: 'vcs-hosting-github', title: 'GitHub', lessons: [{ id: 'vcs-hosting-github-lesson', title: 'GitHub', minutes: 5, screens: [] }], quiz: { id: 'vcs-hosting-github-quiz', questions: [] } },
        { id: 'vcs-hosting-gitlab', title: 'GitLab', lessons: [{ id: 'vcs-hosting-gitlab-lesson', title: 'GitLab', minutes: 5, screens: [] }], quiz: { id: 'vcs-hosting-gitlab-quiz', questions: [] } },
      ],
    },
    {
      id: 'package-managers',
      title: 'Package managers',
      prereqs: ['javascript'],
      sections: [
        { id: 'package-managers-npm', title: 'npm', lessons: [{ id: 'package-managers-npm-lesson', title: 'npm', minutes: 5, screens: [] }], quiz: { id: 'package-managers-npm-quiz', questions: [] } },
        { id: 'package-managers-yarn', title: 'yarn', lessons: [{ id: 'package-managers-yarn-lesson', title: 'yarn', minutes: 5, screens: [] }], quiz: { id: 'package-managers-yarn-quiz', questions: [] } },
        { id: 'package-managers-pnpm', title: 'pnpm', lessons: [{ id: 'package-managers-pnpm-lesson', title: 'pnpm', minutes: 5, screens: [] }], quiz: { id: 'package-managers-pnpm-quiz', questions: [] } },
        { id: 'package-managers-bun', title: 'Bun', lessons: [{ id: 'package-managers-bun-lesson', title: 'Bun', minutes: 5, screens: [] }], quiz: { id: 'package-managers-bun-quiz', questions: [] } },
      ],
    },
    {
      id: 'type-checkers',
      title: 'Type checkers',
      prereqs: ['javascript'],
      sections: [
        { id: 'type-checkers-intro', title: 'Type checkers', lessons: [{ id: 'type-checkers-lesson', title: 'Type checkers', minutes: 5, screens: [] }], quiz: { id: 'type-checkers-quiz', questions: [] } },
      ],
    },
    {
      id: 'module-bundlers',
      title: 'Module bundlers',
      prereqs: ['package-managers'],
      sections: [
        { id: 'bundlers-vite', title: 'Vite', lessons: [{ id: 'bundlers-vite-lesson', title: 'Vite', minutes: 5, screens: [] }], quiz: { id: 'bundlers-vite-quiz', questions: [] } },
        { id: 'bundlers-swc', title: 'SWC', lessons: [{ id: 'bundlers-swc-lesson', title: 'SWC', minutes: 5, screens: [] }], quiz: { id: 'bundlers-swc-quiz', questions: [] } },
        { id: 'bundlers-esbuild', title: 'esbuild', lessons: [{ id: 'bundlers-esbuild-lesson', title: 'esbuild', minutes: 5, screens: [] }], quiz: { id: 'bundlers-esbuild-quiz', questions: [] } },
        { id: 'bundlers-rollup', title: 'Rollup', lessons: [{ id: 'bundlers-rollup-lesson', title: 'Rollup', minutes: 5, screens: [] }], quiz: { id: 'bundlers-rollup-quiz', questions: [] } },
        { id: 'bundlers-rolldown', title: 'Rolldown', lessons: [{ id: 'bundlers-rolldown-lesson', title: 'Rolldown', minutes: 5, screens: [] }], quiz: { id: 'bundlers-rolldown-quiz', questions: [] } },
        { id: 'bundlers-parcel', title: 'Parcel', lessons: [{ id: 'bundlers-parcel-lesson', title: 'Parcel', minutes: 5, screens: [] }], quiz: { id: 'bundlers-parcel-quiz', questions: [] } },
      ],
    },
    {
      id: 'linters-formatters',
      title: 'Linters and formatters',
      prereqs: ['package-managers'],
      sections: [
        { id: 'linters-biome', title: 'Biome', lessons: [{ id: 'linters-biome-lesson', title: 'Biome', minutes: 5, screens: [] }], quiz: { id: 'linters-biome-quiz', questions: [] } },
        { id: 'linters-prettier', title: 'Prettier', lessons: [{ id: 'linters-prettier-lesson', title: 'Prettier', minutes: 5, screens: [] }], quiz: { id: 'linters-prettier-quiz', questions: [] } },
        { id: 'linters-eslint', title: 'ESLint', lessons: [{ id: 'linters-eslint-lesson', title: 'ESLint', minutes: 5, screens: [] }], quiz: { id: 'linters-eslint-quiz', questions: [] } },
      ],
    },
    {
      id: 'css-frameworks',
      title: 'CSS frameworks',
      prereqs: ['css', 'package-managers'],
      sections: [
        { id: 'css-frameworks-tailwind', title: 'Tailwind', lessons: [{ id: 'css-frameworks-tailwind-lesson', title: 'Tailwind', minutes: 5, screens: [] }], quiz: { id: 'css-frameworks-tailwind-quiz', questions: [] } },
      ],
    },
    {
      id: 'learn-a-framework',
      title: 'Learn a framework',
      prereqs: ['javascript', 'package-managers'],
      sections: [
        { id: 'framework-react', title: 'React', lessons: [{ id: 'framework-react-lesson', title: 'React', minutes: 5, screens: [] }], quiz: { id: 'framework-react-quiz', questions: [] } },
        { id: 'framework-vue', title: 'Vue.js', lessons: [{ id: 'framework-vue-lesson', title: 'Vue.js', minutes: 5, screens: [] }], quiz: { id: 'framework-vue-quiz', questions: [] } },
        { id: 'framework-angular', title: 'Angular', lessons: [{ id: 'framework-angular-lesson', title: 'Angular', minutes: 5, screens: [] }], quiz: { id: 'framework-angular-quiz', questions: [] } },
        { id: 'framework-svelte', title: 'Svelte', lessons: [{ id: 'framework-svelte-lesson', title: 'Svelte', minutes: 5, screens: [] }], quiz: { id: 'framework-svelte-quiz', questions: [] } },
        { id: 'framework-solid', title: 'Solid JS', lessons: [{ id: 'framework-solid-lesson', title: 'Solid JS', minutes: 5, screens: [] }], quiz: { id: 'framework-solid-quiz', questions: [] } },
      ],
    },
    {
      id: 'design-systems',
      title: 'Design systems',
      prereqs: ['css-frameworks'],
      sections: [
        {
          id: 'design-systems-foundations',
          title: 'What is a design system?',
          lessons: [
            {
              id: 'more-than-a-library',
              title: 'More than a component library',
              minutes: 5,
              screens: [
                {
                  id: 'what-a-design-system-contains',
                  title: 'What a design system contains',
                  blocks: [
                    { type: 'text', body: 'A design system is the shared set of decisions, components, and guidelines that lets many people build consistent interfaces. It covers foundations like colour, type, and spacing; reusable components; documentation; and the process for changing all of it.' },
                    { type: 'callout', body: 'A design system is a product. Its users are the designers and developers who build with it.' },
                  ],
                },
                {
                  id: 'component-library-versus-design-system',
                  title: 'Component library versus design system',
                  blocks: [
                    {
                      type: 'compare',
                      left: { title: 'Component library', points: ['Reusable coded UI pieces', 'Answers "how do I build this?"', 'Lives in one codebase', 'Can exist without any guidelines'] },
                      right: { title: 'Design system', points: ['Library plus tokens, guidelines, and design files', 'Also answers "when and why should I use this?"', 'Shared by design and engineering', 'Has owners and a process for change'] },
                    },
                  ],
                },
                {
                  id: 'why-teams-invest-in-one',
                  title: 'Why teams invest in one',
                  blocks: [
                    { type: 'text', body: 'Teams stop rebuilding the same button. Fix accessibility or a brand colour once and every product picks it up on the next update. The cost is real too: a system needs owners, maintenance, and buy-in, or it drifts out of date and teams route around it.' },
                    { type: 'callout', body: 'Extract a system from patterns you already repeat. Designing one in a vacuum produces components nobody needs.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'design-systems-foundations-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "more-than-a-library", "screenId": "what-a-design-system-contains", "title": "What a design system contains"}, type: 'mc',
                prompt: 'Which best describes a design system?',
                options: ['Shared decisions, components, guidelines, and a process for evolving them', 'A design file containing every screen of the product', 'A CSS framework such as Bootstrap', 'A brand guide covering logo and colour usage'],
                answer: 0,
                explanation: 'Each distractor is one ingredient at most. A system combines foundations, components, and documentation with ownership and a way to change them, so it keeps working as products grow.' },
              { id: 'q2', review: {"lessonId": "more-than-a-library", "screenId": "component-library-versus-design-system", "title": "Component library versus design system"}, type: 'tf',
                prompt: 'A component library on its own is a complete design system.',
                answer: false,
                explanation: 'A library tells you how to build a component, not when to use it. Without tokens, guidelines, and governance, teams use the same pieces inconsistently.' },
              { id: 'q3', review: {"lessonId": "more-than-a-library", "screenId": "why-teams-invest-in-one", "title": "Why teams invest in one"}, type: 'mc',
                prompt: 'A focus-style bug is fixed in the design system\'s Button. What is the main benefit?',
                options: ['Every product using the Button gets the fix when it updates', 'Designers no longer need to test for accessibility', 'Screen readers give system components priority', 'Products no longer need semantic HTML'],
                answer: 0,
                explanation: 'Centralising the component means one fix spreads everywhere it is used. Testing and semantic HTML are still needed for everything the system does not cover.' },
              { id: 'q4', review: {"lessonId": "more-than-a-library", "screenId": "what-a-design-system-contains", "title": "What a design system contains"}, type: 'tf',
                prompt: 'A design system needs ongoing ownership and maintenance to stay useful.',
                answer: true,
                explanation: 'Products and brands change. An unowned system goes stale, and teams start building their own versions instead, which brings back the inconsistency it was meant to remove.' },
              { id: 'q5', review: {"lessonId": "more-than-a-library", "screenId": "why-teams-invest-in-one", "title": "Why teams invest in one"}, type: 'mc',
                prompt: 'When is a good time to start a design system?',
                options: ['When the same patterns are being rebuilt inconsistently across screens or teams', 'Before the first screen of the product is designed', 'Only once the company has over a hundred engineers', 'Only after a full redesign has shipped'],
                answer: 0,
                explanation: 'Repetition and inconsistency are the signal that shared components will pay off. Starting before any product exists means guessing which components are needed.' },
            ],
          },
        },
        {
          id: 'design-systems-tokens',
          title: 'Design tokens',
          lessons: [
            {
              id: 'decisions-as-data',
              title: 'Design decisions stored as data',
              minutes: 5,
              screens: [
                {
                  id: 'what-a-design-token-is',
                  title: 'What a design token is',
                  blocks: [
                    { type: 'text', body: 'A design token is a named value for a design decision: a colour, a spacing step, a font size, a radius, an animation duration. Design files and code refer to the name, not the raw value, so changing the token updates everything that uses it.' },
                    { type: 'callout', body: 'Tokens are the single source of truth that keeps design tools, web, iOS, and Android in sync.' },
                  ],
                },
                {
                  id: 'primitive-tokens-and-semantic-tokens',
                  title: 'Primitive tokens and semantic tokens',
                  blocks: [
                    {
                      type: 'compare',
                      left: { title: 'Primitive tokens', points: ['The raw palette and scales', 'Named for what they are: blue-600', 'Carry no usage intent', 'Rarely change'] },
                      right: { title: 'Semantic tokens', points: ['Point at primitives', 'Named for what they do: color-action', 'Components use these', 'Remapped for themes and dark mode'] },
                    },
                    { type: 'text', body: 'Spacing and type use scales, such as 4, 8, 12, 16, 24, 32. A short list of allowed steps creates visual rhythm and saves people from debating 13px versus 14px.' },
                  ],
                },
                {
                  id: 'tokens-as-css-custom-properties',
                  title: 'Tokens as CSS custom properties',
                  blocks: [
                    { type: 'code', lang: 'css', body: `:root {
  --blue-600: #2563eb;
  --gray-50: #f9fafb;
  --gray-900: #111827;

  --color-bg: var(--gray-50);
  --color-text: var(--gray-900);
  --color-action: var(--blue-600);
}
[data-theme="dark"] {
  --color-bg: var(--gray-900);
  --color-text: var(--gray-50);
}
body { background: var(--color-bg); color: var(--color-text); }` },
                    { type: 'text', body: 'Components only read semantic tokens, so dark mode is just remapping them. Teams often keep tokens in JSON and generate CSS, iOS, and Android outputs with a tool like Style Dictionary. A W3C community group is standardising the JSON format.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'design-systems-tokens-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "decisions-as-data", "screenId": "what-a-design-token-is", "title": "What a design token is"}, type: 'mc',
                prompt: 'What is a design token?',
                options: ['A named, platform-neutral value that represents a design decision', 'A reusable UI component', 'An access token for a design tool\'s API', 'A CSS utility class that applies one style'],
                answer: 0,
                explanation: 'A token is data, such as color-action = #2563eb, that can be turned into CSS variables, Swift constants, or design tool styles. Components and utility classes consume tokens.' },
              { id: 'q2', review: {"lessonId": "decisions-as-data", "screenId": "primitive-tokens-and-semantic-tokens", "title": "Primitive tokens and semantic tokens"}, type: 'tf',
                prompt: 'Components should reference primitive tokens like blue-600 directly.',
                answer: false,
                explanation: 'If a button uses blue-600, a theme cannot change it without editing the component. Referencing color-action lets each theme map that role to a different primitive.' },
              { id: 'q3', review: {"lessonId": "decisions-as-data", "screenId": "primitive-tokens-and-semantic-tokens", "title": "Primitive tokens and semantic tokens"}, type: 'mc',
                prompt: 'With semantic tokens in place, how is dark mode usually implemented?',
                options: ['Reassign the semantic tokens to different primitives under a theme selector', 'Duplicate every component with a dark version', 'Override each component\'s colours with !important', 'Change the values of the primitive tokens'],
                answer: 0,
                explanation: 'Only the mapping changes: color-bg points at gray-900 instead of gray-50. Changing primitives would make blue-600 no longer mean blue, breaking anything that uses it on purpose.' },
              { id: 'q4', review: {"lessonId": "decisions-as-data", "screenId": "tokens-as-css-custom-properties", "title": "Tokens as CSS custom properties"}, type: 'tf',
                prompt: 'A custom property defined on :root can be redefined on a descendant to change it for that subtree only.',
                answer: true,
                explanation: 'Custom properties inherit like other inherited properties. Setting --color-bg on [data-theme="dark"] affects that element and its descendants, which is what makes scoped theming work.' },
              { id: 'q5', review: {"lessonId": "decisions-as-data", "screenId": "what-a-design-token-is", "title": "What a design token is"}, type: 'mc',
                prompt: 'Why use a spacing scale such as 4, 8, 12, 16, 24, 32 instead of any value?',
                options: ['A limited set of steps gives consistent rhythm and faster decisions', 'Browsers render multiples of 4 faster', 'Responsive layouts require multiples of 4', 'CSS rejects arbitrary pixel values'],
                answer: 0,
                explanation: 'The benefit is consistency for people, not performance for machines. CSS accepts any length; the scale is a deliberate constraint the team agrees on.' },
            ],
          },
        },
        {
          id: 'design-systems-components',
          title: 'Components and documentation',
          lessons: [
            {
              id: 'components-people-adopt',
              title: 'Building components people adopt',
              minutes: 6,
              screens: [
                {
                  id: 'a-constrained-accessible-component',
                  title: 'A constrained, accessible component',
                  blocks: [
                    { type: 'code', lang: 'html', body: `<style>
  .btn {
    font: inherit;
    border: 0;
    border-radius: var(--radius-md, 6px);
    padding: var(--space-2, 0.5rem) var(--space-4, 1rem);
  }
  .btn--primary { background: var(--color-action, #2563eb); color: #fff; }
  .btn--secondary { background: transparent; box-shadow: inset 0 0 0 1px currentColor; }
  .btn:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
</style>

<button class="btn btn--primary">Save</button>
<button class="btn btn--secondary">Cancel</button>` },
                    { type: 'text', body: 'Good components offer a few named variants built from tokens, not unlimited styling options. They are accessible by default: a real button element and a visible focus style, so every team gets them without thinking about it.' },
                  ],
                },
                {
                  id: 'small-pieces-compose-into-patterns',
                  title: 'Small pieces compose into patterns',
                  blocks: [
                    {
                      type: 'steps',
                      items: [
                        { title: 'Atoms', body: 'The smallest elements: a button, an input, a label.' },
                        { title: 'Molecules', body: 'A few atoms working together, like a search field made of a label, an input, and a button.' },
                        { title: 'Organisms', body: 'Larger sections built from molecules, like a site header with logo, navigation, and search.' },
                        { title: 'Templates and pages', body: 'Organisms arranged into layouts, then filled with real content.' },
                      ],
                    },
                    { type: 'text', body: 'This model, called atomic design, comes from Brad Frost. You do not need its exact names, but the idea holds: build small, well-tested parts and compose them rather than designing every screen from scratch.' },
                  ],
                },
                {
                  id: 'documentation-and-change-process',
                  title: 'Documentation and change process',
                  blocks: [
                    { type: 'text', body: 'Every component needs docs: when to use it and when not to, its variants, accessibility notes, and live examples. Tools like Storybook show components in isolation. Publish the library as a versioned package, using semantic versioning so breaking changes only land in major releases.' },
                    { type: 'callout', body: 'A system survives when teams can propose changes to it. If forking is the only option, teams will fork.' },
                  ],
                },
              ],
            },
          ],
          quiz: {
            id: 'design-systems-components-quiz',
            questions: [
              { id: 'q1', review: {"lessonId": "components-people-adopt", "screenId": "a-constrained-accessible-component", "title": "A constrained, accessible component"}, type: 'mc',
                prompt: 'Why give a Button a few named variants instead of accepting any colour as a prop?',
                options: ['Constraints keep the UI consistent and keep decisions in one place', 'Fewer props make the component render faster', 'CSS cannot apply colours passed in at runtime', 'Accessibility standards forbid custom colours'],
                answer: 0,
                explanation: 'With free-form colours, every team picks its own blue and contrast checks are lost. Named variants encode approved, tested decisions. Performance and CSS capability are not the issue.' },
              { id: 'q2', review: {"lessonId": "components-people-adopt", "screenId": "small-pieces-compose-into-patterns", "title": "Small pieces compose into patterns"}, type: 'tf',
                prompt: 'In atomic design, a search field made of a label, an input, and a button is a molecule.',
                answer: true,
                explanation: 'Atoms are single elements; a molecule is a small group of atoms working as one unit. A header containing that search field would be an organism.' },
              { id: 'q3', review: {"lessonId": "components-people-adopt", "screenId": "a-constrained-accessible-component", "title": "A constrained, accessible component"}, type: 'mc',
                prompt: 'A component library at version 2.3.1 removes a prop that teams depend on. What should the next version be under semantic versioning?',
                options: ['3.0.0', '2.4.0', '2.3.2', '2.3.1-breaking'],
                answer: 0,
                explanation: 'Removing something consumers rely on is a breaking change, which requires a major bump. Minor versions add features compatibly; patch versions fix bugs.' },
              { id: 'q4', review: {"lessonId": "components-people-adopt", "screenId": "documentation-and-change-process", "title": "Documentation and change process"}, type: 'tf',
                prompt: 'Storybook is used to build and document components in isolation from the main application.',
                answer: true,
                explanation: 'Each component state is rendered as a story, so you can see variants, edge cases, and docs without running the whole app or navigating to the right screen.' },
              { id: 'q5', review: {"lessonId": "components-people-adopt", "screenId": "documentation-and-change-process", "title": "Documentation and change process"}, type: 'mc',
                prompt: 'A product team needs a button that the system does not support yet. What is the healthiest response?',
                options: ['Propose a new variant through the system\'s contribution process', 'Copy the component into their app and edit it', 'Override its styles with !important in their app', 'Skip the design system on that screen'],
                answer: 0,
                explanation: 'Copies and overrides solve today\'s problem but drift from future fixes and fragment the UI. Contributing back means the next team with the same need gets it for free.' },
            ],
          },
        },
      ],
    },
    {
      id: 'web-components',
      title: 'Web components',
      prereqs: ['javascript'],
      sections: [
        { id: 'web-components-templates', title: 'HTML templates', lessons: [{ id: 'web-components-templates-lesson', title: 'HTML templates', minutes: 5, screens: [] }], quiz: { id: 'web-components-templates-quiz', questions: [] } },
        { id: 'web-components-custom-elements', title: 'Custom elements', lessons: [{ id: 'web-components-custom-elements-lesson', title: 'Custom elements', minutes: 5, screens: [] }], quiz: { id: 'web-components-custom-elements-quiz', questions: [] } },
        { id: 'web-components-shadow-dom', title: 'Shadow DOM', lessons: [{ id: 'web-components-shadow-dom-lesson', title: 'Shadow DOM', minutes: 5, screens: [] }], quiz: { id: 'web-components-shadow-dom-quiz', questions: [] } },
      ],
    },
    {
      id: 'web-apis',
      title: 'Web APIs',
      prereqs: ['javascript'],
      sections: [
        { id: 'web-apis-intro', title: 'Web APIs', lessons: [{ id: 'web-apis-lesson', title: 'Web APIs', minutes: 5, screens: [] }], quiz: { id: 'web-apis-quiz', questions: [] } },
      ],
    },
    {
      id: 'auth-strategies',
      title: 'Auth strategies',
      prereqs: ['learn-a-framework'],
      sections: [
        { id: 'auth-strategies-intro', title: 'Auth strategies', lessons: [{ id: 'auth-strategies-lesson', title: 'Auth strategies', minutes: 5, screens: [] }], quiz: { id: 'auth-strategies-quiz', questions: [] } },
      ],
    },
    {
      id: 'web-security',
      title: 'Web security',
      prereqs: ['javascript'],
      sections: [
        { id: 'web-security-cors', title: 'CORS', lessons: [{ id: 'web-security-cors-lesson', title: 'CORS', minutes: 5, screens: [] }], quiz: { id: 'web-security-cors-quiz', questions: [] } },
        { id: 'web-security-https', title: 'HTTPS', lessons: [{ id: 'web-security-https-lesson', title: 'HTTPS', minutes: 5, screens: [] }], quiz: { id: 'web-security-https-quiz', questions: [] } },
        { id: 'web-security-csp', title: 'CSP', lessons: [{ id: 'web-security-csp-lesson', title: 'CSP', minutes: 5, screens: [] }], quiz: { id: 'web-security-csp-quiz', questions: [] } },
        { id: 'web-security-owasp', title: 'OWASP risks', lessons: [{ id: 'web-security-owasp-lesson', title: 'OWASP risks', minutes: 5, screens: [] }], quiz: { id: 'web-security-owasp-quiz', questions: [] } },
      ],
    },
    {
      id: 'testing',
      title: 'Testing',
      prereqs: ['learn-a-framework'],
      sections: [
        { id: 'testing-vitest', title: 'Vitest', lessons: [{ id: 'testing-vitest-lesson', title: 'Vitest', minutes: 5, screens: [] }], quiz: { id: 'testing-vitest-quiz', questions: [] } },
        { id: 'testing-playwright', title: 'Playwright', lessons: [{ id: 'testing-playwright-lesson', title: 'Playwright', minutes: 5, screens: [] }], quiz: { id: 'testing-playwright-quiz', questions: [] } },
        { id: 'testing-cypress', title: 'Cypress', lessons: [{ id: 'testing-cypress-lesson', title: 'Cypress', minutes: 5, screens: [] }], quiz: { id: 'testing-cypress-quiz', questions: [] } },
        { id: 'testing-jest', title: 'Jest', lessons: [{ id: 'testing-jest-lesson', title: 'Jest', minutes: 5, screens: [] }], quiz: { id: 'testing-jest-quiz', questions: [] } },
      ],
    },
    {
      id: 'graphql',
      title: 'GraphQL',
      prereqs: ['javascript'],
      sections: [
        { id: 'graphql-apollo', title: 'Apollo', lessons: [{ id: 'graphql-apollo-lesson', title: 'Apollo', minutes: 5, screens: [] }], quiz: { id: 'graphql-apollo-quiz', questions: [] } },
        { id: 'graphql-relay', title: 'Relay Modern', lessons: [{ id: 'graphql-relay-lesson', title: 'Relay Modern', minutes: 5, screens: [] }], quiz: { id: 'graphql-relay-quiz', questions: [] } },
      ],
    },
    {
      id: 'ssr',
      title: 'Server-side rendering',
      prereqs: ['learn-a-framework'],
      sections: [
        { id: 'ssr-nextjs', title: 'Next.js', lessons: [{ id: 'ssr-nextjs-lesson', title: 'Next.js', minutes: 5, screens: [] }], quiz: { id: 'ssr-nextjs-quiz', questions: [] } },
        { id: 'ssr-tanstack-start', title: 'Tanstack Start', lessons: [{ id: 'ssr-tanstack-start-lesson', title: 'Tanstack Start', minutes: 5, screens: [] }], quiz: { id: 'ssr-tanstack-start-quiz', questions: [] } },
        { id: 'ssr-react-router', title: 'react-router', lessons: [{ id: 'ssr-react-router-lesson', title: 'react-router', minutes: 5, screens: [] }], quiz: { id: 'ssr-react-router-quiz', questions: [] } },
        { id: 'ssr-astro', title: 'Astro', lessons: [{ id: 'ssr-astro-lesson', title: 'Astro', minutes: 5, screens: [] }], quiz: { id: 'ssr-astro-quiz', questions: [] } },
        { id: 'ssr-nuxt', title: 'Nuxt.js', lessons: [{ id: 'ssr-nuxt-lesson', title: 'Nuxt.js', minutes: 5, screens: [] }], quiz: { id: 'ssr-nuxt-quiz', questions: [] } },
        { id: 'ssr-sveltekit', title: 'SvelteKit', lessons: [{ id: 'ssr-sveltekit-lesson', title: 'SvelteKit', minutes: 5, screens: [] }], quiz: { id: 'ssr-sveltekit-quiz', questions: [] } },
        { id: 'ssr-angular', title: 'Angular', lessons: [{ id: 'ssr-angular-lesson', title: 'Angular', minutes: 5, screens: [] }], quiz: { id: 'ssr-angular-quiz', questions: [] } },
      ],
    },
    {
      id: 'ssg',
      title: 'Static site generators',
      prereqs: ['learn-a-framework'],
      sections: [
        { id: 'ssg-astro', title: 'Astro', lessons: [{ id: 'ssg-astro-lesson', title: 'Astro', minutes: 5, screens: [] }], quiz: { id: 'ssg-astro-quiz', questions: [] } },
        { id: 'ssg-nextjs', title: 'Next.js', lessons: [{ id: 'ssg-nextjs-lesson', title: 'Next.js', minutes: 5, screens: [] }], quiz: { id: 'ssg-nextjs-quiz', questions: [] } },
        { id: 'ssg-vuepress', title: 'Vuepress', lessons: [{ id: 'ssg-vuepress-lesson', title: 'Vuepress', minutes: 5, screens: [] }], quiz: { id: 'ssg-vuepress-quiz', questions: [] } },
        { id: 'ssg-eleventy', title: 'Eleventy', lessons: [{ id: 'ssg-eleventy-lesson', title: 'Eleventy', minutes: 5, screens: [] }], quiz: { id: 'ssg-eleventy-quiz', questions: [] } },
        { id: 'ssg-nuxt', title: 'Nuxt.js', lessons: [{ id: 'ssg-nuxt-lesson', title: 'Nuxt.js', minutes: 5, screens: [] }], quiz: { id: 'ssg-nuxt-quiz', questions: [] } },
      ],
    },
    // ─────────────────────────────────────────────────────────────
    // Design systems — the roadmap.sh node has no sub-topics; sections
    // split it into foundations, tokens, and components.
    // ─────────────────────────────────────────────────────────────
    {
      id: 'deployment',
      title: 'Deployment',
      prereqs: ['vcs-hosting', 'module-bundlers'],
      sections: [
        { id: 'deployment-github-pages', title: 'GitHub Pages', lessons: [{ id: 'deployment-github-pages-lesson', title: 'GitHub Pages', minutes: 5, screens: [] }], quiz: { id: 'deployment-github-pages-quiz', questions: [] } },
        { id: 'deployment-vercel', title: 'Vercel', lessons: [{ id: 'deployment-vercel-lesson', title: 'Vercel', minutes: 5, screens: [] }], quiz: { id: 'deployment-vercel-quiz', questions: [] } },
        { id: 'deployment-netlify', title: 'Netlify', lessons: [{ id: 'deployment-netlify-lesson', title: 'Netlify', minutes: 5, screens: [] }], quiz: { id: 'deployment-netlify-quiz', questions: [] } },
        { id: 'deployment-cloudflare', title: 'Cloudflare', lessons: [{ id: 'deployment-cloudflare-lesson', title: 'Cloudflare', minutes: 5, screens: [] }], quiz: { id: 'deployment-cloudflare-quiz', questions: [] } },
        { id: 'deployment-railway', title: 'Railway', lessons: [{ id: 'deployment-railway-lesson', title: 'Railway', minutes: 5, screens: [] }], quiz: { id: 'deployment-railway-quiz', questions: [] } },
        { id: 'deployment-render', title: 'Render', lessons: [{ id: 'deployment-render-lesson', title: 'Render', minutes: 5, screens: [] }], quiz: { id: 'deployment-render-quiz', questions: [] } },
      ],
    },
    {
      id: 'performance',
      title: 'Performance',
      prereqs: ['javascript'],
      sections: [
        { id: 'performance-lighthouse', title: 'Lighthouse', lessons: [{ id: 'performance-lighthouse-lesson', title: 'Lighthouse', minutes: 5, screens: [] }], quiz: { id: 'performance-lighthouse-quiz', questions: [] } },
        { id: 'performance-devtools', title: 'DevTools usage', lessons: [{ id: 'performance-devtools-lesson', title: 'DevTools usage', minutes: 5, screens: [] }], quiz: { id: 'performance-devtools-quiz', questions: [] } },
        { id: 'performance-service-workers', title: 'Service workers', lessons: [{ id: 'performance-service-workers-lesson', title: 'Service workers', minutes: 5, screens: [] }], quiz: { id: 'performance-service-workers-quiz', questions: [] } },
        { id: 'performance-cache-control', title: 'Cache-Control', lessons: [{ id: 'performance-cache-control-lesson', title: 'Cache-Control', minutes: 5, screens: [] }], quiz: { id: 'performance-cache-control-quiz', questions: [] } },
        { id: 'performance-streamed-responses', title: 'Streamed responses', lessons: [{ id: 'performance-streamed-responses-lesson', title: 'Streamed responses', minutes: 5, screens: [] }], quiz: { id: 'performance-streamed-responses-quiz', questions: [] } },
      ],
    },
    {
      id: 'pwas',
      title: 'PWAs',
      prereqs: ['performance'],
      sections: [
        { id: 'pwas-intro', title: 'PWAs', lessons: [{ id: 'pwas-lesson', title: 'PWAs', minutes: 5, screens: [] }], quiz: { id: 'pwas-quiz', questions: [] } },
      ],
    },
    {
      id: 'ai-assisted-coding',
      title: 'AI assisted coding',
      prereqs: ['learn-a-framework'],
      sections: [
        { id: 'ai-how-llms-work', title: 'How LLMs work', lessons: [{ id: 'ai-how-llms-work-lesson', title: 'How LLMs work', minutes: 5, screens: [] }], quiz: { id: 'ai-how-llms-work-quiz', questions: [] } },
        { id: 'ai-vs-traditional', title: 'AI vs traditional coding', lessons: [{ id: 'ai-vs-traditional-lesson', title: 'AI vs traditional coding', minutes: 5, screens: [] }], quiz: { id: 'ai-vs-traditional-quiz', questions: [] } },
        { id: 'ai-applications', title: 'Applications', lessons: [{ id: 'ai-applications-lesson', title: 'Applications', minutes: 5, screens: [] }], quiz: { id: 'ai-applications-quiz', questions: [] } },
        { id: 'ai-code-reviews', title: 'Code reviews', lessons: [{ id: 'ai-code-reviews-lesson', title: 'Code reviews', minutes: 5, screens: [] }], quiz: { id: 'ai-code-reviews-quiz', questions: [] } },
        { id: 'ai-refactoring', title: 'Refactoring', lessons: [{ id: 'ai-refactoring-lesson', title: 'Refactoring', minutes: 5, screens: [] }], quiz: { id: 'ai-refactoring-quiz', questions: [] } },
        { id: 'ai-docs-generation', title: 'Docs generation', lessons: [{ id: 'ai-docs-generation-lesson', title: 'Docs generation', minutes: 5, screens: [] }], quiz: { id: 'ai-docs-generation-quiz', questions: [] } },
        { id: 'ai-tool-claude-code', title: 'Claude Code', lessons: [{ id: 'ai-tool-claude-code-lesson', title: 'Claude Code', minutes: 5, screens: [] }], quiz: { id: 'ai-tool-claude-code-quiz', questions: [] } },
        { id: 'ai-tool-cursor', title: 'Cursor', lessons: [{ id: 'ai-tool-cursor-lesson', title: 'Cursor', minutes: 5, screens: [] }], quiz: { id: 'ai-tool-cursor-quiz', questions: [] } },
        { id: 'ai-tool-copilot', title: 'Copilot', lessons: [{ id: 'ai-tool-copilot-lesson', title: 'Copilot', minutes: 5, screens: [] }], quiz: { id: 'ai-tool-copilot-quiz', questions: [] } },
        { id: 'ai-tool-antigravity', title: 'Antigravity', lessons: [{ id: 'ai-tool-antigravity-lesson', title: 'Antigravity', minutes: 5, screens: [] }], quiz: { id: 'ai-tool-antigravity-quiz', questions: [] } },
      ],
    },
    {
      id: 'prompting-techniques',
      title: 'Prompting techniques',
      prereqs: ['ai-assisted-coding'],
      sections: [
        { id: 'prompting-techniques-intro', title: 'Prompting techniques', lessons: [{ id: 'prompting-techniques-lesson', title: 'Prompting techniques', minutes: 5, screens: [] }], quiz: { id: 'prompting-techniques-quiz', questions: [] } },
      ],
    },
    {
      id: 'agents',
      title: 'Agents',
      prereqs: ['prompting-techniques'],
      sections: [
        { id: 'agents-intro', title: 'Agents', lessons: [{ id: 'agents-lesson', title: 'Agents', minutes: 5, screens: [] }], quiz: { id: 'agents-quiz', questions: [] } },
      ],
    },
    {
      id: 'mcp',
      title: 'MCP',
      prereqs: ['agents'],
      sections: [
        { id: 'mcp-intro', title: 'MCP', lessons: [{ id: 'mcp-lesson', title: 'MCP', minutes: 5, screens: [] }], quiz: { id: 'mcp-quiz', questions: [] } },
      ],
    },
    {
      id: 'skills',
      title: 'Skills',
      prereqs: ['agents'],
      sections: agentSkillSections,
    },
    {
      id: 'implementing-ai',
      title: 'Implementing AI',
      prereqs: ['ai-assisted-coding'],
      sections: [
        { id: 'implementing-ai-gemini', title: 'Gemini', lessons: [{ id: 'implementing-ai-gemini-lesson', title: 'Gemini', minutes: 5, screens: [] }], quiz: { id: 'implementing-ai-gemini-quiz', questions: [] } },
        { id: 'implementing-ai-openai', title: 'OpenAI', lessons: [{ id: 'implementing-ai-openai-lesson', title: 'OpenAI', minutes: 5, screens: [] }], quiz: { id: 'implementing-ai-openai-quiz', questions: [] } },
        { id: 'implementing-ai-anthropic', title: 'Anthropic', lessons: [{ id: 'implementing-ai-anthropic-lesson', title: 'Anthropic', minutes: 5, screens: [] }], quiz: { id: 'implementing-ai-anthropic-quiz', questions: [] } },
      ],
    },
    {
      id: 'desktop-apps',
      title: 'Desktop apps',
      prereqs: ['learn-a-framework'],
      sections: [
        { id: 'desktop-apps-electron', title: 'Electron', lessons: [{ id: 'desktop-apps-electron-lesson', title: 'Electron', minutes: 5, screens: [] }], quiz: { id: 'desktop-apps-electron-quiz', questions: [] } },
        { id: 'desktop-apps-tauri', title: 'Tauri', lessons: [{ id: 'desktop-apps-tauri-lesson', title: 'Tauri', minutes: 5, screens: [] }], quiz: { id: 'desktop-apps-tauri-quiz', questions: [] } },
        { id: 'desktop-apps-flutter', title: 'Flutter', lessons: [{ id: 'desktop-apps-flutter-lesson', title: 'Flutter', minutes: 5, screens: [] }], quiz: { id: 'desktop-apps-flutter-quiz', questions: [] } },
      ],
    },
    {
      id: 'mobile-apps',
      title: 'Mobile apps',
      prereqs: ['learn-a-framework'],
      sections: [
        { id: 'mobile-apps-react-native', title: 'React Native', lessons: [{ id: 'mobile-apps-react-native-lesson', title: 'React Native', minutes: 5, screens: [] }], quiz: { id: 'mobile-apps-react-native-quiz', questions: [] } },
        { id: 'mobile-apps-flutter', title: 'Flutter', lessons: [{ id: 'mobile-apps-flutter-lesson', title: 'Flutter', minutes: 5, screens: [] }], quiz: { id: 'mobile-apps-flutter-quiz', questions: [] } },
        { id: 'mobile-apps-ionic', title: 'Ionic', lessons: [{ id: 'mobile-apps-ionic-lesson', title: 'Ionic', minutes: 5, screens: [] }], quiz: { id: 'mobile-apps-ionic-quiz', questions: [] } },
      ],
    },
  ],
}


import { backendEngineering } from './backendEngineering'
import { musicProduction } from './musicProduction'
import { investing } from './investing'
import { systemDesign } from './systemDesign'
import { webSecurity } from './webSecurity'
import { criticalThinking } from './criticalThinking'

// ─── Helpers ──────────────────────────────────────────────────────────────────

export const aiEngineering = introduce(withPractice(aiEngineeringBase, aiEngineeringCases), aiEngineeringOpening, aiEngineeringProject)

export const webDevelopment = introduce(withPractice(webDevelopmentBase, webDevelopmentCases), webDevelopmentOpening, webDevelopmentProject)

const subjectsById: Record<string, Subject> = {
  [aiEngineering.id]: aiEngineering,
  [webDevelopment.id]: webDevelopment,
  [backendEngineering.id]: backendEngineering,
  [musicProduction.id]: musicProduction,
  [investing.id]: investing,
  [systemDesign.id]: systemDesign,
  [pocockPath.id]: pocockPath,
  [webSecurity.id]: webSecurity,
  [criticalThinking.id]: criticalThinking,
}

export function getSubject(id: string): Subject | undefined {
  return Object.hasOwn(subjectsById, id) ? subjectsById[id] : undefined
}

export function getLesson(subjectId: string, nodeId: string, sectionId: string, lessonId: string): Lesson | undefined {
  const nodes = (subjectsById[subjectId] ?? aiEngineering).nodes
  for (const node of nodes) {
    if (node.id !== nodeId) continue
    for (const section of node.sections) {
      if (section.id !== sectionId) continue
      return section.lessons.find((l) => l.id === lessonId)
    }
  }
}

export function getSection(subjectId: string, nodeId: string, sectionId: string) {
  const nodes = (subjectsById[subjectId] ?? aiEngineering).nodes
  const node = nodes.find((n) => n.id === nodeId)
  return node?.sections.find((s) => s.id === sectionId)
}

export function getNode(subjectId: string, nodeId: string) {
  const nodes = (subjectsById[subjectId] ?? aiEngineering).nodes
  return nodes.find((n) => n.id === nodeId)
}


export function subjectProgress(completedSections: string[]): number {
  const total = aiEngineering.nodes.reduce((n, nd) => n + nd.sections.length, 0)
  if (total === 0) return 0
  return Math.round((completedSections.length / total) * 100)
}
