/**
 * ═══════════════════════════════════════════════════════════════════
 * SISTEMA DE LOGGING UNIFICADO - Lab4XP
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Sistema de logging profissional com:
 * - Níveis de log (DEBUG, INFO, WARN, ERROR, CRITICAL)
 * - Buffer em memória para performance
 * - Persistência opcional em planilha
 * - Notificações de erros críticos
 * - Estatísticas e relatórios
 * - Limpeza automática de logs antigos
 * 
 * @version 3.0.0
 * @author Lab4XP Team
 */

const Logger = {
  
  /**
   * Níveis de log
   */
  LEVELS: {
    DEBUG: 0,
    INFO: 1,
    WARN: 2,
    ERROR: 3,
    CRITICAL: 4
  },
  
  /**
   * Configurações
   * @private
   */
  _config: {
    minLevel: 1, // INFO por padrão
    saveToSheet: false, // Desabilitado por padrão para performance
    sheetName: 'System_Logs',
    includeTimestamp: true,
    includeStackTrace: false,
    maxLogsInSheet: 10000,
    notifyOnCritical: true
  },
  
  /**
   * Buffer de logs em memória (últimos 100)
   * @private
   */
  _buffer: [],
  _bufferMax: 100,
  
  /**
   * Cache da planilha de logs
   * @private
   */
  _logSheet: null,
  
  // ═══════════════════════════════════════════════════════════════════
  // MÉTODOS PÚBLICOS DE LOGGING
  // ═══════════════════════════════════════════════════════════════════
  
  /**
   * 🐛 Log de debug (desenvolvimento)
   */
  debug: function(message, data = null) {
    this._log('DEBUG', message, data);
  },
  
  /**
   * ℹ️ Log de informação
   */
  info: function(message, data = null) {
    this._log('INFO', message, data);
  },
  
  /**
   * ⚠️ Log de aviso
   */
  warn: function(message, data = null) {
    this._log('WARN', message, data);
  },
  
  /**
   * ❌ Log de erro
   */
  error: function(message, error = null) {
    const data = error ? {
      message: error.message || error.toString(),
      stack: error.stack || 'N/A'
    } : null;
    this._log('ERROR', message, data);
  },
  
  /**
   * 🚨 Log crítico (envia notificação)
   */
  critical: function(message, error = null) {
    const data = error ? {
      message: error.message || error.toString(),
      stack: error.stack || 'N/A'
    } : null;
    this._log('CRITICAL', message, data);
    
    // Notifica admin em casos críticos
    if (this._config.notifyOnCritical) {
      this._notifyCritical(message, data);
    }
  },
  
  /**
   * 🚀 Log de início de operação
   */
  startOperation: function(operation, params = null) {
    this.info(`🚀 Iniciando: ${operation}`, params);
  },
  
  /**
   * ✅ Log de fim de operação
   */
  endOperation: function(operation, result = null) {
    this.info(`✅ Concluído: ${operation}`, { 
      duration: result?.duration || 'N/A',
      status: result?.status || 'success'
    });
  },
  
  // ═══════════════════════════════════════════════════════════════════
  // MÉTODOS INTERNOS
  // ═══════════════════════════════════════════════════════════════════
  
  /**
   * Método interno de log
   * @private
   */
  _log: function(level, message, data) {
    // Verifica se deve logar este nível
    if (this.LEVELS[level] < this._config.minLevel) {
      return;
    }
    
    const entry = {
      timestamp: new Date(),
      level: level,
      message: message,
      data: data,
      user: this._getUser(),
      function: this._getCallerFunction()
    };
    
    // Adiciona ao buffer
    this._buffer.push(entry);
    if (this._buffer.length > this._bufferMax) {
      this._buffer.shift();
    }
    
    // Formata e exibe no console
    this._logToConsole(entry);
    
    // Salva em planilha se configurado
    if (this._config.saveToSheet) {
      this._saveToSheet(entry);
    }
  },
  
  /**
   * Exibe log no console
   * @private
   */
  _logToConsole: function(entry) {
    const emoji = this._getEmoji(entry.level);
    let output = `${emoji} [${entry.level}]`;
    
    if (this._config.includeTimestamp) {
      output += ` ${entry.timestamp.toLocaleTimeString('pt-BR')}`;
    }
    
    output += ` ${entry.message}`;
    
    console.log(output);
    
    if (entry.data) {
      console.log('   Dados:', JSON.stringify(entry.data, null, 2));
    }
  },
  
  /**
   * Retorna emoji para o nível
   * @private
   */
  _getEmoji: function(level) {
    const emojis = {
      'DEBUG': '🐛',
      'INFO': 'ℹ️',
      'WARN': '⚠️',
      'ERROR': '❌',
      'CRITICAL': '🚨'
    };
    return emojis[level] || '📝';
  },
  
  /**
   * Obtém usuário atual
   * @private
   */
  _getUser: function() {
    try {
      return Session.getActiveUser().getEmail() || 'Anonymous';
    } catch (e) {
      return 'System';
    }
  },
  
  /**
   * Obtém nome da função que chamou o logger
   * @private
   */
  _getCallerFunction: function() {
    try {
      const stack = new Error().stack;
      const lines = stack.split('\n');
      if (lines.length > 4) {
        const match = lines[4].match(/at (\w+)/);
        return match ? match[1] : 'Unknown';
      }
    } catch (e) {
      // Ignora erros
    }
    return 'Unknown';
  },
  
  /**
   * Salva log em planilha
   * @private
   */
  _saveToSheet: function(entry) {
    try {
      const sheet = this._getLogSheet();
      if (!sheet) return;
      
      const dataStr = entry.data ? JSON.stringify(entry.data) : '';
      
      sheet.appendRow([
        entry.timestamp,
        entry.level,
        entry.message,
        dataStr,
        entry.user,
        entry.function
      ]);
      
      // Limita o número de logs
      const lastRow = sheet.getLastRow();
      if (lastRow > this._config.maxLogsInSheet) {
        sheet.deleteRows(2, lastRow - this._config.maxLogsInSheet);
      }
      
    } catch (error) {
      console.error('⚠️ Erro ao salvar log em planilha:', error.message);
    }
  },
  
  /**
   * Retorna a planilha de logs (com cache)
   * @private
   */
  _getLogSheet: function() {
    if (this._logSheet) {
      return this._logSheet;
    }
    
    try {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      if (!ss) return null;
      
      let sheet = ss.getSheetByName(this._config.sheetName);
      
      if (!sheet) {
        sheet = ss.insertSheet(this._config.sheetName);
        sheet.appendRow(['Timestamp', 'Level', 'Message', 'Details', 'User', 'Function']);
        sheet.getRange(1, 1, 1, 6).setFontWeight('bold');
        sheet.getRange(1, 1, 1, 6).setBackground('#667eea');
        sheet.getRange(1, 1, 1, 6).setFontColor('#ffffff');
        sheet.setFrozenRows(1);
      }
      
      this._logSheet = sheet;
      return sheet;
      
    } catch (error) {
      console.error('⚠️ Erro ao obter planilha de logs:', error.message);
      return null;
    }
  },
  
  /**
   * Notifica admin sobre erro crítico
   * @private
   */
  _notifyCritical: function(message, data) {
    try {
      const adminEmail = Config.get('ADMIN_EMAIL');
      if (!adminEmail) return;
      
      // Validação básica de email
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail)) {
        console.log('⚠️ Email de admin inválido');
        return;
      }
      
      MailApp.sendEmail({
        to: adminEmail,
        subject: '🚨 ALERTA CRÍTICO - Lab4XP',
        body: `Erro crítico detectado:\n\n${message}\n\nDados: ${JSON.stringify(data, null, 2)}\n\nTimestamp: ${new Date().toLocaleString('pt-BR')}`,
        name: 'Lab4XP Sistema'
      });
      
      console.log('📧 Notificação crítica enviada para:', adminEmail);
      
    } catch (error) {
      console.error('⚠️ Erro ao enviar notificação:', error.message);
    }
  },
  
  // ═══════════════════════════════════════════════════════════════════
  // MÉTODOS DE CONFIGURAÇÃO
  // ═══════════════════════════════════════════════════════════════════
  
  /**
   * Configura o logger
   * @param {Object} options - Opções de configuração
   */
  configure: function(options) {
    Object.assign(this._config, options);
    
    // Atualiza nível mínimo se fornecido como string
    if (options.minLevel && typeof options.minLevel === 'string') {
      const levelUpper = options.minLevel.toUpperCase();
      if (this.LEVELS[levelUpper] !== undefined) {
        this._config.minLevel = this.LEVELS[levelUpper];
      }
    }
    
    // Limpa cache da planilha se o nome mudou
    if (options.sheetName) {
      this._logSheet = null;
    }
    
    console.log('⚙️ Logger configurado:', this._config);
  },
  
  /**
   * Define o nível mínimo de log
   * @param {string} level - Nível (DEBUG, INFO, WARN, ERROR, CRITICAL)
   */
  setLevel: function(level) {
    const levelUpper = level.toUpperCase();
    if (this.LEVELS[levelUpper] !== undefined) {
      this._config.minLevel = this.LEVELS[levelUpper];
      console.log(`📝 Nível de log definido: ${levelUpper}`);
    }
  },
  
  // ═══════════════════════════════════════════════════════════════════
  // MÉTODOS DE CONSULTA E ANÁLISE
  // ═══════════════════════════════════════════════════════════════════
  
  /**
   * Retorna estatísticas dos logs
   */
  getStats: function() {
    const stats = {
      total: this._buffer.length,
      byLevel: {}
    };
    
    Object.keys(this.LEVELS).forEach(level => {
      stats.byLevel[level] = this._buffer.filter(l => l.level === level).length;
    });
    
    return stats;
  },
  
  /**
   * Retorna últimos logs do buffer
   */
  getRecentLogs: function(limit = 10) {
    return this._buffer.slice(-limit);
  },
  
  /**
   * Busca logs por nível
   */
  getLogsByLevel: function(level) {
    return this._buffer.filter(l => l.level === level);
  },
  
  /**
   * Exporta logs como JSON
   */
  exportLogs: function(limit = 1000) {
    if (!this._config.saveToSheet) {
      return this._buffer.slice(-limit);
    }
    
    try {
      const sheet = this._getLogSheet();
      if (!sheet) return [];
      
      const data = sheet.getDataRange().getValues();
      const headers = data[0];
      const logs = [];
      
      const endRow = Math.min(data.length, limit + 1);
      
      for (let i = 1; i < endRow; i++) {
        const log = {};
        headers.forEach((header, index) => {
          log[header] = data[i][index];
        });
        logs.push(log);
      }
      
      return logs;
    } catch (error) {
      console.error('Erro ao exportar logs:', error.message);
      return [];
    }
  },
  
  /**
   * Limpa buffer de logs
   */
  clearBuffer: function() {
    this._buffer = [];
    console.log('🧹 Buffer de logs limpo');
  },
  
  /**
   * Limpa logs antigos da planilha
   */
  cleanOldLogs: function(daysToKeep = 30) {
    if (!this._config.saveToSheet) {
      console.log('⚠️ Salvamento em planilha desabilitado');
      return 0;
    }
    
    try {
      const sheet = this._getLogSheet();
      if (!sheet) return 0;
      
      const data = sheet.getDataRange().getValues();
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);
      
      let rowsToDelete = 0;
      for (let i = 1; i < data.length; i++) {
        const logDate = new Date(data[i][0]);
        if (logDate < cutoffDate) {
          rowsToDelete++;
        } else {
          break;
        }
      }
      
      if (rowsToDelete > 0) {
        sheet.deleteRows(2, rowsToDelete);
        this.info(`🧹 Limpeza de logs: ${rowsToDelete} registros removidos`);
      }
      
      return rowsToDelete;
    } catch (error) {
      this.error('Erro ao limpar logs antigos', error);
      return 0;
    }
  },
  
  /**
   * Exibe relatório de logs
   */
  showReport: function() {
    console.log('═══════════════════════════════════════════════════════════════════');
    console.log('📊 RELATÓRIO DE LOGS');
    console.log('═══════════════════════════════════════════════════════════════════\n');
    
    const stats = this.getStats();
    
    console.log(`Total de logs no buffer: ${stats.total}`);
    console.log('\nPor nível:');
    Object.entries(stats.byLevel).forEach(([level, count]) => {
      if (count > 0) {
        console.log(`  ${this._getEmoji(level)} ${level}: ${count}`);
      }
    });
    
    console.log('\nÚltimos 5 logs:');
    this.getRecentLogs(5).forEach(log => {
      console.log(`  ${this._getEmoji(log.level)} [${log.timestamp.toLocaleTimeString()}] ${log.message}`);
    });
    
    console.log('\nConfiguração atual:');
    console.log(`  Nível mínimo: ${Object.keys(this.LEVELS).find(k => this.LEVELS[k] === this._config.minLevel)}`);
    console.log(`  Salvar em planilha: ${this._config.saveToSheet ? 'Sim' : 'Não'}`);
    console.log(`  Notificar críticos: ${this._config.notifyOnCritical ? 'Sim' : 'Não'}`);
    
    console.log('\n═══════════════════════════════════════════════════════════════════');
  }
};

// ═══════════════════════════════════════════════════════════════════
// ALIASES E COMPATIBILIDADE
// ═══════════════════════════════════════════════════════════════════

// Alias para compatibilidade com código antigo
const AppLogger = Logger;
const LoggerAvancado = {
  ...Logger,
  // Adiciona método getEstatisticas para compatibilidade
  getEstatisticas: function() {
    return Logger.getStats();
  },
  log: function(message, data = null) {
    Logger.info(message, data);
  }
};

// Adiciona método log ao Logger para compatibilidade com código legado
Logger.log = function(message, data = null) {
  console.log(message);
  if (data) {
    console.log(data);
  }
};

// Funções helper globais
function setupLogger() {
  try {
    const logLevel = Config.get('LOG_LEVEL') || 'INFO';
    Logger.setLevel(logLevel);
    Logger.info('📝 Sistema de logging inicializado', { level: logLevel });
  } catch (error) {
    console.log('⚠️ Erro ao configurar logger:', error.message);
  }
}

function cleanLogs(daysToKeep = 30) {
  return Logger.cleanOldLogs(daysToKeep);
}

function exportSystemLogs() {
  return Logger.exportLogs();
}

// Atalhos globais
function logDebug(msg, data) {
  Logger.debug(msg, data);
}

function logInfo(msg, data) {
  Logger.info(msg, data);
}

function logWarn(msg, data) {
  Logger.warn(msg, data);
}

function logError(msg, error) {
  Logger.error(msg, error);
}

function logCritical(msg, error) {
  Logger.critical(msg, error);
}

function verLogs() {
  Logger.showReport();
}
