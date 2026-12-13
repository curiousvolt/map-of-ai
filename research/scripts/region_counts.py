"""2025 research-paper counts per map region (OpenAlex, title+abstract keyword match).
Run: OA_KEY=<your key> python -I research/scripts/region_counts.py   (the key is read from the environment, never stored)"""
import urllib.request, urllib.parse, json, time, os
ML='("machine learning" OR "deep learning" OR "neural network" OR "language model" OR "artificial intelligence")'
LM='("language model" OR "foundation model")'
Q={
 'foundations': f'("learning theory" OR "stochastic gradient" OR "optimization algorithm" OR "bayesian inference" OR "probabilistic model" OR "generalization bound") AND {ML}',
 'classical': '"knowledge representation" OR "automated planning" OR "constraint satisfaction" OR "expert system" OR "theorem proving" OR "heuristic search" OR "knowledge graph"',
 'architectures': '"transformer architecture" OR "convolutional neural network" OR "recurrent neural network" OR "mixture of experts" OR "state space model" OR "graph neural network" OR "attention mechanism"',
 'pretraining': '"pretraining" OR "pre-training" OR "scaling law" OR "large language model" OR "foundation model"',
 'shaping': f'("fine-tuning" OR "instruction tuning" OR "reinforcement learning from human feedback" OR "preference optimization" OR "benchmark" OR "distillation") AND {LM}',
 'engineering': f'("inference" OR "serving" OR "quantization" OR "retrieval-augmented generation" OR "deployment" OR "latency") AND {LM}',
 'agents': f'("AI agent" OR "LLM agent" OR "agentic" OR "multi-agent" OR "tool use" OR "autonomous agent" OR "function calling") AND ("large language model" OR "LLM" OR "language model" OR "reinforcement learning" OR "artificial intelligence")',
 'perception': '"computer vision" OR "image classification" OR "object detection" OR "image segmentation" OR "speech recognition" OR "natural language processing" OR "machine translation"',
 'generation': '"diffusion model" OR "generative adversarial" OR "text-to-image" OR "image generation" OR "video generation" OR "world model"',
 'reasoning': '"reinforcement learning" OR "chain-of-thought" OR "reasoning model" OR "game playing" OR "monte carlo tree search"',
 'robotics': '"robot learning" OR "robotic manipulation" OR "autonomous driving" OR "embodied AI" OR "legged locomotion" OR "motion planning"',
 'safety': f'("AI safety" OR "AI alignment" OR "interpretability" OR "explainable AI" OR "adversarial attack" OR "algorithmic fairness" OR "AI governance" OR "jailbreak") AND {ML}',
 'infrastructure': '("GPU" OR "accelerator" OR "distributed training" OR "model serving" OR "data center") AND ("deep learning" OR "neural network" OR "language model")',
 'applied': f'("medical imaging" OR "clinical" OR "drug discovery" OR "protein structure" OR "materials discovery" OR "climate" OR "education" OR "finance" OR "code generation") AND {ML}',
}
out={}
for k,q in Q.items():
    url='https://api.openalex.org/works?'+urllib.parse.urlencode({'filter':'publication_year:2025,title_and_abstract.search:'+q,'per-page':1,'select':'id','api_key':os.environ['OA_KEY']})
    j=json.load(urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'research-script/1.0'}),timeout=60))
    out[k]=j['meta']['count']; print(f"{k}\t{out[k]}"); time.sleep(1.2)
json.dump({'year':2025,'source':'OpenAlex title_and_abstract.search','queries':Q,'counts':out},open('research/data/region_counts.json','w'),indent=1)
