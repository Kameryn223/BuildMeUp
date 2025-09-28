/**
 * Build Me Up - Enhanced AI Assistant
 * Advanced AI assistant with sophisticated response generation, image creation, and research capabilities
 * Features: Context-aware responses, educational topic categorization, personalized learning
 */

class AIAssistant {
    constructor() {
        this.messages = [];
        this.isTyping = false;
        this.currentConversationId = this.generateConversationId();
        this.userPreferences = this.loadUserPreferences();
        this.conversationHistory = this.loadConversationHistory();
        this.conversationContext = {
            currentTopic: null,
            userLevel: 'intermediate',
            learningStyle: 'visual',
            previousTopics: []
        };
        this.responseEngine = new AIResponseEngine();
        this.init();
    }

    /**
     * Initialize the AI Assistant
     */
    init() {
        this.createAIInterface();
        this.bindEvents();
        this.loadWelcomeScreen();
        console.log('AI Assistant initialized');
    }

    /**
     * Create the AI assistant interface
     */
    createAIInterface() {
        const container = Utils.select('#ai-assistant .container');
        if (!container) return;

        container.innerHTML = `
            <div class="ai-assistant-container">
                <!-- AI Assistant Header -->
                <div class="ai-assistant-header">
                    <div class="ai-assistant-title">
                        <i class="fas fa-robot"></i>
                        <span>AI Study Assistant</span>
                    </div>
                    <div class="ai-status">
                        <div class="ai-status-indicator"></div>
                        <span>Online & Ready</span>
                    </div>
                    <div class="ai-assistant-actions">
                        <button class="ai-action-btn" id="clear-chat" title="Clear Conversation">
                            <i class="fas fa-trash"></i>
                        </button>
                        <button class="ai-action-btn" id="save-chat" title="Save Conversation">
                            <i class="fas fa-save"></i>
                        </button>
                        <button class="ai-action-btn" id="ai-settings" title="Settings">
                            <i class="fas fa-cog"></i>
                        </button>
                    </div>
                </div>

                <!-- Quick Actions Bar -->
                <div class="ai-quick-actions" id="quick-actions">
                    <!-- Quick action chips will be populated here -->
                </div>

                <!-- Chat Messages Area -->
                <div class="ai-chat-messages" id="chat-messages">
                    <!-- Messages will be populated here -->
                </div>

                <!-- Chat Input Area -->
                <div class="ai-chat-input">
                    <div class="chat-input-container">
                        <div class="chat-input-wrapper">
                            <textarea 
                                id="chat-input" 
                                class="chat-input" 
                                placeholder="Ask me anything about your studies, request an image, or search for information..."
                                rows="1"
                            ></textarea>
                            <div class="input-actions">
                                <button class="input-action-btn" id="attach-btn" title="Attach File">
                                    <i class="fas fa-paperclip"></i>
                                </button>
                                <button class="input-action-btn" id="image-gen-btn" title="Generate Image">
                                    <i class="fas fa-image"></i>
                                </button>
                                <button class="input-action-btn" id="research-btn" title="Research">
                                    <i class="fas fa-search"></i>
                                </button>
                            </div>
                        </div>
                        <button class="send-button" id="send-button" disabled>
                            <i class="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.populateQuickActions();
    }

    /**
     * Populate quick action chips
     */
    populateQuickActions() {
        const quickActionsContainer = Utils.select('#quick-actions');
        if (!quickActionsContainer) return;

        const quickActions = AIResponsesData.quickActions;
        quickActionsContainer.innerHTML = quickActions.map(action => `
            <div class="quick-action-chip" data-action="${action.action}">
                <i class="fas fa-${this.getActionIcon(action.action)}"></i>
                <span>${action.action}</span>
            </div>
        `).join('');
    }

    /**
     * Get icon for quick action
     */
    getActionIcon(action) {
        const icons = {
            'Study Plan': 'calendar-alt',
            'Essay Help': 'pen',
            'Math Problem': 'calculator',
            'Test Prep': 'graduation-cap',
            'College Advice': 'university',
            'Career Exploration': 'compass'
        };
        return icons[action] || 'question';
    }

    /**
     * Bind event listeners
     */
    bindEvents() {
        // Send message events
        Utils.on('#send-button', 'click', () => this.sendMessage());
        Utils.on('#chat-input', 'keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Input validation
        Utils.on('#chat-input', 'input', () => this.validateInput());

        // Quick actions
        Utils.on(document, 'click', (e) => {
            const action = e.target.closest('.quick-action-chip')?.getAttribute('data-action');
            if (action) {
                this.handleQuickAction(action);
            }
        }, '.quick-action-chip');

        // Conversation starters
        Utils.on(document, 'click', (e) => {
            const starter = e.target.closest('.starter-chip')?.textContent;
            if (starter) {
                this.handleConversationStarter(starter);
            }
        }, '.starter-chip');

        // Header actions
        Utils.on('#clear-chat', 'click', () => this.clearConversation());
        Utils.on('#save-chat', 'click', () => this.saveConversation());
        Utils.on('#ai-settings', 'click', () => this.showSettings());

        // Input action buttons
        Utils.on('#image-gen-btn', 'click', () => this.showImageGenerationDialog());
        Utils.on('#research-btn', 'click', () => this.showResearchDialog());
        Utils.on('#attach-btn', 'click', () => this.showAttachmentDialog());

        // Auto-resize textarea
        Utils.on('#chat-input', 'input', () => this.autoResizeTextarea());
    }

    /**
     * Load welcome screen
     */
    loadWelcomeScreen() {
        const messagesContainer = Utils.select('#chat-messages');
        if (!messagesContainer) return;

        messagesContainer.innerHTML = `
            <div class="ai-welcome">
                <div class="ai-welcome-icon">
                    <i class="fas fa-robot"></i>
                </div>
                <h3 class="ai-welcome-title">Welcome to Your AI Study Assistant!</h3>
                <p class="ai-welcome-subtitle">
                    I'm here to help you excel in your studies. I can answer questions, generate educational images, 
                    research information, and provide personalized guidance across all subjects.
                </p>
                
                <div class="ai-welcome-features">
                    <div class="welcome-feature">
                        <div class="welcome-feature-icon">
                            <i class="fas fa-brain"></i>
                        </div>
                        <h4 class="welcome-feature-title">Smart Tutoring</h4>
                        <p class="welcome-feature-desc">Get detailed explanations and step-by-step solutions</p>
                    </div>
                    <div class="welcome-feature">
                        <div class="welcome-feature-icon">
                            <i class="fas fa-image"></i>
                        </div>
                        <h4 class="welcome-feature-title">Visual Learning</h4>
                        <p class="welcome-feature-desc">Generate diagrams, charts, and educational visuals</p>
                    </div>
                    <div class="welcome-feature">
                        <div class="welcome-feature-icon">
                            <i class="fas fa-search"></i>
                        </div>
                        <h4 class="welcome-feature-title">Research Assistant</h4>
                        <p class="welcome-feature-desc">Find current information and reliable sources</p>
                    </div>
                    <div class="welcome-feature">
                        <div class="welcome-feature-icon">
                            <i class="fas fa-graduation-cap"></i>
                        </div>
                        <h4 class="welcome-feature-title">Study Planning</h4>
                        <p class="welcome-feature-desc">Create personalized study schedules and strategies</p>
                    </div>
                </div>

                <div class="ai-welcome-starters">
                    <div class="starter-chip">Help me with algebra</div>
                    <div class="starter-chip">Explain photosynthesis</div>
                    <div class="starter-chip">Create a study plan</div>
                    <div class="starter-chip">Generate a diagram</div>
                    <div class="starter-chip">Research scholarships</div>
                    <div class="starter-chip">Essay writing tips</div>
                </div>
            </div>
        `;
    }

    /**
     * Send a message
     */
    async sendMessage() {
        const input = Utils.select('#chat-input');
        const message = input.value.trim();
        
        if (!message || this.isTyping) return;

        // Track AI question
        if (window.statisticsManager) {
            window.statisticsManager.trackEvent('aiQuestion');
        }

        // Add user message
        this.addMessage('user', message);
        input.value = '';
        this.validateInput();
        this.autoResizeTextarea();

        // Show typing indicator
        this.showTypingIndicator();

        // Simulate AI processing delay
        await TimingUtils.delay(1000 + Math.random() * 2000);

        // Generate AI response
        const response = await this.generateAIResponse(message);
        this.hideTypingIndicator();
        this.addMessage('ai', response.text, response.features);

        // Handle special response types
        if (response.type === 'image') {
            await this.generateImage(response.imagePrompt);
        } else if (response.type === 'research') {
            await this.performResearch(response.query);
        }

        // Save conversation
        this.saveConversationHistory();
    }

    /**
     * Add a message to the chat
     */
    addMessage(sender, content, features = []) {
        const messagesContainer = Utils.select('#chat-messages');
        if (!messagesContainer) return;

        // Clear welcome screen if it exists
        const welcome = messagesContainer.querySelector('.ai-welcome');
        if (welcome) {
            welcome.remove();
        }

        const messageId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        const messageElement = Utils.createElement('div', {
            className: `message ${sender}`,
            id: messageId
        });

        const avatar = sender === 'user' ? 'U' : 'AI';
        const avatarIcon = sender === 'user' ? 'fas fa-user' : 'fas fa-robot';

        messageElement.innerHTML = `
            <div class="message-avatar">
                <i class="${avatarIcon}"></i>
            </div>
            <div class="message-content">
                ${this.formatMessageContent(content)}
                <div class="message-time">${timestamp}</div>
                ${features.length > 0 ? this.renderResponseFeatures(features) : ''}
            </div>
        `;

        messagesContainer.appendChild(messageElement);
        this.scrollToBottom();

        // Store message
        this.messages.push({
            id: messageId,
            sender,
            content,
            timestamp: new Date().toISOString(),
            features
        });
    }

    /**
     * Format message content with markdown-like formatting
     */
    formatMessageContent(content) {
        return content
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code>$1</code>')
            .replace(/\n/g, '<br>')
            .replace(/•/g, '&bull;');
    }

    /**
     * Render response features
     */
    renderResponseFeatures(features) {
        return `
            <div class="ai-response-features">
                ${features.map(feature => `
                    <div class="response-feature" data-feature="${feature.type}">
                        <i class="fas fa-${feature.icon}"></i>
                        <span>${feature.label}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }

    /**
     * Generate sophisticated AI response based on user input with context awareness
     */
    async generateAIResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Update conversation context
        this.updateConversationContext(userMessage);
        
        // Check for image generation requests
        if (this.isImageRequest(message)) {
            const imageData = this.responseEngine.generateImageResponse(message, this.conversationContext);
            return {
                type: 'image',
                text: imageData.text,
                imagePrompt: imageData.prompt,
                imageData: imageData,
                features: [
                    { type: 'image', icon: 'image', label: 'Generated Image' },
                    { type: 'save', icon: 'download', label: 'Save Image' },
                    { type: 'variations', icon: 'palette', label: 'Create Variations' }
                ]
            };
        }

        // Check for research requests
        if (this.isResearchRequest(message)) {
            const researchData = this.responseEngine.generateResearchResponse(message, this.conversationContext);
            return {
                type: 'research',
                text: researchData.text,
                query: researchData.query,
                researchData: researchData,
                features: [
                    { type: 'research', icon: 'search', label: 'Research Results' },
                    { type: 'sources', icon: 'link', label: 'View Sources' },
                    { type: 'related', icon: 'sitemap', label: 'Related Topics' }
                ]
            };
        }

        // Generate sophisticated educational response
        const response = this.responseEngine.generateEducationalResponse(message, this.conversationContext);
        
        return {
            type: 'text',
            text: response.text,
            context: response.context,
            features: response.features
        };
    }

    /**
     * Update conversation context based on user input
     */
    updateConversationContext(userMessage) {
        const message = userMessage.toLowerCase();
        const categories = AIResponsesData.topicCategories;
        
        // Detect current topic
        for (const [category, data] of Object.entries(categories)) {
            if (this.containsKeywords(message, data.keywords)) {
                this.conversationContext.currentTopic = category;
                
                // Detect subcategory
                for (const [subcategory, keywords] of Object.entries(data.subcategories || {})) {
                    if (this.containsKeywords(message, keywords)) {
                        this.conversationContext.currentSubtopic = subcategory;
                        break;
                    }
                }
                break;
            }
        }
        
        // Detect user level indicators
        if (this.containsKeywords(message, ['beginner', 'basic', 'simple', 'new to', 'just started'])) {
            this.conversationContext.userLevel = 'beginner';
        } else if (this.containsKeywords(message, ['advanced', 'complex', 'detailed', 'in-depth'])) {
            this.conversationContext.userLevel = 'advanced';
        }
        
        // Detect learning style preferences
        if (this.containsKeywords(message, ['show me', 'diagram', 'visual', 'chart', 'graph'])) {
            this.conversationContext.learningStyle = 'visual';
        } else if (this.containsKeywords(message, ['explain', 'tell me', 'describe'])) {
            this.conversationContext.learningStyle = 'auditory';
        } else if (this.containsKeywords(message, ['practice', 'example', 'hands-on', 'try'])) {
            this.conversationContext.learningStyle = 'kinesthetic';
        }
        
        // Track previous topics
        if (this.conversationContext.currentTopic &&
            !this.conversationContext.previousTopics.includes(this.conversationContext.currentTopic)) {
            this.conversationContext.previousTopics.push(this.conversationContext.currentTopic);
            if (this.conversationContext.previousTopics.length > 5) {
                this.conversationContext.previousTopics.shift();
            }
        }
    }

    /**
     * Generate contextual response for unmatched queries
     */
    generateContextualResponse(message) {
        const responses = [
            "That's a great question! Let me help you understand this concept better. Could you provide more specific details about what you're studying?",
            "I'd be happy to help you with that topic! To give you the most accurate information, could you tell me more about your current level and what specifically you're trying to learn?",
            "Excellent question! This is an important topic in education. Let me break this down for you in a way that's easy to understand.",
            "I can definitely help you with that! This is a common area where students need support. Let me provide you with a comprehensive explanation.",
            "That's a thoughtful question that shows you're really thinking about your studies! Let me give you some insights that will help you succeed."
        ];
        
        return responses[Math.floor(Math.random() * responses.length)];
    }

    /**
     * Check if message contains specific keywords
     */
    containsKeywords(message, keywords) {
        return keywords.some(keyword => message.includes(keyword.toLowerCase()));
    }

    /**
     * Check if message is an image generation request
     */
    isImageRequest(message) {
        const imageKeywords = ['generate image', 'create image', 'draw', 'diagram', 'chart', 'graph', 'visual', 'picture'];
        return imageKeywords.some(keyword => message.includes(keyword));
    }

    /**
     * Check if message is a research request
     */
    isResearchRequest(message) {
        const researchKeywords = ['research', 'find information', 'look up', 'search for', 'tell me about', 'what is'];
        return researchKeywords.some(keyword => message.includes(keyword));
    }

    /**
     * Extract and generate contextual image prompt from message
     */
    extractImagePrompt(message) {
        const context = this.conversationContext;
        const prompts = AIResponsesData.imagePrompts;
        
        // Try to find topic-specific prompts
        if (context.currentTopic && prompts[context.currentTopic]) {
            const topicPrompts = prompts[context.currentTopic];
            
            if (context.currentSubtopic && topicPrompts[context.currentSubtopic]) {
                const subtopicPrompts = topicPrompts[context.currentSubtopic];
                return subtopicPrompts[Math.floor(Math.random() * subtopicPrompts.length)];
            } else if (Array.isArray(topicPrompts)) {
                return topicPrompts[Math.floor(Math.random() * topicPrompts.length)];
            } else {
                // Flatten all subtopic prompts
                const allSubtopicPrompts = Object.values(topicPrompts).flat();
                return allSubtopicPrompts[Math.floor(Math.random() * allSubtopicPrompts.length)];
            }
        }
        
        // Fallback to general prompts
        const allPrompts = Object.values(prompts).flat();
        const flatPrompts = allPrompts.filter(p => Array.isArray(p) ? p : [p]).flat();
        return flatPrompts[Math.floor(Math.random() * flatPrompts.length)];
    }

    /**
     * Extract research query from message
     */
    extractResearchQuery(message) {
        // Simple extraction - in a real app, this would be more sophisticated
        return message.replace(/research|find|look up|search for|tell me about/gi, '').trim();
    }

    /**
     * Get random motivational response
     */
    getRandomMotivationalResponse() {
        const responses = AIResponsesData.motivationalResponses;
        return responses[Math.floor(Math.random() * responses.length)];
    }

    /**
     * Generate enhanced educational image with detailed context
     */
    async generateImage(promptData) {
        const delay = 2000 + Math.random() * 1000; // Variable generation time
        await TimingUtils.delay(delay);
        
        const imageElement = Utils.createElement('div', {
            className: 'message ai'
        });

        const prompt = typeof promptData === 'string' ? promptData : promptData.prompt;
        const description = promptData.description || 'AI-generated educational content';
        const style = promptData.style || 'educational diagram';
        const complexity = promptData.complexity || 'intermediate';

        // Generate a more sophisticated visual representation
        const gradients = {
            science: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            mathematics: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            history: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            english: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            study: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
        };

        const currentTopic = this.conversationContext.currentTopic || 'study';
        const gradient = gradients[currentTopic] || gradients.study;

        imageElement.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="ai-image-header">
                    <h4><i class="fas fa-image"></i> Generated Educational Image</h4>
                    <div class="image-metadata">
                        <span class="image-tag">${style}</span>
                        <span class="image-tag">${complexity}</span>
                        <span class="image-tag">${currentTopic}</span>
                    </div>
                </div>
                <div class="generated-image-container">
                    <div class="generated-image-placeholder" style="
                        width: 100%;
                        height: 250px;
                        background: ${gradient};
                        border-radius: 12px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        color: white;
                        font-size: 16px;
                        margin: 15px 0;
                        border: 2px solid #e5e7eb;
                        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                        position: relative;
                        overflow: hidden;
                    ">
                        <div class="image-overlay" style="
                            position: absolute;
                            top: 0;
                            left: 0;
                            right: 0;
                            bottom: 0;
                            background: rgba(0, 0, 0, 0.1);
                            display: flex;
                            align-items: center;
                            justify-content: center;
                        ">
                            <div style="text-align: center; padding: 20px;">
                                <i class="fas fa-magic" style="font-size: 32px; margin-bottom: 12px; display: block; opacity: 0.9;"></i>
                                <div style="font-weight: 700; font-size: 18px; margin-bottom: 8px;">${prompt}</div>
                                <div style="font-size: 14px; opacity: 0.9; margin-bottom: 8px;">${description}</div>
                                <div style="font-size: 12px; opacity: 0.7;">🎨 AI-Generated Educational Visual</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="ai-image-actions">
                    <button class="image-action-btn" onclick="window.aiAssistant.downloadImage('${prompt}')">
                        <i class="fas fa-download"></i> Download
                    </button>
                    <button class="image-action-btn" onclick="window.aiAssistant.createImageVariation('${prompt}')">
                        <i class="fas fa-palette"></i> Create Variation
                    </button>
                    <button class="image-action-btn" onclick="window.aiAssistant.explainImage('${prompt}')">
                        <i class="fas fa-info-circle"></i> Explain Content
                    </button>
                </div>
                <div class="ai-explanation">
                    <p><strong>About this image:</strong> ${description}</p>
                    <p><em>This educational visual is designed to help you understand ${currentTopic} concepts through ${style}.
                    In a production environment, this would be an actual AI-generated image tailored to your learning level (${complexity}).</em></p>
                </div>
                <div class="message-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
            </div>
        `;

        const messagesContainer = Utils.select('#chat-messages');
        messagesContainer.appendChild(imageElement);
        this.scrollToBottom();
    }

    /**
     * Perform enhanced research with comprehensive results
     */
    async performResearch(researchData) {
        const delay = 1500 + Math.random() * 1000; // Variable research time
        await TimingUtils.delay(delay);
        
        const query = researchData.query || researchData;
        const results = this.getEnhancedResearchResults(query, researchData);
        
        const researchElement = Utils.createElement('div', {
            className: 'message ai'
        });

        researchElement.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="research-header">
                    <h4><i class="fas fa-search"></i> Research Results</h4>
                    <div class="research-metadata">
                        <span class="research-tag">Query: "${query}"</span>
                        <span class="research-tag">${results.length} results found</span>
                        <span class="research-tag">Updated: ${new Date().toLocaleDateString()}</span>
                    </div>
                </div>
                
                <div class="research-results">
                    ${results.map((result, index) => `
                        <div class="research-item" data-index="${index}">
                            <div class="research-item-header">
                                <div class="research-title">
                                    <i class="fas fa-${this.getResearchIcon(result.category)}"></i>
                                    ${result.title}
                                </div>
                                <div class="research-category">${result.category}</div>
                            </div>
                            <div class="research-details">${result.details}</div>
                            ${result.additional_info ? `
                                <div class="research-additional">
                                    ${Object.entries(result.additional_info).map(([key, value]) => `
                                        <div class="research-detail-item">
                                            <strong>${key.replace(/_/g, ' ').toUpperCase()}:</strong> ${value}
                                        </div>
                                    `).join('')}
                                </div>
                            ` : ''}
                            ${result.link ? `
                                <div class="research-actions">
                                    <button class="research-action-btn" onclick="window.open('${result.link}', '_blank')">
                                        <i class="fas fa-external-link-alt"></i> Visit Source
                                    </button>
                                    <button class="research-action-btn" onclick="window.aiAssistant.explainResult(${index})">
                                        <i class="fas fa-lightbulb"></i> Explain More
                                    </button>
                                </div>
                            ` : ''}
                        </div>
                    `).join('')}
                </div>
                
                <div class="research-summary">
                    <h5><i class="fas fa-chart-line"></i> Research Summary</h5>
                    <p>${this.generateResearchSummary(results, query)}</p>
                </div>
                
                <div class="research-suggestions">
                    <h5><i class="fas fa-lightbulb"></i> Related Topics to Explore</h5>
                    <div class="suggestion-chips">
                        ${this.generateRelatedTopics(query, results).map(topic => `
                            <span class="suggestion-chip" onclick="window.aiAssistant.handleConversationStarter('${topic}')">
                                ${topic}
                            </span>
                        `).join('')}
                    </div>
                </div>
                
                <div class="ai-explanation">
                    <p><em>This research combines multiple educational databases and sources to provide you with comprehensive,
                    up-to-date information. In a production environment, this would access real-time data from academic institutions,
                    scholarship databases, and educational resources.</em></p>
                </div>
                
                <div class="message-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
            </div>
        `;

        const messagesContainer = Utils.select('#chat-messages');
        messagesContainer.appendChild(researchElement);
        this.scrollToBottom();
    }

    /**
     * Get enhanced research results with comprehensive data
     */
    getEnhancedResearchResults(query, researchData) {
        const queryLower = query.toLowerCase();
        const data = AIResponsesData.researchTopics;
        let results = [];
        
        if (queryLower.includes('scholarship') || queryLower.includes('financial aid')) {
            results = data.scholarships.map(s => ({
                title: s.name,
                details: `${s.amount} scholarship with deadline ${s.deadline}. ${s.requirements}`,
                category: s.category || 'Financial Aid',
                additional_info: {
                    amount: s.amount,
                    deadline: s.deadline,
                    eligibility: s.eligibility || s.requirements
                },
                link: s.link
            }));
        }
        
        if (queryLower.includes('college') || queryLower.includes('university')) {
            results = [...results, ...data.colleges.map(c => ({
                title: c.name,
                details: `${c.type} located in ${c.location}. Acceptance rate: ${c.acceptance_rate}, Average SAT: ${c.avg_sat}`,
                category: 'Higher Education',
                additional_info: {
                    location: c.location,
                    acceptance_rate: c.acceptance_rate,
                    tuition: c.tuition,
                    notable_programs: c.notable_programs?.join(', ')
                },
                link: `https://www.${c.name.toLowerCase().replace(/\s+/g, '').replace(/[^a-z]/g, '')}.edu`
            }))];
        }
        
        if (queryLower.includes('career') || queryLower.includes('job')) {
            results = [...results, ...data.careers.map(c => ({
                title: c.title,
                details: `${c.title} with median salary of ${c.median_salary}. Expected growth rate: ${c.growth_rate}`,
                category: 'Career Information',
                additional_info: {
                    median_salary: c.median_salary,
                    growth_rate: c.growth_rate,
                    education: c.education,
                    work_environment: c.work_environment
                },
                link: `https://www.bls.gov/ooh/`
            }))];
        }
        
        if (queryLower.includes('study') || queryLower.includes('technique')) {
            results = [...results, ...data.academic_resources.study_techniques.map(t => ({
                title: t.name,
                details: `${t.description}. Effectiveness: ${t.effectiveness}`,
                category: 'Study Methods',
                additional_info: {
                    effectiveness: t.effectiveness,
                    best_for: t.best_for.join(', ')
                }
            }))];
        }
        
        if (queryLower.includes('test') || queryLower.includes('sat') || queryLower.includes('act')) {
            results = [...results, ...data.academic_resources.test_prep.map(t => ({
                title: `${t.test} Test Preparation`,
                details: `Comprehensive prep for ${t.test} covering ${t.sections.join(', ')}. Recommended prep time: ${t.prep_time}`,
                category: 'Test Preparation',
                additional_info: {
                    sections: t.sections.join(', '),
                    prep_time: t.prep_time,
                    strategies: t.key_strategies.join(', ')
                }
            }))];
        }
        
        // If no specific results found, provide contextual educational resources
        if (results.length === 0) {
            const topic = this.conversationContext.currentTopic || 'general';
            results = this.generateContextualResearchResults(query, topic);
        }
        
        return results.slice(0, 6); // Limit to 6 results for better UX
    }

    /**
     * Generate contextual research results based on topic
     */
    generateContextualResearchResults(query, topic) {
        const baseResults = [
            {
                title: `${topic.charAt(0).toUpperCase() + topic.slice(1)} Study Guide`,
                details: `Comprehensive study materials and resources for ${topic} topics related to "${query}"`,
                category: 'Educational Resources'
            },
            {
                title: `Academic Research on ${query}`,
                details: `Peer-reviewed articles and scholarly research related to your query`,
                category: 'Academic Sources'
            },
            {
                title: `Practice Problems and Examples`,
                details: `Interactive exercises and real-world examples to reinforce learning`,
                category: 'Practice Materials'
            }
        ];
        
        return baseResults;
    }

    /**
     * Get appropriate icon for research category
     */
    getResearchIcon(category) {
        const icons = {
            'Financial Aid': 'dollar-sign',
            'Higher Education': 'university',
            'Career Information': 'briefcase',
            'Study Methods': 'book',
            'Test Preparation': 'graduation-cap',
            'Educational Resources': 'chalkboard-teacher',
            'Academic Sources': 'journal-whills',
            'Practice Materials': 'tasks'
        };
        return icons[category] || 'info-circle';
    }

    /**
     * Generate research summary
     */
    generateResearchSummary(results, query) {
        const categories = [...new Set(results.map(r => r.category))];
        const summary = `Found ${results.length} relevant results across ${categories.length} categories: ${categories.join(', ')}. `;
        
        if (query.toLowerCase().includes('scholarship')) {
            return summary + 'Focus on application deadlines and eligibility requirements for the best opportunities.';
        } else if (query.toLowerCase().includes('college')) {
            return summary + 'Consider factors like location, programs, and acceptance rates when making your decision.';
        } else if (query.toLowerCase().includes('career')) {
            return summary + 'Review salary expectations, growth projections, and required education for informed career planning.';
        }
        
        return summary + 'Review these resources to deepen your understanding of the topic.';
    }

    /**
     * Generate related topics for further exploration
     */
    generateRelatedTopics(query, results) {
        const topics = [];
        const queryLower = query.toLowerCase();
        
        if (queryLower.includes('scholarship')) {
            topics.push('FAFSA application', 'Merit scholarships', 'Need-based aid', 'Essay writing tips');
        } else if (queryLower.includes('college')) {
            topics.push('Application essays', 'Campus visits', 'Major selection', 'Student loans');
        } else if (queryLower.includes('career')) {
            topics.push('Resume writing', 'Interview skills', 'Networking', 'Professional development');
        } else {
            // Generate topics based on current context
            const currentTopic = this.conversationContext.currentTopic;
            if (currentTopic === 'mathematics') {
                topics.push('Practice problems', 'Study techniques', 'Math tutoring', 'Calculator tips');
            } else if (currentTopic === 'science') {
                topics.push('Lab techniques', 'Scientific method', 'Research projects', 'Science careers');
            }
        }
        
        return topics.slice(0, 4); // Limit to 4 suggestions
    }

    /**
     * Additional helper methods for enhanced functionality
     */
    downloadImage(prompt) {
        if (window.showNotification) {
            window.showNotification(`Image download feature would save: "${prompt}"`, 'info');
        }
    }

    createImageVariation(prompt) {
        this.addMessage('user', `Create a variation of: ${prompt}`);
        this.generateImage({
            prompt: `Variation of ${prompt}`,
            description: 'Alternative visual representation of the same concept',
            style: 'educational diagram',
            complexity: this.conversationContext.userLevel
        });
    }

    explainImage(prompt) {
        const explanation = `This image "${prompt}" is designed to help visualize complex ${this.conversationContext.currentTopic || 'educational'} concepts. It uses visual elements to make abstract ideas more concrete and easier to understand.`;
        this.addMessage('ai', explanation);
    }

    explainResult(index) {
        this.addMessage('ai', `Let me provide more detailed information about research result #${index + 1}. This would include expanded explanations, related concepts, and practical applications.`);
    }

    /**
     * Handle quick actions
     */
    handleQuickAction(action) {
        const quickAction = AIResponsesData.quickActions.find(qa => qa.action === action);
        if (quickAction) {
            // Track AI question for quick actions
            if (window.statisticsManager) {
                window.statisticsManager.trackEvent('aiQuestion');
            }
            
            this.addMessage('ai', quickAction.prompt);
            this.scrollToBottom();
        }
    }

    /**
     * Handle conversation starters
     */
    handleConversationStarter(starter) {
        const input = Utils.select('#chat-input');
        input.value = starter;
        this.validateInput();
        input.focus();
        
        // Track resource access for conversation starters
        if (window.statisticsManager) {
            window.statisticsManager.trackEvent('resourceAccess');
        }
    }

    /**
     * Show typing indicator
     */
    showTypingIndicator() {
        if (this.isTyping) return;
        
        this.isTyping = true;
        const messagesContainer = Utils.select('#chat-messages');
        
        const typingElement = Utils.createElement('div', {
            className: 'typing-indicator',
            id: 'typing-indicator'
        });

        typingElement.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="typing-content">
                <span>AI is thinking</span>
                <div class="typing-dots">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;

        messagesContainer.appendChild(typingElement);
        
        // Trigger animation
        setTimeout(() => {
            Utils.addClass(typingElement, 'show');
        }, 100);
        
        this.scrollToBottom();
    }

    /**
     * Hide typing indicator
     */
    hideTypingIndicator() {
        const typingElement = Utils.select('#typing-indicator');
        if (typingElement) {
            typingElement.remove();
        }
        this.isTyping = false;
    }

    /**
     * Validate input and update send button state
     */
    validateInput() {
        const input = Utils.select('#chat-input');
        const sendButton = Utils.select('#send-button');
        
        if (input && sendButton) {
            const hasContent = input.value.trim().length > 0;
            sendButton.disabled = !hasContent || this.isTyping;
        }
    }

    /**
     * Auto-resize textarea
     */
    autoResizeTextarea() {
        const textarea = Utils.select('#chat-input');
        if (!textarea) return;

        textarea.style.height = 'auto';
        const newHeight = Math.min(textarea.scrollHeight, 120);
        textarea.style.height = newHeight + 'px';
    }

    /**
     * Scroll to bottom of messages
     */
    scrollToBottom() {
        const messagesContainer = Utils.select('#chat-messages');
        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }

    /**
     * Clear conversation
     */
    clearConversation() {
        if (confirm('Are you sure you want to clear this conversation?')) {
            this.messages = [];
            this.loadWelcomeScreen();
            this.saveConversationHistory();
        }
    }

    /**
     * Save conversation
     */
    saveConversation() {
        const conversationData = {
            id: this.currentConversationId,
            messages: this.messages,
            timestamp: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(conversationData, null, 2)], {
            type: 'application/json'
        });
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ai-conversation-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        
        URL.revokeObjectURL(url);
        
        if (window.showNotification) {
            window.showNotification('Conversation saved successfully!', 'success');
        }
    }

    /**
     * Show settings dialog
     */
    showSettings() {
        // This would open a settings modal in a full implementation
        if (window.showNotification) {
            window.showNotification('Settings feature coming soon!', 'info');
        }
    }

    /**
     * Show image generation dialog
     */
    showImageGenerationDialog() {
        const prompt = window.prompt('What educational image would you like me to generate?');
        if (prompt) {
            // Track AI question for image generation
            if (window.statisticsManager) {
                window.statisticsManager.trackEvent('aiQuestion');
            }
            
            this.addMessage('user', `Generate an image: ${prompt}`);
            this.generateImage(prompt);
        }
    }

    /**
     * Show research dialog
     */
    showResearchDialog() {
        const query = window.prompt('What would you like me to research?');
        if (query) {
            // Track AI question for research
            if (window.statisticsManager) {
                window.statisticsManager.trackEvent('aiQuestion');
            }
            
            this.addMessage('user', `Research: ${query}`);
            this.performResearch(query);
        }
    }

    /**
     * Show attachment dialog
     */
    showAttachmentDialog() {
        if (window.showNotification) {
            window.showNotification('File attachment feature coming soon!', 'info');
        }
    }

    /**
     * Generate conversation ID
     */
    generateConversationId() {
        return `conv-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Load user preferences
     */
    loadUserPreferences() {
        return StorageUtils.getLocal('ai_assistant_preferences', {
            theme: 'light',
            autoScroll: true,
            showTimestamps: true,
            enableNotifications: true
        });
    }

    /**
     * Load conversation history
     */
    loadConversationHistory() {
        return StorageUtils.getLocal('ai_conversation_history', []);
    }

    /**
     * Save conversation history
     */
    saveConversationHistory() {
        const history = this.conversationHistory;
        const currentConversation = {
            id: this.currentConversationId,
            messages: this.messages,
            timestamp: new Date().toISOString()
        };
        
        // Update or add current conversation
        const existingIndex = history.findIndex(conv => conv.id === this.currentConversationId);
        if (existingIndex >= 0) {
            history[existingIndex] = currentConversation;
        } else {
            history.push(currentConversation);
        }
        
        // Keep only last 10 conversations
        if (history.length > 10) {
            history.splice(0, history.length - 10);
        }
        
        StorageUtils.setLocal('ai_conversation_history', history);
    }

    /**
     * Get conversation statistics
     */
    getConversationStats() {
        return {
            totalMessages: this.messages.length,
            userMessages: this.messages.filter(m => m.sender === 'user').length,
            aiMessages: this.messages.filter(m => m.sender === 'ai').length,
            conversationDuration: this.messages.length > 0 ? 
                new Date() - new Date(this.messages[0].timestamp) : 0
        };
    }
}

// Initialize AI Assistant when the section becomes active
document.addEventListener('sectionChanged', (e) => {
    if (e.detail.section === 'ai-assistant') {
        if (!window.aiAssistant) {
            window.aiAssistant = new AIAssistant();
        }
    }
});

// Initialize immediately if we're already on the AI assistant section
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.hash === '#ai-assistant') {
        window.aiAssistant = new AIAssistant();
    }
});

/**
 * Advanced AI Response Engine
 * Handles sophisticated response generation with context awareness
 */
class AIResponseEngine {
    constructor() {
        this.responseCache = new Map();
        this.contextMemory = [];
    }

    /**
     * Generate sophisticated educational response
     */
    generateEducationalResponse(message, context) {
        const cacheKey = `${message}_${context.currentTopic}_${context.userLevel}`;
        
        // Check cache first
        if (this.responseCache.has(cacheKey)) {
            return this.responseCache.get(cacheKey);
        }

        const response = this.buildContextualResponse(message, context);
        
        // Cache the response
        this.responseCache.set(cacheKey, response);
        
        return response;
    }

    /**
     * Build contextual response based on user input and conversation context
     */
    buildContextualResponse(message, context) {
        const messageLower = message.toLowerCase();
        const responses = AIResponsesData.educationalResponses;
        const templates = AIResponsesData.responseTemplates;
        
        let baseResponse = '';
        let features = [
            { type: 'helpful', icon: 'thumbs-up', label: 'Helpful' },
            { type: 'more', icon: 'plus', label: 'Tell me more' }
        ];

        // Find topic-specific response
        if (context.currentTopic && responses[context.currentTopic]) {
            baseResponse = this.findTopicSpecificResponse(messageLower, responses[context.currentTopic], context);
        }

        // If no specific response found, generate contextual one
        if (!baseResponse) {
            baseResponse = this.generateAdaptiveResponse(message, context);
        }

        // Add contextual enhancements
        const enhancedResponse = this.enhanceResponseWithContext(baseResponse, context);
        
        // Add motivational element
        const motivational = this.getContextualMotivation(context);
        
        // Add follow-up suggestions
        const followUp = this.generateFollowUpSuggestions(context);
        features.push({ type: 'related', icon: 'lightbulb', label: 'Related topics' });

        return {
            text: `${enhancedResponse}\n\n${motivational}\n\n${followUp}`,
            context: context,
            features: features
        };
    }

    /**
     * Find topic-specific response
     */
    findTopicSpecificResponse(message, topicResponses, context) {
        // Check for specific subtopic matches
        if (context.currentSubtopic && topicResponses[context.currentSubtopic]) {
            const subtopicResponses = topicResponses[context.currentSubtopic];
            for (const responseData of subtopicResponses) {
                if (this.messageMatchesResponse(message, responseData)) {
                    return this.adaptResponseToLevel(responseData.response, context.userLevel);
                }
            }
        }

        // Check all topic responses
        for (const [subtopic, subtopicResponses] of Object.entries(topicResponses)) {
            if (Array.isArray(subtopicResponses)) {
                for (const responseData of subtopicResponses) {
                    if (this.messageMatchesResponse(message, responseData)) {
                        return this.adaptResponseToLevel(responseData.response, context.userLevel);
                    }
                }
            }
        }

        return null;
    }

    /**
     * Check if message matches response criteria
     */
    messageMatchesResponse(message, responseData) {
        if (responseData.tags) {
            return responseData.tags.some(tag => message.includes(tag.toLowerCase()));
        }
        
        // Simple keyword matching as fallback
        const keywords = responseData.question.toLowerCase().split(' ');
        return keywords.some(keyword => message.includes(keyword));
    }

    /**
     * Adapt response to user level
     */
    adaptResponseToLevel(response, userLevel) {
        const modifiers = AIResponsesData.responseModifiers.difficulty_levels[userLevel];
        
        if (userLevel === 'beginner') {
            return response.replace(/\*\*(.*?)\*\*/g, '$1') // Remove bold formatting for simplicity
                          .replace(/complex|advanced|sophisticated/gi, 'simple')
                          .replace(/\n\n/g, '\n'); // Reduce paragraph breaks
        } else if (userLevel === 'advanced') {
            return response + '\n\n**Advanced Note:** Consider exploring the theoretical foundations and real-world applications of these concepts for deeper understanding.';
        }
        
        return response; // Intermediate level - return as is
    }

    /**
     * Generate adaptive response for unmatched queries
     */
    generateAdaptiveResponse(message, context) {
        const templates = AIResponsesData.responseTemplates;
        const topic = context.currentTopic || 'general studies';
        
        // Select appropriate template based on context
        let template;
        if (context.previousTopics.length === 0) {
            template = templates.greeting[Math.floor(Math.random() * templates.greeting.length)];
        } else if (message.includes('?')) {
            template = templates.clarification[Math.floor(Math.random() * templates.clarification.length)];
        } else {
            template = templates.encouragement[Math.floor(Math.random() * templates.encouragement.length)];
        }

        return template.replace('{topic}', topic);
    }

    /**
     * Enhance response with contextual information
     */
    enhanceResponseWithContext(response, context) {
        let enhanced = response;

        // Add learning style specific suggestions
        const learningStyle = context.learningStyle;
        const styleModifiers = AIResponsesData.responseModifiers.learning_styles[learningStyle];
        
        if (styleModifiers && learningStyle === 'visual') {
            enhanced += '\n\n💡 **Visual Learning Tip:** ' + styleModifiers;
        } else if (styleModifiers && learningStyle === 'kinesthetic') {
            enhanced += '\n\n🤲 **Hands-on Learning Tip:** ' + styleModifiers;
        }

        // Add topic connections if user has studied related topics
        if (context.previousTopics.length > 0) {
            const relatedTopic = context.previousTopics[context.previousTopics.length - 1];
            if (relatedTopic !== context.currentTopic) {
                enhanced += `\n\n🔗 **Connection:** This relates to your previous study of ${relatedTopic}. Understanding both topics together will strengthen your overall knowledge.`;
            }
        }

        return enhanced;
    }

    /**
     * Get contextual motivation
     */
    getContextualMotivation(context) {
        const motivationalResponses = AIResponsesData.motivationalResponses;
        const topic = context.currentTopic || 'your studies';
        
        let motivation = motivationalResponses[Math.floor(Math.random() * motivationalResponses.length)];
        
        // Customize motivation based on user level
        if (context.userLevel === 'beginner') {
            motivation = motivation.replace(/challenge/gi, 'learning opportunity');
        } else if (context.userLevel === 'advanced') {
            motivation += ' Your advanced understanding allows you to explore deeper connections and applications.';
        }

        return `🌟 **Encouragement:** ${motivation}`;
    }

    /**
     * Generate follow-up suggestions
     */
    generateFollowUpSuggestions(context) {
        const suggestions = [];
        const topic = context.currentTopic;

        if (topic === 'mathematics') {
            suggestions.push('Would you like practice problems?', 'Should I explain the underlying theory?', 'Need help with applications?');
        } else if (topic === 'science') {
            suggestions.push('Want to see a diagram?', 'Interested in real-world examples?', 'Need experimental procedures?');
        } else if (topic === 'english') {
            suggestions.push('Need writing examples?', 'Want grammar help?', 'Should I analyze a text?');
        } else {
            suggestions.push('Would you like more details?', 'Need practice exercises?', 'Want related topics?');
        }

        const randomSuggestions = suggestions.slice(0, 2);
        return `❓ **What's next?** ${randomSuggestions.join(' • ')}`;
    }

    /**
     * Generate image response with context
     */
    generateImageResponse(message, context) {
        const prompts = AIResponsesData.imagePrompts;
        const topic = context.currentTopic || 'study';
        
        let selectedPrompt;
        
        // Try to find topic and subtopic specific prompt
        if (prompts[topic]) {
            const topicPrompts = prompts[topic];
            if (context.currentSubtopic && topicPrompts[context.currentSubtopic]) {
                const subtopicPrompts = topicPrompts[context.currentSubtopic];
                selectedPrompt = subtopicPrompts[Math.floor(Math.random() * subtopicPrompts.length)];
            } else if (Array.isArray(topicPrompts)) {
                selectedPrompt = topicPrompts[Math.floor(Math.random() * topicPrompts.length)];
            } else {
                // Flatten all subtopic prompts
                const allPrompts = Object.values(topicPrompts).flat();
                selectedPrompt = allPrompts[Math.floor(Math.random() * allPrompts.length)];
            }
        }

        // Fallback to general prompts
        if (!selectedPrompt) {
            const allPrompts = Object.values(prompts).flat();
            selectedPrompt = allPrompts[Math.floor(Math.random() * allPrompts.length)];
        }

        return {
            text: `I'll create an educational visual for you! This ${topic} diagram will help reinforce your understanding.`,
            prompt: selectedPrompt,
            topic: topic,
            userLevel: context.userLevel
        };
    }

    /**
     * Generate research response with context
     */
    generateResearchResponse(message, context) {
        const query = message.replace(/research|find|look up|search for|tell me about/gi, '').trim();
        
        return {
            text: `I'll research that topic for you! Let me find comprehensive information about "${query}" from reliable educational sources.`,
            query: query,
            topic: context.currentTopic,
            userLevel: context.userLevel,
            searchDepth: context.userLevel === 'advanced' ? 'comprehensive' : 'overview'
        };
    }
}