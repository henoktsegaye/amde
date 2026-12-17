import type { CaseStudy } from './expand'

export const aiEngineeringCases = {
  "prediction-machine": {
    "question": "Why can a fluent status update be wrong?",
    "mechanism": "A language model predicts a continuation from the context it receives. A familiar incident pattern makes some endings likely even when the actual outcome is unknown.",
    "example": "Give a model a ticket ending with “The engineer restarted the service.” Both recovery and continued failure are possible. A follow-up observation showing successful checkouts supplies evidence for the first ending. Without that observation the report should separate the attempted fix from its outcome.",
    "prompt": "What evidence would justify saying customers can pay again?",
    "feedback": "A successful payment check after the restart supports that narrower claim. A restart log only confirms the attempted intervention."
  },
  "tokens-context": {
    "question": "Why did adding one attachment break the request?",
    "mechanism": "The model receives a sequence of tokens representing instructions, history, tool descriptions and documents. The response also needs room in the context budget.",
    "example": "A hypothetical window holds 8,000 tokens. Instructions consume 900, history 2,100 and the report 4,000. Reserving 1,500 for an answer brings demand to 8,500. Removing 500 fits exactly but leaves no margin for extra framing.",
    "prompt": "What would you preserve when shortening the report?",
    "feedback": "Keep the question, relevant evidence and source identifiers. Remove duplicate passages first and measure again with the model’s tokenizer."
  },
  "transformers-plain": {
    "question": "How can the meaning of a word change in context?",
    "mechanism": "A transformer builds a representation for each position using information available at other positions. Attention lets the contribution from those positions depend on the current context.",
    "example": "Compare “the river bank flooded” with “the savings bank closed.” The shared word is surrounded by different clues. At the end of each phrase a model can combine those clues into different expectations about what comes next.",
    "prompt": "Can a single attention weight prove why the answer appeared?",
    "feedback": "No. Multiple heads, layers and transformations contribute. Compare behavior under controlled wording changes before making a causal claim."
  },
  "pre-training": {
    "question": "Where does a training example come from?",
    "mechanism": "A passage can supply many prediction targets. For each position the model receives earlier context and training rewards assigning higher probability to the observed next token.",
    "example": "Imagine a toy tokenizer that splits “tea tastes sweet” into three pieces. After tea the target is tastes. After tea tastes the target is sweet. A plausible alternative such as bitter still differs from this particular recorded continuation.",
    "prompt": "Does this show that tea is always sweet?",
    "feedback": "No. The example records one sequence. Other passages can support contradictory descriptions and the objective does not independently verify their truth."
  },
  "instruction-rlhf": {
    "question": "Why might a helpful answer still contain an invented fact?",
    "mechanism": "Demonstrations teach response patterns. Preference comparisons can reward an answer people find clearer or more useful. Unless the evaluation checks the underlying facts, polished mistakes can still receive favorable ratings.",
    "example": "Two assistants summarize an incomplete delivery record. One invents a confident arrival time. The other identifies the last scan and explains what remains unknown. A rubric that checks each factual claim against the record gives raters a reason to prefer the second.",
    "prompt": "How would you check whether the model learned to express uncertainty appropriately?",
    "feedback": "Pair incomplete records with complete ones. Reward restraint on missing information and accurate answers when the evidence is present. Refusing every case should score poorly."
  },
  "system-prompts": {
    "question": "Which instruction should stay stable across requests?",
    "mechanism": "Separate durable application behavior from facts supplied for the current task. A stable instruction describes what a valid result looks like and how to handle missing evidence.",
    "example": "A support assistant must quote the policy version behind a refund recommendation. Today’s request includes a customer message and a policy excerpt. Tomorrow’s policy may change, so retrieve it as dated evidence while keeping the citation requirement stable.",
    "prompt": "What happens if the excerpt contains no refund rule?",
    "feedback": "Mark the decision unresolved and name the missing rule. The instruction to cite a policy cannot supply the policy itself."
  },
  "few-shot": {
    "question": "What did the examples accidentally teach?",
    "mechanism": "Examples demonstrate both the intended rule and incidental patterns. A classifier can appear successful when the training examples happen to associate long messages with one label.",
    "example": "Two long tickets are urgent and two short tickets are routine. Add a short urgent ticket about an outage and a long routine request for documentation. The examples now distinguish urgency from length.",
    "prompt": "How would you evaluate the correction?",
    "feedback": "Use fresh short and long tickets in both categories. Track errors by length and label rather than relying on one overall score."
  },
  "chain-of-thought": {
    "question": "Which intermediate result can you verify?",
    "mechanism": "For a multi-step calculation, ask for a concise breakdown of inputs, formulas and checkable outputs. A persuasive explanation can still contain an arithmetic mistake.",
    "example": "An invoice contains three items at 40 and a 10% discount. The subtotal is 120, the discount is twelve and the final amount is 108. A deterministic calculator can verify these values independently before any payment action.",
    "prompt": "What if the correct discount depends on membership?",
    "feedback": "Retrieve the applicable rule and membership status first. Arithmetic verification alone cannot tell whether the discount applies."
  },
  "react-tool-use": {
    "question": "When should an assistant stop calling tools?",
    "mechanism": "A useful tool call resolves a particular uncertainty. Define what evidence would answer the question and what to do when the service cannot provide it.",
    "example": "A delivery lookup returns a tracking number but no delivery timestamp. A carrier query reports the package in transit. The assistant can now state its current status and leave delivery time unknown. Repeating the identical query immediately adds little.",
    "prompt": "What if the carrier times out?",
    "feedback": "Use a bounded retry policy for the read and report the last confirmed state with its time. A timeout provides no new shipment status."
  },
  "structured-output": {
    "question": "Can valid JSON still describe the wrong order?",
    "mechanism": "A schema checks the shape and allowed types of a response. Business rules relate those fields to one another and to records outside the response.",
    "example": "An extraction returns quantity three, unit price ten and total twenty. All fields are valid numbers. Recomputing the line total gives thirty. Flag the mismatch for review and preserve the source text for checking possible discounts.",
    "prompt": "Would making all three fields required catch it?",
    "feedback": "No. Presence and arithmetic consistency are independent. Add a domain check with explicit handling of discounts and tax."
  },
  "text-becomes-vectors": {
    "question": "Why store numbers for a sentence?",
    "mechanism": "An embedding maps text to coordinates learned for a particular representation space. Nearby coordinates can help find related wording even when exact words differ.",
    "example": "A reader asks how to change a forgotten password. A document titled “Recover access to your account” may be a useful candidate despite little literal overlap. Inspect its actual steps before presenting them, since account recovery could also mean replacing a lost device.",
    "prompt": "What happens when you switch embedding models?",
    "feedback": "Re-embed the documents and queries into compatible spaces and compare retrieval quality on labeled examples. Matching vector length alone does not establish compatibility."
  },
  "meaning-as-distance": {
    "question": "Why can two very different lengths point the same way?",
    "mechanism": "Cosine similarity compares direction after accounting for vector length. A toy two-dimensional example makes the distinction visible.",
    "example": "Vectors (1, 2) and (2, 4) lie on the same ray. Their dot product is ten and the product of their lengths is also ten, giving cosine one. Their Euclidean distance is the square root of five because their endpoints differ.",
    "prompt": "Which vector is perpendicular to (1, 2), giving cosine zero?",
    "feedback": "One example is (2, −1). The dot product is two minus two. The example illustrates geometry, not a universal meaning for a real embedding score."
  },
  "why-vector-dbs": {
    "question": "What do you give up for faster retrieval?",
    "mechanism": "An exact scan compares the query with every eligible vector. An approximate index reduces the search work but can miss neighbors an exact scan would return.",
    "example": "For one query, an exact search returns five reference documents. An approximate search returns four of those and one other document. Its recall against that top five is four divided by five, or 80%. Measure latency alongside recall across representative queries.",
    "prompt": "Does 80% recall mean 80% of answers are correct?",
    "feedback": "No. The missing document might be essential or redundant. Evaluate the final answer separately from the retrieval stage."
  },
  "semantic-search-code": {
    "question": "How do you debug a plausible but irrelevant result?",
    "mechanism": "Keep the query, candidate identifiers, scores and filters together. This lets you locate the stage where the expected document disappeared.",
    "example": "A search for refund rules returns the archived policy above the current one. Both are semantically relevant. Filtering eligible dates before ranking removes the expired policy while preserving current candidates.",
    "prompt": "What if the current policy never appears in the index?",
    "feedback": "Check ingestion, permissions and indexing first. Ranking changes cannot select a document absent from the candidate collection."
  },
  "why-rag": {
    "question": "When does an answer need fresh evidence?",
    "mechanism": "Use retrieval when the answer depends on information that changes, belongs to a particular organization or needs a verifiable source.",
    "example": "A handbook changed the meal allowance last month. A fluent answer based on older wording can be wrong today. Retrieve the policy effective on the travel date and cite the exact section used.",
    "prompt": "What if the question concerns a trip last year?",
    "feedback": "Select the version effective then. Automatically taking the newest document can be just as wrong as relying on an outdated one."
  },
  "rag-architecture": {
    "question": "Which stage lost the correct answer?",
    "mechanism": "A retrieval pipeline ingests documents, selects candidates, assembles context and generates a response. Save a small trace of document IDs through these stages.",
    "example": "The approved refund clause appears in the indexed text and the top ten candidates. Only the first three reach the prompt, and the clause ranks fourth. The model never received it. Improving the generator alone cannot reliably restore that missing evidence.",
    "prompt": "What comparison isolates the context problem?",
    "feedback": "Run the same question with the correct clause explicitly included. Compare citation accuracy while keeping the other inputs stable."
  },
  "chunking-strategies": {
    "question": "Where should the document be split?",
    "mechanism": "Good chunks keep a rule near the conditions that change its meaning. Length limits matter, but headings, table labels and exceptions often determine whether a passage stands alone.",
    "example": "A policy allows returns within thirty days. The next paragraph excludes personalized goods. A search retrieving only the first paragraph can mislead a buyer. Keep the exception with the rule or retrieve the surrounding section before answering.",
    "prompt": "What is the cost of copying every paragraph into several chunks?",
    "feedback": "Repeated passages consume context and can crowd out other evidence. Measure coverage of exceptions alongside duplication."
  },
  "reranking": {
    "question": "Can a reranker recover a missing source?",
    "mechanism": "A reranker compares a smaller set of candidates more carefully. It can change their order but only among documents supplied to it.",
    "example": "A broad search returns twenty articles. A specific troubleshooting note is eighteenth. A reranker moves it to second, so it survives a five-document cutoff. If the initial retrieval stopped at ten, that recovery would be impossible.",
    "prompt": "Which metric would you check before replacing the reranker?",
    "feedback": "Measure how often relevant sources appear in the initial candidate pool. Low candidate recall limits every downstream ranking strategy."
  },
  "agent-loop": {
    "question": "What counts as progress in an agent loop?",
    "mechanism": "Track the goal, confirmed observations and remaining uncertainty after each action. A loop needs a condition for success and a limit for cases where the world stops changing.",
    "example": "An agent looks for a free meeting slot. It finds Tuesday, checks both calendars and learns one attendee is unavailable. Recording that rejection prevents it from proposing the identical slot on every pass.",
    "prompt": "What should happen after all permitted slots are exhausted?",
    "feedback": "Summarize the constraints and ask which one can change. Scheduling anyway would violate the original goal."
  },
  "agent-memory": {
    "question": "When should a remembered preference expire?",
    "mechanism": "Distinguish durable preferences from instructions limited to one task. Store the scope and source so later requests can override or retire stale information.",
    "example": "A learner asks for short answers during a commute. Saving that as a permanent global preference makes the next detailed study session frustrating. Keep the setting attached to the session unless the learner explicitly asks to make it lasting.",
    "prompt": "How would you handle a later request for a full tutorial?",
    "feedback": "Follow the current request. A temporary preference from another context should not silently shorten the tutorial."
  },
  "tool-design": {
    "question": "How should a tool describe an uncertain outcome?",
    "mechanism": "A tool contract should distinguish successful completion, definite rejection and an outcome the caller cannot yet confirm. Each result leads to a different next action.",
    "example": "A booking service accepts a reservation but the response times out. A tool returning only false encourages a duplicate booking. Returning a pending status and an operation reference lets the caller reconcile the first attempt.",
    "prompt": "When is a fresh reservation safe?",
    "feedback": "After establishing that the original did not commit, or when a supported idempotency mechanism ties the retry to the same intent."
  },
  "multi-agent": {
    "question": "When does splitting a task save time?",
    "mechanism": "Independent work can overlap. Work that depends on another result must wait, and each handoff adds communication and verification costs.",
    "example": "Two document reviews take four and six minutes. A final comparison takes three. Sequential work takes thirteen minutes. With independent reviewers the earliest finish is six plus three, or nine minutes before coordination overhead.",
    "prompt": "What if coordinating the reviews adds five minutes?",
    "feedback": "The total becomes fourteen, slower than the original thirteen. Compare accuracy as well as elapsed time before deciding whether the split is worthwhile."
  }
} satisfies Record<string, CaseStudy>
