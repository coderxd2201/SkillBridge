import { AssistantMode, Language } from '../types';

interface AIRequestPayload {
  prompt: string;
  mode: AssistantMode;
  language: Language;
  careerGoal: string;
  userName: string;
}

/**
 * Structured AI integration layer.
 * - Calls the backend proxy (`/api/ai/chat` or optional `VITE_AI_PROXY_URL`)
 *   so API keys stay strictly in backend `.env` and are NEVER exposed in frontend code.
 * - Falls back seamlessly to a rich, context-aware & bilingual demo engine if offline.
 */
export async function checkAIHealth(): Promise<{ connected: boolean; model?: string }> {
  try {
    const res = await fetch('/api/health');
    if (!res.ok) return { connected: false };
    const data = await res.json();
    return { connected: Boolean(data?.configured), model: data?.model };
  } catch {
    return { connected: false };
  }
}

export async function generateAIResponse(payload: AIRequestPayload): Promise<string> {
  const endpoint = (import.meta.env.VITE_AI_PROXY_URL as string | undefined) || '/api/ai/chat';

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.reply) return data.reply;
    }
  } catch {
    // Fall back to local intelligent demo engine if backend proxy is unavailable
  }

  // Simulate realistic network/thinking latency
  await new Promise((resolve) => setTimeout(resolve, 650));
  return buildFallbackResponse(payload);
}

function buildFallbackResponse({ prompt, mode, language, careerGoal, userName }: AIRequestPayload): string {
  const cleanPrompt = prompt.trim();

  if (language === 'hi') {
    const modeIntros: Record<AssistantMode, string> = {
      explain: `**कॉन्सेप्ट व्याख्या (${cleanPrompt})**\n\nनमस्ते ${userName}! आइए इसे आसान भाषा में समझते हैं:\n\n1. **मूल विचार**: यह आपके **${careerGoal}** करियर पथ की एक महत्वपूर्ण नींव है।\n2. **यह कैसे काम करता है**: किसी भी बड़ी समस्या को छोटे-छोटे मॉड्यूल में बाँटकर डेटा प्रवाह (data flow) और स्टेट प्रबंधन (state management) को स्पष्ट रखना।\n3. **उदाहरण**:\n\`\`\`ts\n// सरल और स्वच्छ पैटर्न\nfunction solveProblem(input: string) {\n  return input.trim().toLowerCase();\n}\n\`\`\`\n\nक्या आप चाहेंगे कि मैं इस पर आधारित एक छोटा प्रैक्टिस प्रश्न दूँ?`,
      notes: `**संक्षिप्त अध्ययन नोट्स — ${cleanPrompt}**\n\n• **परिभाषा**: मुख्य सिद्धांत और व्यावहारिक उपयोग।\n• **मुख्य बिंदु**:\n  1. प्रदर्शन (Performance) और पठनीयता (Readability) के बीच संतुलन।\n  2. सामान्य त्रुटियों से बचने के लिए टाइप-सेफ्टी और एज-केस जांच।\n• **त्वरित संशोधन टिप**: रोज़ 15 मिनट का छोटा कोडिंग अभ्यास करें।`,
      quiz: `**त्वरित अभ्यास क्विज़ (${cleanPrompt})**\n\n**प्रश्न 1:** किसी भी एप्लिकेशन में मॉड्यूलर आर्किटेक्चर का सबसे बड़ा लाभ क्या है?\nA) कोड दोहराव बढ़ाना\nB) रखरखाव (Maintainability) और पुन: उपयोगिता (Reusability) बढ़ाना\nC) फ़ाइल का आकार बढ़ाना\n\n**प्रश्न 2:** असिंक्रोनस ऑपरेशंस को संभालने का आधुनिक तरीका कौन सा है?\nA) \`async / await\` + \`try / catch\`\nB) नेस्टेड सेटटाइमआउट लूप्स\n\nअपना उत्तर लिखें, मैं तुरंत जांचकर समझाऊँगा!`,
      coding: `**कोडिंग समस्या सहायता — ${cleanPrompt}**\n\nयहाँ एक चरणबद्ध समाधान रणनीति है:\n\n1. **इनपुट और आउटपुट स्पष्ट करें**: एज-केस (खाली मान, डुप्लिकेट) नोट करें।\n2. **सही डेटा स्ट्रक्चर चुनें**: तेज़ लुकअप के लिए \`Map\` या \`Set\` का उपयोग करें ($O(1)$ औसत समय)।\n3. **साफ़ कोड उदाहरण**:\n\`\`\`ts\nconst seen = new Set<number>();\nfor (const num of nums) {\n  if (seen.has(num)) return true;\n  seen.add(num);\n}\nreturn false;\n\`\`\`\nअपना कोड पेस्ट करें यदि आप चाहते हैं कि मैं उसे डिबग करूँ!`,
      study_plan: `**व्यक्तिगत अध्ययन योजना (${cleanPrompt})**\n\nआपके लक्ष्य (**${careerGoal}**) के लिए 5-दिवसीय योजना:\n- **दिन 1-2**: मूल सिद्धांत + 30 मिनट कॉन्सेप्ट नोट्स\n- **दिन 3**: 2 हैंड्स-ऑन मिनी अभ्यास + कोड डिबगर गेम\n- **दिन 4**: एक छोटा मिनी-प्रोजेक्ट मॉड्यूल बनाएँ\n- **दिन 5**: AI टेस्ट सेंटर में मूल्यांकन और गलत उत्तरों की समीक्षा`,
      mistakes: `**गलतियों का विश्लेषण — ${cleanPrompt}**\n\nअधिकांश छात्र यहाँ 3 सामान्य गलतियाँ करते हैं:\n1. **एज-केस भूलना** (जैसे \`null\`, \`undefined\`, या खाली ऐरे)।\n2. **म्यूटेशन बग्स**: सीधे स्टेट बदलने के बजाय इम्यूटेबल कॉपी बनाएँ।\n3. **बिना टेस्ट किए आगे बढ़ना**: हर छोटे फ़ंक्शन को तुरंत सत्यापित करें।\n\nअपना उत्तर या कोड साझा करें ताकि मैं सटीक सुधार बता सकूँ।`,
      hints: `**संकेत (Hints) — ${cleanPrompt}**\n\nसीधे उत्तर देखने के बजाय इन संकेतों से प्रयास करें:\n- **संकेत 1**: पहले सोचें कि क्या आप डेटा को एक पास (single pass) में प्रोसेस कर सकते हैं?\n- **संकेत 2**: क्या कोई हैश मैप या टू-पॉइंटर तकनीक समय जटिलता को $O(n)$ तक कम कर सकती है?\n- **संकेत 3**: बेस केस (Base case) को सबसे पहले लिखें।`,
      summarize: `**सारांश (${cleanPrompt})**\n\nसंक्षेप में: यह विषय आधुनिक **${careerGoal}** इंजीनियरिंग का मुख्य हिस्सा है। इसे मास्टर करने के लिए:\n1) सिद्धांत समझें, 2) एक छोटा प्रोजेक्ट बनाएँ, और 3) टेस्ट सेंटर में क्विज़ देकर अपनी समझ पक्की करें।`,
    };
    return modeIntros[mode];
  }

  const responses: Record<AssistantMode, string> = {
    explain: `### Concept Breakdown: ${cleanPrompt}\n\nGreat question, ${userName}! Let's connect this directly to your **${careerGoal}** track:\n\n1. **Core Mental Model**: Think of this as separating *what* your system needs to do from *how* state changes over time.\n2. **Why It Matters**: Interviewers and real-world teams rely on this pattern to keep codebases predictable, testable, and scalable.\n3. **Practical Example**:\n\`\`\`ts\n// Clean, predictable implementation pattern\nexport function processSkillTask(items: string[], filterTerm: string) {\n  return items\n    .filter((item) => item.toLowerCase().includes(filterTerm.toLowerCase()))\n    .map((item) => item.trim());\n}\n\`\`\`\n\nWould you like a quick 2-question check or a mini coding challenge on this?`,
    notes: `### Structured Study Notes: ${cleanPrompt}\n\n- **Definition**: Core building block used across modern **${careerGoal}** workflows.\n- **Key Takeaways**:\n  1. Favor pure, single-responsibility functions for easier debugging.\n  2. Handle edge cases early (empty inputs, loading states, error boundaries).\n  3. Measure before optimizing — clarity comes first.\n- **Quick Recall Prompt**: Try explaining this concept out loud in 30 seconds without looking at your notes.`,
    quiz: `### Practice Quiz: ${cleanPrompt}\n\n**Q1.** Which approach best prevents unintended side effects when updating application state?\n- A) Mutating the original object in place\n- B) Creating a new immutable copy with updated fields\n- C) Using global variables\n\n**Q2.** When an async API call fails, what is the best UX practice?\n- A) Fail silently in the console\n- B) Show a clear fallback state and recovery action\n\nReply with your answers (e.g., \`1-B, 2-B\`) and I'll grade and explain each one!`,
    coding: `### Coding Problem Strategy: ${cleanPrompt}\n\nLet's break this down systematically:\n\n1. **Clarify Constraints**: Check input size, duplicates, and empty-input edge cases.\n2. **Choose Optimal Data Structure**: Use a \`Map\` or \`Set\` for $O(1)$ average lookups instead of nested loops ($O(n^2)$).\n3. **Reference Implementation**:\n\`\`\`ts\nfunction twoSum(nums: number[], target: number): [number, number] | null {\n  const seen = new Map<number, number>();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (seen.has(complement)) return [seen.get(complement)!, i];\n    seen.set(nums[i], i);\n  }\n  return null;\n}\n\`\`\`\nPaste your current code if you want line-by-line debugging help!`,
    study_plan: `### Personalized Study Plan: ${cleanPrompt}\n\nTailored for your **${careerGoal}** goal:\n- **Day 1 — Foundations**: Read core docs & write summary notes (45 mins)\n- **Day 2 — Interactive Practice**: Play *Code Debugger* & complete 2 roadmap tasks (45 mins)\n- **Day 3 — Mini Build**: Apply the concept inside a Project Simulator step (60 mins)\n- **Day 4 — Assessment**: Take a timed quiz in the Test Center & review weak topics (30 mins)\n- **Day 5 — Consolidation**: 25-min Focus Room session + Portfolio update`,
    mistakes: `### Mistake Diagnosis: ${cleanPrompt}\n\nHere are the top 3 pitfalls students run into here:\n1. **Off-by-one & boundary errors**: Always verify \`0\`, \`length - 1\`, and empty arrays.\n2. **Async race conditions**: Ensure loading/error states are properly cleaned up.\n3. **Skipping decomposition**: Break a 40-line function into 2–3 small helpers.\n\nShare the exact error message or wrong test answer, and I'll pinpoint the root cause.`,
    hints: `### Guided Hints: ${cleanPrompt}\n\nTry solving it step by step with these nudges:\n- **Hint 1**: What invariant stays true at every iteration of your loop?\n- **Hint 2**: Can you trade a small amount of extra memory (like a hash map) to avoid nested iteration?\n- **Hint 3**: Write down the base case or trivial input first, then generalize.`,
    summarize: `### Executive Summary: ${cleanPrompt}\n\nIn short: mastering this topic directly strengthens your **${careerGoal}** foundation. Focus on understanding the core trade-offs, practicing with one small hands-on build, and verifying your retention with a quick Test Center quiz.`,
  };

  return responses[mode];
}
