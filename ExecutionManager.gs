/**
 * ═══════════════════════════════════════════════════════════════════
 * GERENCIADOR DE EXECUÇÃO - Lab4XP
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Controla tempo de execução para respeitar limites do Google Apps Script:
 * - Limite gratuito: 6 minutos (360 segundos)
 * - Margem de segurança: 5 minutos (300 segundos)
 * - Checkpoint automático
 * - Retomada de execução
 * 
 * @version 1.0.0
 */

const ExecutionManager = {
  
  /**
   * Configurações de tempo
   */
  config: {
    MAX_EXECUTION_TIME: 300000,  // 5 minutos em ms (margem de segurança)
    WARNING_TIME: 240000,        // 4 minutos - aviso
    CHECKPOINT_INTERVAL: 60000   // 1 minuto - checkpoint
  },
  
  /**
   * Estado da execução
   */
  state: {
    startTime: null,
    lastCheckpoint: null,
    operationsCompleted: 0,
    currentOperation: null
  },
  
  /**
   * Inicia monitoramento de execução
   */
  start: function(operationName = 'Operação') {
    this.state.startTime = Date.now();
    this.state.lastCheckpoint = Date.now();
    this.state.operationsCompleted = 0;
    this.state.currentOperation = operationName;
    
    console.log(`⏱️ Iniciando: ${operationName}`);
    console.log(`⏱️ Tempo máximo: ${this.config.MAX_EXECUTION_TIME / 1000}s`);
  },
  
  /**
   * Verifica se ainda há tempo disponível
   * @param {number} estimatedTimeMs Tempo estimado para próxima operação
   * @return {boolean} True se há tempo suficiente
   */
  hasTime: function(estimatedTimeMs = 5000) {
    if (!this.state.startTime) return true;
    
    const elapsed = Date.now() - this.state.startTime;
    const remaining = this.config.MAX_EXECUTION_TIME - elapsed;
    
    return remaining > estimatedTimeMs;
  },
  
  /**
   * Obtém tempo decorrido em segundos
   */
  getElapsedTime: function() {
    if (!this.state.startTime) return 0;
    return Math.floor((Date.now() - this.state.startTime) / 1000);
  },
  
  /**
   * Obtém tempo restante em segundos
   */
  getRemainingTime: function() {
    if (!this.state.startTime) return this.config.MAX_EXECUTION_TIME / 1000;
    
    const elapsed = Date.now() - this.state.startTime;
    const remaining = this.config.MAX_EXECUTION_TIME - elapsed;
    
    return Math.max(0, Math.floor(remaining / 1000));
  },
  
  /**
   * Verifica se deve fazer checkpoint
   */
  shouldCheckpoint: function() {
    if (!this.state.lastCheckpoint) return false;
    
    const timeSinceCheckpoint = Date.now() - this.state.lastCheckpoint;
    return timeSinceCheckpoint >= this.config.CHECKPOINT_INTERVAL;
  },
  
  /**
   * Registra checkpoint
   */
  checkpoint: function(message = '') {
    this.state.lastCheckpoint = Date.now();
    
    const elapsed = this.getElapsedTime();
    const remaining = this.getRemainingTime();
    
    console.log(`📍 Checkpoint: ${elapsed}s decorridos, ${remaining}s restantes`);
    if (message) {
      console.log(`   ${message}`);
    }
    
    // Aviso se está próximo do limite
    if (remaining < 60) {
      console.log(`⚠️ AVISO: Menos de 1 minuto restante!`);
    }
  },
  
  /**
   * Incrementa contador de operações
   */
  incrementOperations: function() {
    this.state.operationsCompleted++;
    
    if (this.shouldCheckpoint()) {
      this.checkpoint(`${this.state.operationsCompleted} operações completadas`);
    }
  },
  
  /**
   * Finaliza monitoramento
   */
  finish: function() {
    const elapsed = this.getElapsedTime();
    
    console.log(`✅ Finalizado: ${this.state.currentOperation}`);
    console.log(`⏱️ Tempo total: ${elapsed}s`);
    console.log(`📊 Operações: ${this.state.operationsCompleted}`);
    
    // Reset
    this.state.startTime = null;
    this.state.lastCheckpoint = null;
    this.state.operationsCompleted = 0;
    this.state.currentOperation = null;
  },
  
  /**
   * Salva estado para retomada
   */
  saveState: function(data) {
    const props = PropertiesService.getScriptProperties();
    const state = {
      timestamp: Date.now(),
      operation: this.state.currentOperation,
      completed: this.state.operationsCompleted,
      data: data
    };
    
    props.setProperty('EXECUTION_STATE', JSON.stringify(state));
    console.log('💾 Estado salvo para retomada');
  },
  
  /**
   * Recupera estado salvo
   */
  loadState: function() {
    const props = PropertiesService.getScriptProperties();
    const stateStr = props.getProperty('EXECUTION_STATE');
    
    if (!stateStr) return null;
    
    try {
      const state = JSON.parse(stateStr);
      console.log(`📂 Estado recuperado: ${state.operation} (${state.completed} ops)`);
      return state;
    } catch (e) {
      console.log('⚠️ Erro ao recuperar estado:', e.message);
      return null;
    }
  },
  
  /**
   * Limpa estado salvo
   */
  clearState: function() {
    const props = PropertiesService.getScriptProperties();
    props.deleteProperty('EXECUTION_STATE');
    console.log('🗑️ Estado limpo');
  },
  
  /**
   * Executa operação com controle de tempo
   * @param {Function} fn Função a executar
   * @param {string} name Nome da operação
   * @param {number} estimatedTime Tempo estimado em ms
   * @return {Object} Resultado com status
   */
  execute: function(fn, name, estimatedTime = 5000) {
    // Valida função
    if (!fn || typeof fn !== 'function') {
      return {
        success: false,
        reason: 'invalid_function',
        message: 'fn deve ser uma função válida'
      };
    }
    
    if (!this.hasTime(estimatedTime)) {
      return {
        success: false,
        reason: 'timeout',
        message: 'Tempo insuficiente para executar operação'
      };
    }
    
    const startOp = Date.now();
    
    try {
      const result = fn();
      const duration = Date.now() - startOp;
      
      this.incrementOperations();
      
      return {
        success: true,
        result: result,
        duration: duration
      };
    } catch (error) {
      return {
        success: false,
        reason: 'error',
        message: error.message,
        error: error
      };
    }
  },
  
  /**
   * Processa array em lotes com controle de tempo
   * @param {Array} items Items a processar
   * @param {Function} processFn Função de processamento
   * @param {number} batchSize Tamanho do lote
   * @return {Object} Resultado do processamento
   */
  processBatch: function(items, processFn, batchSize = 10) {
    // Valida parâmetros
    if (!items || !Array.isArray(items)) {
      console.log('❌ Erro: items deve ser um array');
      return {
        processed: 0,
        failed: 0,
        completed: false,
        errors: ['items deve ser um array']
      };
    }
    
    if (!processFn || typeof processFn !== 'function') {
      console.log('❌ Erro: processFn deve ser uma função');
      return {
        processed: 0,
        failed: 0,
        completed: false,
        errors: ['processFn deve ser uma função']
      };
    }
    
    const results = {
      processed: 0,
      failed: 0,
      completed: false,
      errors: []
    };
    
    for (let i = 0; i < items.length; i += batchSize) {
      // Verifica tempo antes de cada lote
      if (!this.hasTime(10000)) { // 10s de margem
        console.log(`⏱️ Tempo esgotando. Processados: ${results.processed}/${items.length}`);
        this.saveState({ lastIndex: i, results: results });
        break;
      }
      
      const batch = items.slice(i, Math.min(i + batchSize, items.length));
      
      console.log(`📦 Processando lote ${Math.floor(i / batchSize) + 1} (${batch.length} items)`);
      
      batch.forEach((item, idx) => {
        try {
          processFn(item, i + idx);
          results.processed++;
          this.incrementOperations();
        } catch (error) {
          results.failed++;
          results.errors.push({
            index: i + idx,
            item: item,
            error: error.message
          });
        }
      });
      
      // Pequena pausa entre lotes
      if (i + batchSize < items.length) {
        Utilities.sleep(100);
      }
    }
    
    results.completed = (results.processed + results.failed) === items.length;
    
    return results;
  }
};

/**
 * ═══════════════════════════════════════════════════════════════════
 * FUNÇÕES AUXILIARES GLOBAIS
 * ═══════════════════════════════════════════════════════════════════
 */

/**
 * Executa função com timeout automático
 */
function executeWithTimeout(fn, name, maxTime = 300000) {
  // Valida parâmetros
  if (!fn || typeof fn !== 'function') {
    console.log('❌ Erro: fn deve ser uma função');
    return null;
  }
  
  if (!name) name = 'Operação';
  
  ExecutionManager.start(name);
  
  try {
    const result = fn();
    ExecutionManager.finish();
    return result;
  } catch (error) {
    console.log(`❌ Erro em ${name}:`, error.message);
    ExecutionManager.finish();
    throw error;
  }
}

/**
 * Divide operação grande em partes menores
 */
function splitLargeOperation(items, processFn, batchSize = 10) {
  // Valida parâmetros
  if (!items || !Array.isArray(items)) {
    console.log('❌ Erro: items deve ser um array');
    return null;
  }
  
  if (!processFn || typeof processFn !== 'function') {
    console.log('❌ Erro: processFn deve ser uma função');
    return null;
  }
  
  ExecutionManager.start('Operação em Lote');
  
  const result = ExecutionManager.processBatch(items, processFn, batchSize);
  
  ExecutionManager.finish();
  
  return result;
}

/**
 * Retoma execução interrompida
 */
function resumeExecution(processFn) {
  // Valida parâmetro
  if (!processFn || typeof processFn !== 'function') {
    console.log('❌ Erro: processFn deve ser uma função');
    return null;
  }
  
  const state = ExecutionManager.loadState();
  
  if (!state) {
    console.log('⚠️ Nenhum estado salvo para retomar');
    return null;
  }
  
  console.log(`🔄 Retomando: ${state.operation}`);
  
  ExecutionManager.start(state.operation);
  
  try {
    const result = processFn(state.data);
    ExecutionManager.clearState();
    ExecutionManager.finish();
    return result;
  } catch (error) {
    console.log('❌ Erro ao retomar:', error.message);
    ExecutionManager.finish();
    throw error;
  }
}

/**
 * Mostra status de execução
 */
function showExecutionStatus() {
  const elapsed = ExecutionManager.getElapsedTime();
  const remaining = ExecutionManager.getRemainingTime();
  const ops = ExecutionManager.state.operationsCompleted;
  
  const status = `⏱️ EXECUÇÃO\n\n` +
    `Operação: ${ExecutionManager.state.currentOperation || 'Nenhuma'}\n` +
    `Tempo decorrido: ${elapsed}s\n` +
    `Tempo restante: ${remaining}s\n` +
    `Operações: ${ops}\n\n` +
    `Limite: ${ExecutionManager.config.MAX_EXECUTION_TIME / 1000}s`;
  
  alertSafe('Status de Execução', status);
}
