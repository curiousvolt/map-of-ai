# Timeline fact-check (25 chapters)

Checked 2026-12-01 against primary sources (papers, lab pages, nobelprize.org, Reuters for market data). `timeline.astro` was not edited. Chapters come from the `CH` array in `web/src/pages/timeline.astro`.

**Tally: 12 correct, 13 need a fix, 0 wrong.** No headline number is fabricated. The 15.3% vs 26.2%, 4-1, GPT-4 bar exam "~90th percentile" (OpenAI's own figure), and every "waited N years" sum check out. The problems are overstatements, missing names and weak sourcing.

Biggest corrections, in order:
1. **GPT-4 bar exam (2023)**: "top 10%" is OpenAI's own estimate. An independent re-analysis (Martinez) puts it at about the 69th percentile (July takers), about 62nd vs first-time takers, about 48th on essays. Add a caveat.
2. **2024 Nobels**: chemistry's other half went to David Baker, who the site omits. Also the physics citation is "machine learning with artificial neural networks", not "foundational to science".
3. **YC Paper Club "six FLOPs" (2026)**: quoted correctly, but it is a host's rough estimate, per model, per year, from older DeepSeek-V3 data. "Serving now uses far more compute than training" overgeneralises. The "harness" half has no source.
4. **Open models (2023)**: LLaMA 1 was approved-researchers-only and leaked; officially downloadable weights came with Llama 2 (Jul 2023).
5. **GPT-2 (2019)**: "too dangerous to release" is a media phrase. OpenAI withheld the full model, then released in stages; full 1.5B in Nov 2019.
6. **DeepSeek-R1 (2025)**: can be made exact: released 20 Jan 2025; on 27 Jan Nvidia lost about $593B in a day, a record (Reuters).
7. **AlphaGo (2016)**: the cited Silver et al. 2016 paper covers the Fan Hui match, not Lee Sedol.

## Chapter by chapter

Legend: ✅ correct, ⚠️ needs fix, ❌ wrong.

### 1943 A brain cell on paper — ✅
McCulloch & Pitts, "A logical calculus of the ideas immanent in nervous activity", Bulletin of Mathematical Biophysics 5, 1943. The threshold-neuron description is accurate.
Source: https://doi.org/10.1007/BF02478259

### 1950 "Can machines think?" — ✅
Turing, "Computing Machinery and Intelligence", Mind 59(236), 1950; he calls it "the imitation game".
Source: https://doi.org/10.1093/mind/LIX.236.433

### 1956 AI gets its name — ✅
The term first appears in the Aug 1955 proposal by McCarthy, Minsky, Rochester and Shannon; the workshop ran in summer 1956. The page already says "1955 proposal".
Source: http://jmc.stanford.edu/articles/dartmouth/dartmouth.pdf

### 1958 A machine that learns — ✅
Rosenblatt, "The perceptron", Psychological Review 65(6), 1958.
Source: https://doi.org/10.1037/h0042519

### 1973 The first AI winter — ⚠️ minor
Lighthill's report was a UK report and drove UK cuts. US cuts (DARPA) were more gradual and had other causes, so "funding dried up" reads as too global and sudden.
Fix `after`: "Funding shrank, first in the UK after the Lighthill report and then in the US, as reviews showed the methods couldn't scale to real problems."
Source: https://www.chilton-computing.org.uk/inf/literature/reports/lighthill_report/p001.htm

### 1986 Networks learn from their mistakes — ⚠️ minor
The 16-year badge is right (Linnainmaa 1970 to Nature 1986). But "Only single-layer networks could be trained" is too strong: multi-layer training methods existed (for example Werbos's 1974 thesis), they were just not widely known or used.
Fix `before`: "There was no well-known way to train networks with more than one layer."
Source: https://www.nature.com/articles/323533a0

### 1989 A network reads handwriting — ✅
LeCun et al., "Backpropagation applied to handwritten zip code recognition", Neural Computation 1(4), 1989. 1989 to 2012 = 23 years, correct. LeNet-5 (1998) and cheque reading: correct.
Source: https://doi.org/10.1162/neco.1989.1.4.541

### 1997 A computer beats the world chess champion — ✅
Deep Blue won the May 1997 rematch 3.5-2.5 (IBM). Optional nuance: Kasparov won the 1996 match 4-2, and "brute force" simplifies things (grandmasters helped tune the evaluation).
Source: https://www.ibm.com/history/deep-blue

### 2009 Data becomes the fuel — ✅
Deng et al., CVPR 2009: 3.2M images over 5,247 categories at publication (14M+ later). Labels came from Amazon Mechanical Turk workers.
Source: https://doi.org/10.1109/CVPR.2009.5206848

### 2012 Deep learning's big bang — ✅
The AlexNet abstract gives top-5 error 15.3% vs 26.2% for the second-best entry (ILSVRC-2012), on two GPUs. CUDA 2007 and the 23-year badge are correct. Optional: write "top-5 error" so readers don't take it as top-1.
Source: https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html

### 2014 Machines that imagine — ⚠️ minor
GANs paper is right (Goodfellow et al., NeurIPS 2014). "AI could recognise things, not create them" overstates: earlier generative models (RBMs, VAEs) existed, just crude.
Fix `before`: "AI could recognise things, but its attempts at making new images were crude."
Source: https://arxiv.org/abs/1406.2661

### 2016 Move 37 — ⚠️
4-1 is correct (Seoul, March 2016); Move 37 was game 2. "A decade away" is a commonly quoted expert estimate (some said 5 years, some 10). Problem is the source: Silver et al. 2016 (Nature) describes the Oct 2015 Fan Hui 5-0 match, not Lee Sedol.
Fix `src`: "DeepMind, AlphaGo (2016); Silver et al. 2016".
Source: https://deepmind.google/research/alphago/ (method paper: https://www.nature.com/articles/nature16961)

### 2017 "Attention Is All You Need" — ✅
Vaswani et al., 2017. The description of the idea is accurate.
Source: https://arxiv.org/abs/1706.03762

### 2019 "Too dangerous to release" — ⚠️
Feb 2019 is right. The quoted phrase is a media paraphrase: OpenAI cited "concerns about malicious applications" and withheld the model, dataset and code, then released in stages (345M, 774M, then full 1.5B in Nov 2019). The chapter reads as if the model was never released.
Fix `t`: "The model that was held back". Fix `after`: "OpenAI held back the full model at first, then released it in stages over nine months, starting today's debate on how to release powerful AI."
Source: https://openai.com/index/better-language-models/ (final release: https://openai.com/index/gpt-2-1-5b-release/)

### 2020 Bigger really is better — ✅
Kaplan et al., Jan 2020 (loss follows power laws in compute, data, model size); Brown et al., May 2020 (GPT-3, 175B, few-shot).
Source: https://arxiv.org/abs/2001.08361

### 2020 Protein folding, solved — ✅
CASP14 results were announced in Nov 2020, and the Nobel committee itself calls it "a 50-year-old problem". "Close to experiments" matches DeepMind's claim. The `src` says 2021 because the Nature paper is 2021; adding the 2020 blog makes the year match.
Source: https://deepmind.google/discover/blog/alphafold-a-solution-to-a-50-year-old-grand-challenge-in-biology/ (paper: https://www.nature.com/articles/s41586-021-03819-2)

### 2022 Pictures from a sentence — ⚠️
Dates are right (DALL-E 2 Apr 2022, Stable Diffusion Aug 2022). Diffusion idea 2015 (Sohl-Dickstein) to 2022 = 7 years, correct. But "Generated images were blurry curiosities" is wrong for 2021 (StyleGAN faces were photoreal; DALL-E 1 existed). "On everyone's laptop" needs a decent graphics card.
Fix `before`: "AI could make realistic faces, but couldn't draw what you asked for in words." Fix `after`: "Type a sentence, get a striking image. Stable Diffusion's open release let anyone with a decent graphics card run it at home."
Source: https://openai.com/index/dall-e-2/ (idea: https://arxiv.org/abs/1503.03585; release: https://stability.ai/news/stable-diffusion-public-release)

### 2022 AI goes mainstream — ⚠️ minor
30 Nov 2022 is correct. 2017 to 2022 = 5 years is correct (Christiano et al., June 2017). But "only researchers used them" ignores the GPT-3 API (2020) and Copilot (2021). "Fastest-adopted" comes from third-party estimates (such as UBS: 100M users in about 2 months), not OpenAI. The cited Ouyang et al. paper is InstructGPT (Mar 2022), not ChatGPT itself.
Fix `before`: "Powerful language models existed, but mostly developers and researchers used them." Fix `after` tail: "One of the fastest-growing apps ever, by most outside estimates." Fix `src`: "OpenAI 2022 (ChatGPT); Ouyang et al. 2022".
Source: https://openai.com/index/chatgpt/

### 2023 Models pass human exams — ⚠️
GPT-4 (14 Mar 2023): the technical report says 298/400, "~90th" percentile on a simulated Uniform Bar Exam, which is what the site says. Independent work (Martinez 2024) found this was inflated by comparison with repeat takers: about 69th percentile on the July sitting, about 62nd vs first-time takers, about 48th on essays. Image input was announced but not generally available until later.
Fix `after`: "OpenAI reported a score around the top 10% on a simulated bar exam (later independent checks put it nearer the top 30-40%). It could also accept images."
Source: https://cdn.openai.com/papers/gpt-4.pdf (re-evaluation: https://link.springer.com/article/10.1007/s10506-024-09396-9)

### 2023 Open models for everyone — ⚠️
LLaMA (24 Feb 2023) went to approved researchers only; the weights leaked about a week later. Llama 2 (18 Jul 2023) was Meta's first release anyone could download and use commercially (under a licence).
Fix `when`: "Meta's LLaMA and Llama 2, and the open-weights wave". Fix `after`: "Anyone could download a capable model, run it and fine-tune it (first by leak, then officially), sparking a huge open community."
Source: https://arxiv.org/abs/2302.13971 (Llama 2: https://ai.meta.com/blog/llama-2/)

### 2024 AI wins Nobel Prizes — ⚠️
Physics (8 Oct 2024): Hopfield and Hinton "for foundational discoveries and inventions that enable machine learning with artificial neural networks". Correct. Chemistry (9 Oct 2024): one half to David Baker (computational protein design), the other half jointly to Hassabis and Jumper (protein structure prediction). The site omits Baker, and "foundational to science" overstates the physics citation.
Fix `when`: "Physics: Hopfield & Hinton · Chemistry: Baker, with Hassabis & Jumper". Fix `after`: "Science's top prize honoured neural networks (physics) and AlphaFold plus protein design (chemistry)."
Source: https://www.nobelprize.org/prizes/physics/2024/press-release/ and https://www.nobelprize.org/prizes/chemistry/2024/press-release/

### 2024 Models that think before answering — ⚠️ minor
o1-preview was released 12 Sep 2024, trained with reinforcement learning to produce a long chain of thought. Correct. 2022 (chain-of-thought, Wei et al.) to 2024 = 2 years is fine. But "RL on problems with checkable answers" is not what OpenAI said about o1; it is the DeepSeek-R1 description.
Fix `why`: "Reinforcement learning taught the model to produce a long chain of thought before answering (OpenAI has not published the full recipe)."
Source: https://openai.com/index/learning-to-reason-with-llms/

### 2025 Open reasoning shakes the market — ⚠️ minor
R1 released 20 Jan 2025 (open weights, MIT licence). "Matched" is DeepSeek's own benchmark claim. "Fell sharply in a day" is true and can be quantified: Reuters reports that on 27 Jan 2025 Nvidia lost about $593B, a record one-day loss for any company on Wall Street.
Fix `after`: "DeepSeek released an open-weights model it said matched OpenAI's o1 on maths and coding tests. On 27 Jan 2025 Nvidia lost about $590 billion in value in one day, a Wall Street record." Fix `src`: "DeepSeek 2025; Reuters 27 Jan 2025".
Source: https://arxiv.org/abs/2501.12948 (market: https://www.reuters.com/technology/chinas-deepseek-sets-off-ai-market-rout-2025-01-27/)

### 2025 AI that takes actions — ✅
Anthropic open-sourced MCP on 25 Nov 2024, so "MCP, 2024" is right. Optional addition: Anthropic later donated MCP to the Linux Foundation's Agentic AI Foundation (Dec 2025), which supports "open standard".
Source: https://www.anthropic.com/news/model-context-protocol

### 2026 The harness matters as much as the model — ⚠️
The YC quote is accurate ("For every FLOP spent training a model, roughly six go to serving it each year"). But (a) a host derived it from older DeepSeek-V3 operational data and said the real number is probably higher; it is per model per year (about 12x over a two-year life), not a measured industry total. (b) "Serving models now uses far more compute than training them" overgeneralises. (c) The episode is about inference infrastructure, so the "harness (tools, memory, context)" claim is unsourced. Anthropic's "Effective harnesses for long-running agents" is a primary source for the harness idea.
Fix `why`: "Serving is where much of the compute goes: a YC Paper Club estimate (based on DeepSeek-V3 numbers) puts it at about six FLOPs of serving per training FLOP, per model, per year." Fix `src`: "YC Paper Club 2026; Anthropic 2025 (agent harnesses)".
Source: https://www.ycombinator.com/library/g5-why-inference-matters-12x-more-than-training and https://www.anthropic.com/research/effective-harnesses-for-long-running-agents

## Are they genuine turning points?
Mostly yes. The weakest:
- **2026 harness** is a trend and a podcast episode, not a dated event. Consider retitling to "Inference and harnesses" and anchoring on dated events (o1, R1, MCP).
- **1997 Deep Blue** is more a cultural milestone than a technical one, but worth keeping.
- **2019 GPT-2** is a release-policy turning point, not a technical one.

## Suggested additions (at most 3)
1. **2015: ResNet** (He et al., arXiv 1512.03385). Residual connections made very deep networks (152 layers) trainable and beat the reported human top-5 error on ImageNet. Residual connections sit inside every Transformer. Fills the 2014 to 2016 gap.
2. **2018: BERT and GPT-1** (Devlin et al., arXiv 1810.04805; Radford et al. 2018). The "pretrain on raw text, then adapt" recipe is the missing bridge between the 2017 Transformer and GPT-2/3.
3. **2022: Chinchilla** (Hoffmann et al., arXiv 2203.15556). Showed models were under-trained on data; "smaller model, more data" is why LLaMA works. The LLaMA chapter already leans on this idea without telling the story.

These three additions were chosen from background knowledge and not re-verified by fetch. Verify the arXiv numbers before writing the chapters.

Removals: none needed.
