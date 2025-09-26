// document.getElementById('chat-form').addEventListener('submit', function(event) {
//     event.preventDefault();
//     const userInput = document.getElementById('user-input').value;

//     // Add the user message to the chat
//     const userMessage = document.createElement('li');
//     userMessage.textContent = userInput;
//     userMessage.className = 'chat-message user';
//     document.getElementById('chatbot-responses').appendChild(userMessage);

//     // Send the user input to the server
//     fetch('/chat', {
//         method: 'POST',
//         body: new URLSearchParams('user_input=' + userInput),
//         headers: {
//             'Content-Type': 'application/x-www-form-urlencoded'
//         }
//     })
//     .then(response => response.json())
//     .then(data => {
//         // Split the response by lines or periods to create bullet points
//         const responseLines = data.response.split('\n');
        
//         responseLines.forEach(line => {
//             const botMessage = document.createElement('li');
//             botMessage.textContent = line;
//             botMessage.className = 'chat-message bot';
//             document.getElementById('chatbot-responses').appendChild(botMessage);
//         });

//         // Scroll to the bottom of the chat box
//         document.getElementById('chat-box').scrollTop = document.getElementById('chat-box').scrollHeight;
//     });

//     // Clear the input field
//     document.getElementById('user-input').value = '';
// });
