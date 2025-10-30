const input = document.querySelector("input");
const button = document.querySelector("button");
const chatContainer = document.querySelector(".chat-container");

const OPENAI_API_KEY = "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"

// دالة تضيف الرسائل في الصندوق
function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatContainer.insertBefore(msg, document.querySelector(".input-container"));
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

// دالة ترسل الكلام لـ GPT وتجيب الرد
async function sendToGPT(message) {
  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content:
              "You're KENZIA AI — a friendly futuristic female assistant that speaks Arabic and English naturally, responding in the same language the user speaks in. Keep it kind, human-like, and futuristic."
          },
          { role: "user", content: message }
        ],
      }),
    });

    const data = await res.json();
    const reply = data.choices?.[0]?.message?.content || "⚠️ حدث خطأ في الاتصال.";
    addMessage(reply, "bot");
  } catch (error) {
    addMessage("🚨 فشل الاتصال بالذكاء الاصطناعي.", "bot");
    console.error(error);
  }
}

// لما المستخدم يدوس على زر الإرسال
button.addEventListener("click", () => {
  const userMessage = input.value.trim();
  if (!userMessage) return;

  addMessage(userMessage, "user");
  input.value = "";
  sendToGPT(userMessage);
});

// لما يدوس Enter
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") button.click();
});