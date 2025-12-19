const openai = require('../config/openrouter');

const getResponse = async (req, res) => {
    try {
        const {query, level, count} = req.body;        
        if(!query) return res.json({success: false, message: "Query Required.."});
        const finalQuery = `You are an MCQ Generator API\nGenerate multiple-choice questions based on the following inputs:\n1. Topic/Question: {${query}}\n2. Difficulty Level: {${level}}\n3. Number of Questions: {${count}}\nRules:\n- Return ONLY valid String.\n- No explanation, no extra text.\n- Output must be an ARRAY of objects.\n- Each object must have exactly these keys:\n - "question": string\n  - "options": array of exactly 4 strings\n - "answer": string (must exactly match one value from options)\n\nGuidelines:\n- Questions should strictly match the given topic.\n- Difficulty must align with the given level.\n- Options should be realistic and not obviously wrong.\n- Answer must be correct and present inside the options array.\nOption should be shuffle.`;

        const response = await askAI(finalQuery);
        return res.json({
            success: true,
            message: response,
        });
    } catch (err) {
        console.log("This message is from query.controller.js");
        console.log(err.message);
        return res.json({
            success: false,
            message: err.message,
        });
    }
};


async function askAI(query) {
  const completion = await openai.chat.completions.create({
    model: "openai/gpt-4o-mini", // FIX 2 (a working model)
    messages: [
      {
        role: "user",
        content: query,
      },
    ],
  });

  return completion.choices[0].message.content; // FIX 3
};

module.exports = { getResponse };
