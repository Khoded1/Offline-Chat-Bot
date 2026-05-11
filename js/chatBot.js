const messagesDiv = document.getElementById('message');
const inputField = document.getElementById('user-input');
const responseDiv = document.getElementById('response');

// Simple chatbot responses based on keywords
const responses = {
	greeting: [
		'Hello! How can I help you today?',
		'Hi there! What can I do for you?',
		"Hey! Nice to meet you. What's on your mind?",
	],
	farewell: ['Goodbye! Have a great day!', 'See you later!', 'Take care!'],
	thanks: ["You're welcome!", 'Happy to help!', 'No problem at all!'],
	help: [
		'I can chat about various topics! Try asking me about the weather, time, or just say hello!',
		"I'm here to help! Ask me anything - I'm pretty knowledgeable about general topics.",
		'What would you like to know? I can tell you about current events, give advice, or just chat!',
	],
	weather: [
		"I don't have access to real-time weather data, but I hope it's nice where you are!",
		"Weather changes constantly! I'd recommend checking a weather app for the most accurate information.",
		"I'd love to know what the weather is like in your area!",
	],
	time: [
		"I don't have access to the current time, but you can check your device's clock!",
		"Time flies when you're having fun chatting!",
		'Every moment is a good time for a conversation!',
	],
	default: [
		"That's interesting! Tell me more about that.",
		'I see! What else is on your mind?',
		'Thanks for sharing that with me!',
		"That's a great point! How do you feel about it?",
		"I understand. Is there anything specific you'd like to discuss?",
		"That's fascinating! What made you think of that?",
		"I appreciate you telling me that. What's next on your mind?",
	],
};

// Function to get a random response from an array
function getRandomResponse(responseArray) {
	return responseArray[Math.floor(Math.random() * responseArray.length)];
}

// Function to analyze user message and return appropriate response
function generateResponse(userMessage) {
	const message = userMessage.toLowerCase();

	// Check for greetings
	if (
		message.includes('hello') ||
		message.includes('hi') ||
		message.includes('hey') ||
		message.includes('good morning') ||
		message.includes('good afternoon') ||
		message.includes('good evening')
	) {
		return getRandomResponse(responses.greeting);
	}

	// Check for farewells
	if (
		message.includes('bye') ||
		message.includes('goodbye') ||
		message.includes('see you') ||
		message.includes('farewell')
	) {
		return getRandomResponse(responses.farewell);
	}

	// Check for thanks
	if (
		message.includes('thank') ||
		message.includes('thanks') ||
		message.includes('appreciate')
	) {
		return getRandomResponse(responses.thanks);
	}

	// Check for help requests
	if (
		message.includes('help') ||
		message.includes('what can you do') ||
		message.includes('how do you work')
	) {
		return getRandomResponse(responses.help);
	}

	// Check for weather
	if (
		message.includes('weather') ||
		message.includes('rain') ||
		message.includes('sunny') ||
		message.includes('temperature')
	) {
		return getRandomResponse(responses.weather);
	}

	// Check for time
	if (
		message.includes('time') ||
		message.includes('clock') ||
		message.includes('hour') ||
		message.includes('minute')
	) {
		return getRandomResponse(responses.time);
	}

	// Default response
	return getRandomResponse(responses.default);
}

function handleKeyPress(event) {
	if (event.key === 'Enter') {
		sendMessage();
	}
}

async function sendMessage() {
	const text = inputField.value.trim();
	if (!text) return;

	appendMessage('You', text);
	inputField.value = '';
	responseDiv.textContent = 'Bot is thinking...';

	// Simulate thinking time (makes it feel more natural)
	setTimeout(
		() => {
			const botResponse = generateResponse(text);
			appendMessage('Bot', botResponse);
			responseDiv.textContent = '';
		},
		500 + Math.random() * 1000,
	); // Random delay between 500-1500ms
}

function appendMessage(sender, text) {
	const messageToSend = `<p><b>${sender}: </b> ${text}</p>`;
	messagesDiv.innerHTML += messageToSend;
	messagesDiv.scrollTop = messagesDiv.scrollHeight;
}
