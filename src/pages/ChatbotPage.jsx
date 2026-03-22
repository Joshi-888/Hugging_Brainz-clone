import { useState, useRef, useEffect, useMemo } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { Send, Settings, User as UserIcon, Bot, ArrowLeft, Image as ImageIcon, Code, Music, Sparkles } from 'lucide-react';

// Pre-defined detailed mock responses for the built-in suggested prompts
const mockAnswers = {
  // NLP & Text Generation
  "Explain quantum physics to a 5-year-old": "Sure! Imagine you have a magical toy coin. While it's spinning in the air, it's both heads and tails at the exact same time. But the second it lands and you look at it, it 'chooses' to be just one. Quantum physics is like studying the rules of those super tiny, magical spinning coins!",
  "Write a creative short sci-fi story": "In 2184, Earth was no longer the center of humanity. Captain Elara stood on the bridge of the 'Starmoth', staring at the swirling violet clouds of Kepler-186f. 'Atmosphere is breathable,' the AI hummed. She checked her pulse, tightened her suit, and initiated the planetary descent. They were finally home.",
  "Summarize the history of Artificial Intelligence": "The history of AI began in the 1950s with Alan Turing's proposition of machine intelligence. The field saw a 'golden era' of symbolic logic, followed by 'AI Winters' due to funding cuts. In the 2010s, deep learning and massive datasets revolutionized the field, leading to the LLM breakthroughs we see today.",
  "Give me 5 tips to improve my productivity": "1. Use the Pomodoro Technique (25 min work, 5 min rest). 2. Prioritize your tasks using the Eisenhower Matrix. 3. Turn off non-essential notifications. 4. Block dedicated 'focus time' in your calendar. 5. Maintain a clean workspace.",
  "Write a professional email asking for a raise": "Subject: Request for Performance and Salary Review\n\nDear [Manager Name],\n\nI hope this email finds you well. As my annual review approaches, I would love to schedule a time to discuss my trajectory here at [Company]. Over the past year, I have taken on [Responsibility A] and [Responsibility B], driving a [Metric] increase in efficiency. I believe my contributions justify a discussion regarding a salary adjustment.\n\nBest, [Your Name]",
  "Translate 'Hello, how are you?' into 5 languages": "1. Spanish: Hola, ¿cómo estás?\n2. French: Bonjour, comment ça va?\n3. German: Hallo, wie geht es dir?\n4. Japanese: こんにちは、お元気ですか？ (Konnichiwa, ogenki desu ka?)\n5. Italian: Ciao, come stai?",
  "Explain the theory of relativity": "Albert Einstein's Theory of Relativity has two parts: Special and General. Special relativity states that the speed of light is constant, and time slows down the faster you move. General relativity explains that massive objects (like stars) warp the fabric of space and time, essentially pulling objects toward them—what we experience as gravity.",
  "Write a funny poem about a software bug": "I wrote a loop, just one more line,\nI hit compile, the code looked fine.\nBut when I ran the app to play,\nThe memory leaked and flew away!\nA typo on line forty-two,\nHad turned my frontend into blue.",
  "Give me a recipe for a perfect chocolate cake": "Perfect Chocolate Cake:\n- 2 cups white sugar\n- 1 3/4 cups all-purpose flour\n- 3/4 cup cocoa powder\n- 1.5 teaspoons baking powder\n- 1.5 teaspoons baking soda\n- 2 eggs\n- 1 cup milk\n- 1/2 cup vegetable oil\nMix the dry ingredients, add wet, and pour in 1 cup of boiling water at the end. Bake at 350°F (175°C) for 30 minutes!",
  "What are the benefits of learning a new language?": "Learning a new language provides incredible cognitive benefits, such as improving memory, delaying the onset of dementia, and enhancing multitasking skills. It also profoundly opens up career opportunities and allows you to connect more deeply with different cultures and local communities when traveling.",
  "Write a dialogue between two aliens visiting Earth": "Zorp: 'Look at them, Blip. They stare constantly at these glowing rectangular bricks.'\nBlip: 'Fascinating. Is it a religious artifact?'\nZorp: 'Perhaps. I saw one walk straight into a pole while worshipping it.'\nBlip: 'Should we make contact?'\nZorp: 'No, let them finish scrolling. It seems highly urgent.'",
  "Explain how a black hole works": "A black hole forms when a massive star collapses under its own gravity at the end of its life. It concentrates an enormous amount of mass into an infinitely small point called the singularity. The gravitational pull is so intense that past a certain boundary, called the event horizon, not even light can escape.",
  
  // Code Generation Mocks
  "Write a Python script to scrape a website": "import requests\nfrom bs4 import BeautifulSoup\n\nurl = 'https://example.com'\nresponse = requests.get(url)\nsoup = BeautifulSoup(response.text, 'html.parser')\n\nfor heading in soup.find_all('h2'):\n    print(heading.text.strip())",
  "Create a React component for a dropdown menu": "import { useState } from 'react';\n\nconst Dropdown = ({ options }) => {\n  const [isOpen, setIsOpen] = useState(false);\n  const [selected, setSelected] = useState(options[0]);\n\n  return (\n    <div className='relative'>\n      <button onClick={() => setIsOpen(!isOpen)}>{selected}</button>\n      {isOpen && (\n        <ul className='absolute border'>\n          {options.map(opt => (\n            <li key={opt} onClick={() => { setSelected(opt); setIsOpen(false); }}>{opt}</li>\n          ))}\n        </ul>\n      )}\n    </div>\n  );\n};\nexport default Dropdown;",
  "Explain how asynchronous Javascript works": "JavaScript is single-threaded, but it achieves concurrency using the Event Loop. When an async operation (like fetching an API) occurs, it is handed off to web APIs. Once finished, a callback/promise is placed in the Microtask queue. The Event Loop constantly checks if the main Call Stack is empty; if it is, it picks up the next task from the queue and executes it.",
  "Write a SQL query to join three tables": "SELECT users.name, orders.order_date, products.price\nFROM users\nJOIN orders ON users.id = orders.user_id\nJOIN products ON orders.product_id = products.id\nWHERE users.status = 'active'\nORDER BY orders.order_date DESC;",
  "Set up an Express.js server boilerplate": "const express = require('express');\nconst app = express();\nconst PORT = process.env.PORT || 3000;\n\napp.use(express.json());\n\napp.get('/', (req, res) => {\n  res.send('Server is running!');\n});\n\napp.listen(PORT, () => {\n  console.log(`Server listening on port ${PORT}`);\n});",
  "Create a Dockerfile for a Node application": "FROM node:18-alpine\nWORKDIR /usr/src/app\nCOPY package*.json ./\nRUN npm install --production\nCOPY . .\nEXPOSE 3000\nCMD [\"node\", \"start.js\"]",
  "Write a binary search algorithm in C++": "int binarySearch(int arr[], int l, int r, int x) {\n  while (l <= r) {\n    int m = l + (r - l) / 2;\n    if (arr[m] == x) return m;\n    if (arr[m] < x) l = m + 1;\n    else r = m - 1;\n  }\n  return -1;\n}",
  "Generate a CSS flexbox layout template": ".container {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n  align-items: stretch;\n  flex-wrap: wrap;\n  gap: 1.5rem;\n}\n\n.item {\n  flex: 1 1 calc(33.333% - 1.5rem);\n}",
  "Write a regular expression to validate emails": "const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/;\nfunction validateEmail(email) {\n  return emailRegex.test(email);\n}\nconsole.log(validateEmail('test@example.com')); // true",
  "Create a Python decorator for logging": "import functools\nimport logging\n\nlogging.basicConfig(level=logging.INFO)\n\ndef log_execution(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        logging.info(f'Running {func.__name__}')\n        result = func(*args, **kwargs)\n        logging.info(f'{func.__name__} completed')\n        return result\n    return wrapper\n\n@log_execution\ndef my_function():\n    print('Hello World')",
  "Explain the difference between interface and type in TS": "In TypeScript, both 'type' and 'interface' can be used to describe object shapes. However, 'interface' is specifically restricted to objects and supports Declaration Merging (you can declare it multiple times and TS will merge them). 'Type' aliases can represent primitives, unions, and tuples, but they cannot be re-opened to add new properties.",
  "Write a Rust function to reverse a string": "fn reverse_string(s: &str) -> String {\n    s.chars().rev().collect()\n}\n\nfn main() {\n    let original = \"hello\";\n    let reversed = reverse_string(original);\n    println!(\"{}\", reversed); // olleh\n}"
};

const ChatbotPage = () => {
  const { org, model } = useParams();
  const location = useLocation();
  const modelTask = location.state?.task || 'Text Generation';
  const modelName = org && model ? `${org}/${model}` : (model || 'Unknown Model');
  
  const [messages, setMessages] = useState([
    { role: 'assistant', text: `Hello! I'm ${modelName}, a ${modelTask} model configured on this instance. What would you like to ${modelTask.includes('Image') ? 'generate' : 'ask'} today?` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const getSuggestedPrompts = (task) => {
    if (task.includes('Image')) {
      return [
        "Draw a futuristic cyberpunk city at night",
        "Paint a hyper-realistic bowl of fresh fruit",
        "Generate a 3D glass orb floating in space",
        "Create a sleek logo for a tech startup",
        "Draw a cute astronaut cat flying through spacetime",
        "Generate a watercolor painting of a rainy street",
        "Design a modern luxury living room",
        "Create a pixel art character design",
        "Paint a mountain landscape at sunset",
        "Draw a minimal geometric abstract background",
        "Generate a portrait of an elderly wizard",
        "Create a sci-fi spaceship concept art"
      ];
    } else if (task.includes('Code')) {
      return Object.keys(mockAnswers).filter(key => 
        key.includes("Python") || key.includes("React") || key.includes("Javascript") || key.includes("SQL") || key.includes("Express") || key.includes("Docker") || key.includes("C++") || key.includes("CSS") || key.includes("regular expression") || key.includes("TS") || key.includes("Rust")
      );
    } else if (task.includes('Audio') || task.includes('Speech')) {
      return [
        "Generate a lo-fi hip hop beat",
        "Create a cinematic orchestral intro",
        "Generate a dramatic thunder sound effect",
        "Sing a short intro jingle for a podcast",
        "Create a synthwave drum loop",
        "Generate a calming ambient background track",
        "Create a voiceover for a documentary",
        "Generate a retro 8-bit jump sound",
        "Produce a relaxing acoustic guitar riff",
        "Generate a crowd cheering sound effect",
        "Create a deep bass drop",
        "Generate a robotic voice saying 'Access Denied'"
      ];
    } else {
      // General NLP / Text Generation
      return Object.keys(mockAnswers).filter(key => 
        !getSuggestedPrompts('Code').includes(key) && mockAnswers[key].length > 100 // Just splitting NLP out safely
      );
    }
  };

  const generateMockResponse = (userText) => {
    const exactMatch = mockAnswers[userText.trim()];
    const textLower = userText.toLowerCase();

    // Text-to-Image Generation
    if (modelTask.includes('Image') || textLower.includes('draw') || textLower.includes('paint') || (textLower.includes('generate') && textLower.includes('image'))) {
      const seed = encodeURIComponent(userText.split(' ').join('_'));
      return {
        role: 'assistant',
        text: `Here is the image generation output for your prompt: "${userText}":`,
        type: 'image',
        url: `https://picsum.photos/seed/${seed}/512/512`
      };
    }
    
    // Code Generation
    if (modelTask.includes('Code') || textLower.includes('script') || textLower.includes('function') || textLower.includes('write a code') || getSuggestedPrompts('Code').includes(userText)) {
      // Return exact match if in dictionary, else fallback code block
      const finalCode = exactMatch || `// Generated code logic for: ${userText}\nfunction executeTask() {\n  const engine = new AI_Engine('${modelName}');\n  console.log("Processing code architecture...");\n  return engine.process({\n    prompt: "${userText}",\n    temp: 0.7\n  });\n}`;
      return {
        role: 'assistant',
        text: exactMatch && exactMatch.includes('JavaScript is single') ? exactMatch : "Here is the code block implementing what you asked:",
        type: exactMatch && exactMatch.includes('JavaScript is single') ? 'text' : 'code', // special case for explanation
        code: exactMatch && exactMatch.includes('JavaScript is single') ? null : finalCode
      };
    }
    
    // Audio / Speech
    if (modelTask.includes('Audio') || modelTask.includes('Speech') || textLower.includes('sing') || textLower.includes('beat') || textLower.includes('sound')) {
      return {
        role: 'assistant',
        text: `I have generated an audio output timeline processing your acoustic parameters for: "${userText}".`,
        type: 'audio'
      };
    }

    // Standard Text Generation / NLP fallback
    if (exactMatch) {
      return { role: 'assistant', text: exactMatch, type: 'text' };
    }

    let responseText = '';
    if (textLower.includes('hello') || textLower.includes('hi')) {
      responseText = `Hello there! As an NLP language model representation of ${modelName}, how can I further assist you today?`;
    } else if (textLower.includes('how are you')) {
      responseText = `I am a simulated inference engine running at optimal operational status. Ready for your prompt!`;
    } else {
      responseText = `I processed the prompt "${userText}"...\n\nWhile I am a mock simulation of ${modelName}, I am built to highly replicate inference behavior. If you want specialized high-accuracy text, please use the predefined suggestion chips below!`;
    }
    
    return {
      role: 'assistant',
      text: responseText,
      type: 'text'
    };
  };

  const processMessage = (userMessage) => {
    if (!userMessage.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', text: userMessage, type: 'text' }]);
    setInput('');
    setIsTyping(true);

    const delay = Math.random() * 800 + 800; // slightly faster response 
    setTimeout(() => {
      const gennedResponse = generateMockResponse(userMessage);
      setMessages(prev => [...prev, gennedResponse]);
      setIsTyping(false);
    }, delay);
  };

  const handleSend = (e) => {
    e.preventDefault();
    processMessage(input);
  };

  // Safe fetch of prompts to prevent unlimited loops
  const prompts = useMemo(() => {
     let rawPrompts = [];
     if(modelTask.includes('Image')) {
         rawPrompts = [
          "Draw a futuristic cyberpunk city at night",
          "Paint a hyper-realistic bowl of fresh fruit",
          "Generate a 3D glass orb floating in space",
          "Create a sleek logo for a tech startup",
          "Draw a cute astronaut cat flying through spacetime",
          "Generate a watercolor painting of a rainy street",
          "Design a modern luxury living room",
          "Create a pixel art character design",
          "Paint a mountain landscape at sunset",
          "Draw a minimal geometric abstract background",
          "Generate a portrait of an elderly wizard",
          "Create a sci-fi spaceship concept art"
         ];
     } else if(modelTask.includes('Code')) {
         rawPrompts = [
          "Write a Python script to scrape a website",
          "Create a React component for a dropdown menu",
          "Explain how asynchronous Javascript works",
          "Write a SQL query to join three tables",
          "Set up an Express.js server boilerplate",
          "Create a Dockerfile for a Node application",
          "Write a binary search algorithm in C++",
          "Generate a CSS flexbox layout template",
          "Write a regular expression to validate emails",
          "Create a Python decorator for logging",
          "Explain the difference between interface and type in TS",
          "Write a Rust function to reverse a string"
         ];
     } else if (modelTask.includes('Audio') || modelTask.includes('Speech')) {
          rawPrompts = [
            "Generate a lo-fi hip hop beat",
            "Create a cinematic orchestral intro",
            "Generate a dramatic thunder sound effect",
            "Sing a short intro jingle for a podcast",
            "Create a synthwave drum loop",
            "Generate a calming ambient background track",
            "Create a voiceover for a documentary",
            "Generate a retro 8-bit jump sound",
            "Produce a relaxing acoustic guitar riff",
            "Generate a crowd cheering sound effect",
            "Create a deep bass drop",
            "Generate a robotic voice saying 'Access Denied'"
          ];
     } else {
         rawPrompts = [
            "Explain quantum physics to a 5-year-old",
            "Write a creative short sci-fi story",
            "Summarize the history of Artificial Intelligence",
            "Give me 5 tips to improve my productivity",
            "Write a professional email asking for a raise",
            "Translate 'Hello, how are you?' into 5 languages",
            "Explain the theory of relativity",
            "Write a funny poem about a software bug",
            "Give me a recipe for a perfect chocolate cake",
            "What are the benefits of learning a new language?",
            "Write a dialogue between two aliens visiting Earth",
            "Explain how a black hole works"
         ];
     }
     return rawPrompts;
  }, [modelTask]);

  return (
    <div className="chat-container">
      <aside className="chat-sidebar">
        <div className="chat-sidebar-header">
          <Link to="/models" className="back-link">
            <ArrowLeft size={16} />
            <span>Back to Hub</span>
          </Link>
        </div>
        
        <div className="model-info-block">
          <div className="model-info-icon"><Bot size={24} /></div>
          <h2 className="model-info-title">{modelName}</h2>
          <span className="model-info-tag">{modelTask}</span>
          
          <div className="model-settings">
            <div className="setting-toggle">
              <Settings size={14} /> Inference Controls
            </div>
            <div style={{ marginTop: '1rem', padding: '0 0.5rem', color: 'var(--ns-text-secondary)', fontSize: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Temperature</span><span>0.7</span>
              </div>
              <input type="range" min="0" max="1" step="0.1" defaultValue="0.7" style={{ width: '100%', marginBottom: '1rem' }} />
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Max Tokens</span><span>2048</span>
              </div>
              <input type="range" min="128" max="4096" step="128" defaultValue="2048" style={{ width: '100%' }} />
            </div>
          </div>
        </div>
      </aside>

      <main className="chat-main">
        <div className="chat-header">
          <div className="chat-header-title">
            <span style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <span className="online-dot"></span>
              {modelName} Arena
            </span>
          </div>
        </div>

        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`chat-message ${msg.role}`}>
              <div className="message-avatar">
                {msg.role === 'user' ? <UserIcon size={16} /> : <Bot size={16} color="var(--ns-accent-primary)" />}
              </div>
              <div className="message-content">
                <div className="message-author">{msg.role === 'user' ? 'You' : modelName}</div>
                
                {msg.type === 'image' && (
                  <>
                    <div className="message-text" style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</div>
                    <div style={{ marginTop: '1rem', borderRadius: '0.5rem', overflow: 'hidden', border: '1px solid var(--ns-border-color)', display: 'inline-block' }}>
                      <img src={msg.url} alt="Generated by AI" style={{ display: 'block', maxWidth: '100%', height: 'auto' }} />
                    </div>
                  </>
                )}
                
                {msg.type === 'code' && (
                  <>
                    <div className="message-text" style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</div>
                    <div style={{ marginTop: '1rem', background: 'rgba(0,0,0,0.4)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--ns-border-color)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--ns-text-secondary)', fontSize: '0.8rem' }}>
                        <Code size={14} /> Source logic generated
                      </div>
                      <pre style={{ margin: 0, overflowX: 'auto', color: '#a855f7', fontFamily: 'monospace', fontSize: '0.9rem' }}>
                        <code>{msg.code}</code>
                      </pre>
                    </div>
                  </>
                )}
                
                {msg.type === 'audio' && (
                  <>
                    <div className="message-text" style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</div>
                    <div style={{ marginTop: '1rem', background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid var(--ns-border-color)' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--ns-accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Music size={18} color="white" />
                      </div>
                      <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px', position: 'relative' }}>
                        <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '30%', background: 'var(--ns-accent-secondary)', borderRadius: '2px' }}></div>
                      </div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--ns-text-secondary)' }}>0:00 / 0:15</span>
                    </div>
                  </>
                )}
                
                {!['image', 'code', 'audio'].includes(msg.type) && (
                  <div className="message-text" style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{msg.text}</div>
                )}
              </div>
            </div>
          ))}
          
          {messages.length === 1 && !isTyping && (
            <div className="prompt-suggestions">
              <div className="prompt-suggestions-header">
                <Sparkles size={16} color="var(--ns-accent-secondary)" />
                <span>Suggested prompts for {modelTask}</span>
              </div>
              <div className="prompt-chips">
                {prompts.map((prompt, idx) => (
                  <button key={idx} className="prompt-chip" onClick={() => processMessage(prompt)}>
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {isTyping && (
            <div className="chat-message assistant">
              <div className="message-avatar"><Bot size={16} color="var(--ns-accent-primary)" /></div>
              <div className="message-content">
                <div className="message-author">{modelName}</div>
                <div className="typing-indicator">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-area">
          <form className="chat-form" onSubmit={handleSend}>
            <input 
              type="text" 
              className="chat-input" 
              placeholder={`Prompt ${modelName}...`} 
              value={input}
              onChange={e => setInput(e.target.value)}
            />
            <button type="submit" className="chat-send-btn" disabled={!input.trim() || isTyping}>
              <Send size={18} />
            </button>
          </form>
          <div className="chat-footer">
            Generative AI engines may display inaccurate info. Always verify code, claims, and media.
          </div>
        </div>
      </main>
    </div>
  );
};

export default ChatbotPage;
