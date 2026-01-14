import { useState, useEffect, useRef } from 'react';
import type { BookingSession, BookingQuestion, BookingAnswer } from '@/types/booking';
import { createSession, getSession, updateSession, saveAnswer as saveAnswerAPI, getQuestion } from '@/lib/booking-api';

export function Booking() {
  const [session, setSession] = useState<BookingSession | null>(null);
  const [messages, setMessages] = useState<Array<{ type: 'bot' | 'user'; content: string }>>([]);
  const [currentQuestion, setCurrentQuestion] = useState<BookingQuestion | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [options, setOptions] = useState<Array<{ value: string; text: string }>>([]);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Initialize session
  useEffect(() => {
    loadOrCreateSession();
  }, []);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const loadOrCreateSession = async () => {
    try {
      // Try to load existing session
      const existingSession = await getSession();
      if (existingSession && !existingSession.isCompleted) {
        setSession(existingSession);
        restoreChat(existingSession);
        return;
      }
      // Create new session
      const newSession = await createSession();
      setSession(newSession);
      showWelcomeMessage();
    } catch (error) {
      console.error('Error loading session:', error);
      // Fallback: create new session
      const newSession = await createSession();
      setSession(newSession);
      showWelcomeMessage();
    }
  };

  const restoreChat = (session: BookingSession) => {
    // Restore chat history from session
    // This would load previous messages based on session state
    // For now, show current question
    if (session.currentStep > 0) {
      loadQuestion(session.currentStep);
    } else {
      showWelcomeMessage();
    }
  };

  const showWelcomeMessage = () => {
    const welcomeMessage = `✋ Привет!

Я Дима Брендмейкер, руководитель BMD Studio

Цифровой дизайн-гик с талантом к трансформации онлайн-пространств. Я в игре уже 16 лет, фокусируясь на создании практичных и привлекательных онлайн-опытов.

Специализируясь на дизайн-решениях для IT-стартапов и устоявшихся компаний, мы посвящены тому, чтобы помочь вам открыть вашу уникальную визуальную идентичность. Изучите наш спектр услуг и позвольте нам провести вас через путь превращения вашего видения в визуальный шедевр.`;

    addBotMessage(welcomeMessage);
    setOptions([
      { value: 'about', text: 'О компании' },
      { value: 'cases', text: 'Кейсы' },
      { value: 'briefs', text: 'Брифы' },
      { value: 'contact', text: 'Связь' },
    ]);
    setCurrentQuestion({ type: 'welcome', message: welcomeMessage });
  };

  const loadQuestion = async (step: number) => {
    setIsLoading(true);
    try {
      const question = await getQuestion(step);
      if (question) {
        setCurrentQuestion(question);
        addBotMessage(question.message);
        
        if (question.type === 'single' || question.type === 'multi') {
          setOptions(question.options || []);
        } else {
          setOptions([]);
        }
      }
    } catch (error) {
      console.error('Error loading question:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addBotMessage = (content: string) => {
    setMessages(prev => [...prev, { type: 'bot', content }]);
  };

  const addUserMessage = (content: string) => {
    setMessages(prev => [...prev, { type: 'user', content }]);
  };

  const handleOptionClick = async (option: { value: string; text: string }) => {
    addUserMessage(option.text);
    
    if (currentQuestion?.type === 'welcome') {
      handleWelcomeOption(option.value);
      return;
    }

    if (currentQuestion?.type === 'single') {
      await saveAnswer(currentQuestion.key!, option.value);
      await nextQuestion();
    } else if (currentQuestion?.type === 'multi') {
      toggleMultiSelect(option.value);
    }
  };

  const handleWelcomeOption = (value: string) => {
    switch (value) {
      case 'about':
        addBotMessage('🏢 **BMD Studio**\n\nМы — команда цифровых дизайнеров с 16-летним опытом работы. Специализируемся на создании практичных и привлекательных онлайн-опытов для IT-стартапов и устоявшихся компаний.\n\nНаша миссия — помочь вам открыть вашу уникальную визуальную идентичность и превратить ваше видение в визуальный шедевр.');
        setTimeout(() => {
          setOptions([{ value: 'start', text: 'Начать опрос' }]);
        }, 1000);
        break;
      case 'cases':
        // Navigate to cases/portfolio
        break;
      case 'briefs':
        // Switch to brief mode
        break;
      case 'contact':
        addBotMessage('📞 **Свяжитесь с нами**\n\nМы всегда готовы обсудить ваш проект и ответить на ваши вопросы.\n\nВы можете:\n• Заполнить опросник для получения персонального предложения\n• Написать нам напрямую\n• Заказать консультацию');
        setTimeout(() => {
          setOptions([{ value: 'start', text: 'Начать опрос' }]);
        }, 1000);
        break;
    }
  };

  const toggleMultiSelect = (value: string) => {
    setSelectedOptions(prev => {
      const newSelection = prev.includes(value)
        ? prev.filter(v => v !== value)
        : [...prev, value];
      return newSelection;
    });
  };

  const handleContinue = async () => {
    if (currentQuestion?.type === 'multi' && selectedOptions.length === 0) {
      return; // Require at least one selection
    }

    if (currentQuestion?.type === 'multi') {
      const selectedTexts = options
        .filter(opt => selectedOptions.includes(opt.value))
        .map(opt => opt.text)
        .join(', ');
      addUserMessage(selectedTexts);
      await saveAnswer(currentQuestion.key!, selectedOptions);
      setSelectedOptions([]);
    }

    await nextQuestion();
  };

  const handleSend = async () => {
    if (!inputValue.trim() && !currentQuestion?.optional) return;

    addUserMessage(inputValue);
    
    if (currentQuestion?.key) {
      await saveAnswer(currentQuestion.key, inputValue);
    }

    setInputValue('');
    await nextQuestion();
  };

  const saveAnswer = async (key: string, value: string | string[]) => {
    if (!session || !session.id) return;

    try {
      await saveAnswerAPI(session.id, key, value);
    } catch (error) {
      console.error('Error saving answer:', error);
    }
  };

  const nextQuestion = async () => {
    if (!session || !session.id) return;

    const nextStep = session.currentStep + 1;
    
    try {
      const updatedSession = await updateSession(session.id, { currentStep: nextStep });
      setSession(updatedSession);
      
      if (nextStep < session.totalSteps) {
        await loadQuestion(nextStep);
      } else {
        // Show completion
        addBotMessage('🎉 Спасибо за прохождение опроса! Ваши ответы сохранены.');
        setCurrentQuestion(null);
        setOptions([]);
        // Mark as completed
        await updateSession(session.id, { isCompleted: true });
      }
    } catch (error) {
      console.error('Error moving to next question:', error);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-black text-white">
      {/* Progress Bar */}
      <div className="h-1 bg-[#1a1a1a] mb-2">
        <div
          className="h-full bg-[#FFB800] transition-all duration-300"
          style={{
            width: session
              ? `${Math.round(((session.currentStep + 1) / session.totalSteps) * 100)}%`
              : '0%',
          }}
        />
      </div>

      {/* Chat Container */}
      <div
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto px-4 py-6 space-y-4"
        style={{ minHeight: 'calc(100vh - 200px)' }}
      >
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex items-start gap-3 ${
              message.type === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {message.type === 'bot' && (
              <div className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center bg-[#FFB800]/20">
                <span className="text-xl">🎨</span>
              </div>
            )}
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                message.type === 'bot'
                  ? 'bg-[#2a2a2a] rounded-tl-none'
                  : 'bg-[#FFB800] text-black rounded-tr-none'
              }`}
            >
              <p className="whitespace-pre-line break-words text-sm">
                {message.content}
              </p>
            </div>
            {message.type === 'user' && (
              <div className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center bg-[#FFB800]">
                <span className="text-black text-sm">👤</span>
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center bg-[#FFB800]/20">
              <span className="text-xl">🎨</span>
            </div>
            <div className="bg-[#2a2a2a] rounded-2xl rounded-tl-none px-4 py-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-[#FFB800] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-[#FFB800] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-[#FFB800] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-[#1a1a1a] bg-black p-4">
        {/* Options Buttons */}
        {options.length > 0 && (
          <div className="mb-3 flex flex-wrap justify-center gap-2 max-h-32 overflow-y-auto">
            {options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionClick(option)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  currentQuestion?.type === 'multi' && selectedOptions.includes(option.value)
                    ? 'bg-[#30D158] text-white'
                    : 'bg-[#1a1a1a] border border-[#2a2a2a] text-white hover:bg-[#2a2a2a]'
                }`}
              >
                {option.text}
              </button>
            ))}
          </div>
        )}

        {/* Continue Button for Multi-Select */}
        {currentQuestion?.type === 'multi' && selectedOptions.length > 0 && (
          <button
            onClick={handleContinue}
            className="w-full mb-3 bg-[#FFB800] text-black font-bold py-3 px-6 rounded-xl transition-all hover:bg-[#FFA000]"
          >
            Продолжить
          </button>
        )}

        {/* Text Input */}
        {currentQuestion?.type === 'text' || currentQuestion?.type === 'welcome' ? (
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={currentQuestion?.placeholder || 'Введите ваш ответ...'}
              className="flex-1 rounded-full py-3 px-4 bg-[#2a2a2a] text-white focus:outline-none focus:ring-2 focus:ring-[#FFB800]"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() && !currentQuestion?.optional}
              className="w-12 h-12 rounded-full bg-[#FFB800] flex items-center justify-center transition-all hover:bg-[#FFA000] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
