/**
 * ═══════════════════════════════════════════════════════════════════
 * CLIENTE CENTRALIZADO DA API GEMINI
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Gerencia todas as chamadas à API do Gemini de forma centralizada,
 * usando a chave armazenada nas variáveis de ambiente (Script Properties).
 * 
 * @version 1.0.0
 * @date 20/11/2024
 * @author Lab4XP Team
 * 
 * BENEFÍCIOS:
 * - Centralização: Todas as chamadas passam por aqui
 * - Segurança: Chave API gerenciada em um único lugar
 * - Manutenção: Fácil atualização de modelo ou configurações
 * - Monitoramento: Logs centralizados de uso
 * - Retry: Lógica de retry automática em caso de falha
 * 
 * ═══════════════════════════════════════════════════════════════════
 */

const GeminiAPIClient = {
  
  /**
   * Configurações padrão da API
   * @private
   */
  _config: {
    model: 'gemini-2.0-flash-exp',  // ✅ Modelo 2.0 - Funciona perfeitamente
    apiVersion: 'v1beta',
    baseUrl: 'https://generativelanguage.googleapis.com',
    defaultTemperature: 0.1,
    defaultMaxTokens: 8192,
    defaultTopK: 40,
    defaultTopP: 0.95,
    maxRetries: 3,
    retryDelay: 1000
  },
  
  /**
   * Cache de API Key para evitar múltiplas leituras
   * @private
   */
  _apiKeyCache: null,
  
  /**
   * Contador de chamadas para monitoramento
   * @private
   */
  _callCount: 0,
  
  /**
   * Obtém a API Key das variáveis de ambiente
   * @private
   * @returns {string} API Key do Gemini
   * @throws {Error} Se a chave não estiver configurada
   */
  _getAPIKey: function() {
    // Usa cache se disponível
    if (this._apiKeyCache) {
      return this._apiKeyCache;
    }
    
    // Busca das Script Properties
    const props = PropertiesService.getScriptProperties();
    const apiKey = props.getProperty('GEMINI_API_KEY');
    
    if (!apiKey) {
      throw new Error(
        '❌ GEMINI_API_KEY não configurada!\n\n' +
        'Configure executando:\n' +
        'PropertiesService.getScriptProperties().setProperty("GEMINI_API_KEY", "sua_chave_aqui")\n\n' +
        'Obtenha sua chave em: https://makersuite.google.com/app/apikey'
      );
    }
    
    // Armazena no cache
    this._apiKeyCache = apiKey;
    
    return apiKey;
  },
  
  /**
   * Constrói a URL completa da API
   * @private
   * @returns {string} URL da API
   */
  _buildURL: function() {
    const apiKey = this._getAPIKey();
    return `${this._config.baseUrl}/${this._config.apiVersion}/models/${this._config.model}:generateContent?key=${apiKey}`;
  },
  
  /**
   * Faz uma chamada à API do Gemini
   * 
   * @param {string} prompt - Texto do prompt para o Gemini
   * @param {Object} [options={}] - Opções adicionais
   * @param {number} [options.temperature] - Temperatura (0-1)
   * @param {number} [options.maxOutputTokens] - Máximo de tokens na resposta
   * @param {number} [options.topK] - Top K sampling
   * @param {number} [options.topP] - Top P sampling
   * @param {boolean} [options.parseJSON=false] - Tentar fazer parse do JSON na resposta
   * @param {boolean} [options.useSystemPrompt=true] - Usar system prompt para texto limpo
   * @param {string} [options.promptType='analise'] - Tipo de prompt: 'analise', 'chat', 'resumo'
   * @returns {string|Object} Resposta do Gemini (string ou objeto se parseJSON=true)
   * @throws {Error} Se a chamada falhar
   * 
   * @example
   * // Chamada simples
   * const resposta = GeminiAPIClient.call('Explique o que é JavaScript');
   * 
   * @example
   * // Com opções personalizadas
   * const resposta = GeminiAPIClient.call('Analise estes dados...', {
   *   temperature: 0.7,
   *   maxOutputTokens: 4096,
   *   parseJSON: true
   * });
   */
  call: function(prompt, options = {}) {
    if (!prompt || typeof prompt !== 'string') {
      throw new Error('❌ Prompt inválido. Deve ser uma string não vazia.');
    }
    
    // Incrementa contador
    this._callCount++;
    
    // Aplica system prompt se necessário
    let finalPrompt = prompt;
    if (options.useSystemPrompt !== false && !options.parseJSON) {
      const promptType = options.promptType || 'analise';
      let specificPrompt;
      
      switch(promptType) {
        case 'chat':
          specificPrompt = GeminiSystemPrompt.CHAT_INTERATIVO;
          break;
        case 'resumo':
          specificPrompt = GeminiSystemPrompt.RESUMO_EXECUTIVO;
          break;
        default:
          specificPrompt = GeminiSystemPrompt.ANALISE_DADOS;
      }
      
      finalPrompt = GeminiSystemPrompt.build(specificPrompt, prompt);
    }
    
    // Mescla opções com padrões
    const config = {
      temperature: options.temperature ?? this._config.defaultTemperature,
      maxOutputTokens: options.maxOutputTokens ?? this._config.defaultMaxTokens,
      topK: options.topK ?? this._config.defaultTopK,
      topP: options.topP ?? this._config.defaultTopP
    };
    
    // Prepara payload
    const payload = {
      contents: [{
        parts: [{
          text: finalPrompt
        }]
      }],
      generationConfig: config
    };
    
    // Opções da requisição
    const fetchOptions = {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    };
    
    // Log da chamada
    Logger.log(`🤖 Gemini API Call #${this._callCount}`);
    Logger.log(`   Model: ${this._config.model}`);
    Logger.log(`   Temperature: ${config.temperature}`);
    Logger.log(`   Prompt length: ${finalPrompt.length} chars`);
    Logger.log(`   System Prompt: ${options.useSystemPrompt !== false ? 'SIM' : 'NÃO'}`);
    
    // Executa com retry
    return this._executeWithRetry(() => {
      const url = this._buildURL();
      const response = UrlFetchApp.fetch(url, fetchOptions);
      return this._processResponse(response, options.parseJSON, options.useSystemPrompt !== false);
    });
  },
  
  /**
   * Executa uma função com retry automático
   * @private
   * @param {Function} fn - Função para executar
   * @returns {*} Resultado da função
   * @throws {Error} Se todas as tentativas falharem
   */
  _executeWithRetry: function(fn) {
    let lastError;
    
    for (let attempt = 1; attempt <= this._config.maxRetries; attempt++) {
      try {
        return fn();
      } catch (error) {
        lastError = error;
        Logger.log(`⚠️ Tentativa ${attempt}/${this._config.maxRetries} falhou: ${error.message}`);
        
        // Se não for a última tentativa, aguarda antes de tentar novamente
        if (attempt < this._config.maxRetries) {
          const delay = this._config.retryDelay * attempt; // Backoff exponencial
          Logger.log(`⏳ Aguardando ${delay}ms antes da próxima tentativa...`);
          Utilities.sleep(delay);
        }
      }
    }
    
    throw new Error(`❌ Falha após ${this._config.maxRetries} tentativas: ${lastError.message}`);
  },
  
  /**
   * Processa a resposta da API
   * @private
   * @param {HTTPResponse} response - Resposta HTTP
   * @param {boolean} parseJSON - Se deve fazer parse do JSON
   * @param {boolean} sanitize - Se deve sanitizar a resposta
   * @returns {string|Object} Texto ou objeto parseado
   * @throws {Error} Se a resposta indicar erro
   */
  _processResponse: function(response, parseJSON, sanitize = true) {
    const responseCode = response.getResponseCode();
    const responseText = response.getContentText();
    
    // Verifica código de resposta
    if (responseCode !== 200) {
      let errorMessage = `Erro HTTP ${responseCode}`;
      
      try {
        const errorData = JSON.parse(responseText);
        if (errorData.error && errorData.error.message) {
          errorMessage += `: ${errorData.error.message}`;
        }
      } catch (e) {
        errorMessage += `: ${responseText}`;
      }
      
      throw new Error(errorMessage);
    }
    
    // Parse da resposta
    let result;
    try {
      result = JSON.parse(responseText);
    } catch (e) {
      throw new Error(`Erro ao fazer parse da resposta: ${e.message}`);
    }
    
    // Valida estrutura da resposta
    if (!result.candidates || result.candidates.length === 0) {
      throw new Error('Nenhuma resposta gerada pelo Gemini');
    }
    
    // Extrai texto
    let text = result.candidates[0].content.parts[0].text;
    
    if (!text) {
      throw new Error('Resposta vazia do Gemini');
    }
    
    Logger.log(`✅ Resposta recebida: ${text.length} chars`);
    
    // Se não precisa fazer parse de JSON, processa e retorna o texto
    if (!parseJSON) {
      // Aplica sanitização se necessário
      if (sanitize) {
        const processed = GeminiSystemPrompt.process(text);
        
        if (!processed.valid) {
          Logger.log('⚠️ Resposta com problemas detectados:');
          processed.issues.forEach(issue => Logger.log(`   - ${issue}`));
        }
        
        return processed.text;
      }
      
      return text;
    }
    
    // Tenta extrair e fazer parse do JSON
    return this._extractJSON(text);
  },
  
  /**
   * Extrai e faz parse de JSON da resposta
   * @private
   * @param {string} text - Texto da resposta
   * @returns {Object} Objeto JSON parseado
   * @throws {Error} Se não conseguir fazer parse
   */
  _extractJSON: function(text) {
    let jsonText = text.trim();
    
    // Remove markdown se presente
    jsonText = jsonText.replace(/```json\s*|\s*```/g, '').trim();
    
    // Tenta extrair apenas o objeto JSON se houver texto ao redor
    const firstBrace = jsonText.indexOf('{');
    const lastBrace = jsonText.lastIndexOf('}');
    
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      jsonText = jsonText.substring(firstBrace, lastBrace + 1);
    }
    
    try {
      return JSON.parse(jsonText);
    } catch (e) {
      Logger.log('❌ Erro ao fazer parse do JSON: ' + e.message);
      Logger.log('Texto recebido: ' + text);
      throw new Error('Falha ao fazer parse do JSON da resposta');
    }
  },
  
  /**
   * Limpa o cache da API Key (útil após atualizar a chave)
   */
  clearCache: function() {
    this._apiKeyCache = null;
    Logger.log('🧹 Cache da API Key limpo');
  },
  
  /**
   * Obtém estatísticas de uso
   * @returns {Object} Estatísticas
   */
  getStats: function() {
    return {
      totalCalls: this._callCount,
      model: this._config.model,
      apiVersion: this._config.apiVersion,
      hasAPIKey: !!this._apiKeyCache
    };
  },
  
  /**
   * Testa a conexão com a API
   * @returns {Object} Resultado do teste
   */
  test: function() {
    try {
      const startTime = new Date().getTime();
      const response = this.call('Responda apenas: OK');
      const duration = new Date().getTime() - startTime;
      
      return {
        success: true,
        duration: duration,
        response: response,
        model: this._config.model
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  },
  
  /**
   * Atualiza configurações do cliente
   * @param {Object} newConfig - Novas configurações
   */
  configure: function(newConfig) {
    Object.assign(this._config, newConfig);
    Logger.log('⚙️ Configurações atualizadas');
  },
  
  /**
   * Obtém configurações atuais
   * @returns {Object} Configurações
   */
  getConfig: function() {
    return { ...this._config };
  }
};

/**
 * ═══════════════════════════════════════════════════════════════════
 * FUNÇÕES DE COMPATIBILIDADE (WRAPPERS)
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Mantém compatibilidade com código existente
 */

/**
 * Obtém a API Key do Gemini (wrapper para compatibilidade)
 * @returns {string} API Key
 */
function getGeminiAPIKey() {
  return GeminiAPIClient._getAPIKey();
}

/**
 * Obtém a temperatura configurada (wrapper para compatibilidade)
 * @returns {number} Temperatura padrão
 */
function getGeminiTemperature() {
  return GeminiAPIClient._config.defaultTemperature;
}

/**
 * ═══════════════════════════════════════════════════════════════════
 * FUNÇÕES DE TESTE
 * ═══════════════════════════════════════════════════════════════════
 */

/**
 * Testa o cliente da API Gemini
 */
function testarGeminiAPIClient() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('🧪 TESTE DO CLIENTE GEMINI API');
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  // 1. Teste de configuração
  console.log('1️⃣ Testando configuração...');
  try {
    const apiKey = GeminiAPIClient._getAPIKey();
    console.log(`   ✅ API Key configurada: ${apiKey.substring(0, 20)}...`);
  } catch (error) {
    console.log(`   ❌ Erro: ${error.message}`);
    return;
  }
  
  // 2. Teste de conexão
  console.log('\n2️⃣ Testando conexão...');
  const testResult = GeminiAPIClient.test();
  if (testResult.success) {
    console.log(`   ✅ Conexão OK (${testResult.duration}ms)`);
    console.log(`   Resposta: ${testResult.response}`);
  } else {
    console.log(`   ❌ Erro: ${testResult.error}`);
    return;
  }
  
  // 3. Teste de chamada simples
  console.log('\n3️⃣ Testando chamada simples...');
  try {
    const resposta = GeminiAPIClient.call('Diga olá em português');
    console.log(`   ✅ Resposta: ${resposta.substring(0, 100)}...`);
  } catch (error) {
    console.log(`   ❌ Erro: ${error.message}`);
  }
  
  // 4. Teste de parse JSON
  console.log('\n4️⃣ Testando parse de JSON...');
  try {
    const prompt = 'Retorne um JSON com: {"status": "ok", "mensagem": "teste"}';
    const resposta = GeminiAPIClient.call(prompt, { parseJSON: true });
    console.log(`   ✅ JSON parseado:`, resposta);
  } catch (error) {
    console.log(`   ❌ Erro: ${error.message}`);
  }
  
  // 5. Estatísticas
  console.log('\n5️⃣ Estatísticas de uso:');
  const stats = GeminiAPIClient.getStats();
  console.log(`   Total de chamadas: ${stats.totalCalls}`);
  console.log(`   Modelo: ${stats.model}`);
  console.log(`   Versão da API: ${stats.apiVersion}`);
  
  console.log('\n═══════════════════════════════════════════════════════════════════');
  console.log('✅ TESTE CONCLUÍDO');
  console.log('═══════════════════════════════════════════════════════════════════');
}
