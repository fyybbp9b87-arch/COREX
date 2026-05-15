export default async function handler(req, res) {

if (req.method !== "POST") {
return res.status(405).json({ reply: "POST only" });
}

try {

const { message } = req.body;

if (!process.env.GROQ_API_KEY) {
return res.status(500).json({ reply: "Missing API key in Vercel env vars" });
}

const r = await fetch(
"https://api.groq.com/openai/v1/chat/completions",
{
method: "POST",
headers: {
"Content-Type": "application/json",
"Authorization": "Bearer " + process.env.GROQ_API_KEY
},
body: JSON.stringify({
model: "llama-3.1-8b-instant",
messages: [
{ role: "system", content: "You are UMN Core AI. Be helpful and short." },
{ role: "user", content: message }
]
})
}
);

const data = await r.json();

return res.status(200).json({
reply: data.choices?.[0]?.message?.content || "No response from Groq"
});

} catch (err) {

return res.status(500).json({
reply: "Server error: " + err.message
});

}

}
