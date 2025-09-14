document.addEventListener("DOMContentLoaded", () => {
  const botResponses = {
    bye: "Goodbye! Have a great day!",
    default: "I'm not sure I understand. Could you try asking something?"
  };

  // Get references to DOM elements
  const chatMessages = document.getElementById("chatMessages");
  const sendButton = document.getElementById("sendButton");
  const userInput = document.getElementById("userInput");

  // Function to add a message to the chat
  function addMessage(message, isUser  = false) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message");
    messageDiv.classList.add(isUser  ? "user-message" : "bot-message");

    const messageText = document.createElement("p");
    messageText.textContent = message;
    messageDiv.appendChild(messageText);

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight; // scroll to bottom
  }

  // Function to get bot response
  function getBotResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();

    for (const [key, value] of Object.entries(botResponses)) {
      if (lowerMessage.includes(key)) {
        return value;
      }
    }

    return botResponses.default;
  }

  // Function to send message
  function sendMessage() {
    const message = userInput.value.trim();
    if (message === "") return;

    addMessage(message, true); // add user message
    userInput.value = "";

    setTimeout(() => {
      const botResponse = getBotResponse(message);
      addMessage(botResponse);
    }, 500);
  }

  // Event listeners
  sendButton.addEventListener("click", sendMessage);

  userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  });
});
