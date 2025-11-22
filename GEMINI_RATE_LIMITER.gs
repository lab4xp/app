/**
 * ═══════════════════════════════════════════════════════════════════
 * RATE LIMITER PARA GEMINI API
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Controla automaticamente a taxa de requisições para evitar erro 429
 * 
 * @version 1.0.0
 * @date 20/11/2024
 * @author Lab4XP Team
 */

const GeminiRateLimiter = {
  
  /**
   * Configurações do rate limiter
   * @private
   */
  _config: {
    maxRequestsPerMinute: 10,  // Limite seguro (API permite 15)
    minDelayBetweenCalls: 6000, // 6 segundos = 10 req/min
    enabled: true
  },
  
  /**
   * Histórico de chamadas
   * @private
   */
  _callHistory: [],
  
  /**
   * Última chamada
   * @private
   */
  _lastCall: 0,
  
  /**
   * Verifica se pode fazer uma chamada agora
   * @returns {Object} {canCall: boolean, waitTime: number}
   */
  canCall: function() {
    if (!this._config.enabled) {
      return { canCall: true, waitTime: 0 };
    }
    
    const now = Date.now();
    
    // 1. Verificar delay mínimo desde última chamada
    const timeSinceLastCall = now - this._lastCall;
    if (timeSinceLastCall < this._config.minDelayBetweenCalls) {
      const waitTime = this._config.minDelayBetweenCalls - timeSinceLastCall;
      return { 
        canCall: false, 
        waitTime: waitTime,
        reason: 'Delay mínimo entre chamadas'
      };
    }
    
    // 2. Limpar histórico antigo (mais de 1 minuto)
    const oneMinuteAgo = now - 60000;
    this._callHistory = this._callHistory.filter(time => time > oneMinuteAgo);
    
    // 3. Verificar limite por minuto
    if (this._callHistory.length >= this._config.maxRequestsPerMinute) {
      const oldestCall = this._callHistory[0];
      const waitTime = 60000 - (now - oldestCall);
      return { 
        canCall: false, 
        waitTime: waitTime,
        reason: 'Limite de requisições por minuto atingido'
      };
    }
    
    return { canCall: true, waitTime: 0 };
  },
  
  /**
   * Aguarda até poder fazer uma chamada
   * @returns {number} Tempo aguardado em ms
   */
  wait: function() {
    const check = this.canCall();
    
    if (!check.canCall) {
      const seconds = Math.ceil(check.waitTime / 1000);
      console.log(`⏳ Rate Limiter: Aguardando ${seconds}s (${check.reason})`);
      Utilities.sleep(check.waitTime);
      return check.waitTime;
    }
    
    return 0;
  },
  
  /**
   * Registra uma chamada
   * @private
   */
  _registerCall: function() {
    const now = Date.now();
    this._callHistory.push(now);
    this._lastCall = now;
  },
  
  /**
   * Faz uma chamada à API com rate limiting
   * @param {string} prompt - Prompt para o Gemini
   * @param {Object} options - Opções da chamada
   * @returns {*} Resultado da chamada
   */
  call: function(prompt, options) {
    // Aguarda se necessário
    this.wait();
    
    // Faz a chamada
    const resultado = GeminiAPIClient.call(prompt, options);
    
    // Registra a chamada
    this._registerCall();
    
    return resultado;
  },
  
  /**
   * Testa a conexão com rate limiting
   * @returns {Object} Resultado do teste
   */
  test: function() {
    this.wait();
    const resultado = GeminiAPIClient.test();
    this._registerCall();
    return resultado;
  },
  
  /**
   * Obtém estatísticas do rate limiter
   * @returns {Object} Estatísticas
   */
  getStats: function() {
    const now = Date.now();
    const oneMinuteAgo = now - 60000;
    const recentCalls = this._callHistory.filter(time => time > oneMinuteAgo);
    
    return {
      enabled: this._config.enabled,
      maxRequestsPerMinute: this._config.maxRequestsPerMinute,
      minDelayBetweenCalls: this._config.minDelayBetweenCalls,
      callsInLastMinute: recentCalls.length,
      remainingCalls: this._config.maxRequestsPerMinute - recentCalls.length,
      lastCall: this._lastCall ? new Date(this._lastCall).toLocaleTimeString() : 'Nunca',
      canCallNow: this.canCall().canCall
    };
  },
  
  /**
   * Reseta o histórico de chamadas
   */
  reset: function() {
    this._callHistory = [];
    this._lastCall = 0;
    console.log('🔄 Rate Limiter resetado');
  },
  
  /**
   * Configura o rate limiter
   * @param {Object} config - Novas configurações
   */
  configure: function(config) {
    Object.assign(this._config, config);
    console.log('⚙️ Rate Limiter configurado:', this._config);
  },
  
  /**
   * Ativa/desativa o rate limiter
   * @param {boolean} enabled - Ativar ou desativar
   */
  setEnabled: function(enabled) {
    this._config.enabled = enabled;
    console.log(enabled ? '✅ Rate Limiter ativado' : '⚠️ Rate Limiter desativado');
  }
};

/**
 * ═══════════════════════════════════════════════════════════════════
 * FUNÇÕES DE CONVENIÊNCIA
 * ═══════════════════════════════════════════════════════════════════
 */

/**
 * Testa a API com rate limiting seguro
 */
function testarGeminiSeguro() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('🧪 TESTE SEGURO COM RATE LIMITING');
  console.log('═══════════════════════════════════════════════════════════════════');
  
  // Mostrar estatísticas antes
  const statsBefore = GeminiRateLimiter.getStats();
  console.log('\n📊 Estatísticas antes do teste:');
  console.log(`   Chamadas no último minuto: ${statsBefore.callsInLastMinute}`);
  console.log(`   Chamadas restantes: ${statsBefore.remainingCalls}`);
  console.log(`   Pode chamar agora: ${statsBefore.canCallNow ? 'Sim' : 'Não'}`);
  
  if (!statsBefore.canCallNow) {
    const check = GeminiRateLimiter.canCall();
    const seconds = Math.ceil(check.waitTime / 1000);
    console.log(`\n⏳ Precisa aguardar ${seconds}s antes de testar`);
    console.log(`   Motivo: ${check.reason}`);
    console.log('\n💡 Execute novamente após aguardar');
    console.log('═══════════════════════════════════════════════════════════════════');
    return;
  }
  
  // Fazer teste
  console.log('\n🔄 Testando conexão...');
  try {
    const resultado = GeminiRateLimiter.test();
    
    if (resultado.success) {
      console.log('\n✅ TESTE PASSOU!');
      console.log(`⏱️  Tempo de resposta: ${resultado.duration}ms`);
      console.log(`🤖 Modelo: ${resultado.model}`);
      console.log(`📝 Resposta: ${resultado.response}`);
    } else {
      console.log('\n❌ TESTE FALHOU');
      console.log(`Erro: ${resultado.error}`);
    }
  } catch (error) {
    console.log('\n❌ ERRO NO TESTE');
    console.log(`Erro: ${error.message}`);
  }
  
  // Mostrar estatísticas depois
  const statsAfter = GeminiRateLimiter.getStats();
  console.log('\n📊 Estatísticas após o teste:');
  console.log(`   Chamadas no último minuto: ${statsAfter.callsInLastMinute}`);
  console.log(`   Chamadas restantes: ${statsAfter.remainingCalls}`);
  console.log(`   Última chamada: ${statsAfter.lastCall}`);
  
  console.log('\n═══════════════════════════════════════════════════════════════════');
}

/**
 * Mostra estatísticas do rate limiter
 */
function verEstatisticasRateLimiter() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('📊 ESTATÍSTICAS DO RATE LIMITER');
  console.log('═══════════════════════════════════════════════════════════════════');
  
  const stats = GeminiRateLimiter.getStats();
  
  console.log('\n⚙️  Configuração:');
  console.log(`   Status: ${stats.enabled ? '✅ Ativado' : '⚠️ Desativado'}`);
  console.log(`   Máximo por minuto: ${stats.maxRequestsPerMinute} requisições`);
  console.log(`   Delay mínimo: ${stats.minDelayBetweenCalls / 1000}s`);
  
  console.log('\n📈 Uso Atual:');
  console.log(`   Chamadas no último minuto: ${stats.callsInLastMinute}`);
  console.log(`   Chamadas restantes: ${stats.remainingCalls}`);
  console.log(`   Última chamada: ${stats.lastCall}`);
  console.log(`   Pode chamar agora: ${stats.canCallNow ? '✅ Sim' : '⏳ Não'}`);
  
  if (!stats.canCallNow) {
    const check = GeminiRateLimiter.canCall();
    const seconds = Math.ceil(check.waitTime / 1000);
    console.log(`\n⏳ Aguarde ${seconds}s antes da próxima chamada`);
    console.log(`   Motivo: ${check.reason}`);
  }
  
  console.log('\n═══════════════════════════════════════════════════════════════════');
}

/**
 * Reseta o rate limiter (use com cuidado!)
 */
function resetarRateLimiter() {
  console.log('⚠️ Resetando Rate Limiter...');
  GeminiRateLimiter.reset();
  console.log('✅ Rate Limiter resetado');
  console.log('');
  console.log('💡 Isso não reseta a quota da API do Google!');
  console.log('   Aguarde 1 minuto antes de fazer novas requisições.');
}

/**
 * ═══════════════════════════════════════════════════════════════════
 * EXEMPLO DE USO
 * ═══════════════════════════════════════════════════════════════════
 * 
 * // 1. Testar com segurança
 * testarGeminiSeguro();
 * 
 * // 2. Ver estatísticas
 * verEstatisticasRateLimiter();
 * 
 * // 3. Usar em chamadas normais
 * const resposta = GeminiRateLimiter.call('Seu prompt aqui');
 * 
 * // 4. Configurar limites personalizados
 * GeminiRateLimiter.configure({
 *   maxRequestsPerMinute: 5,  // Mais conservador
 *   minDelayBetweenCalls: 12000  // 12 segundos
 * });
 * 
 * ═══════════════════════════════════════════════════════════════════
 */
