/**
 * ═══════════════════════════════════════════════════════════════════
 * CONFIGURAÇÃO UNIFICADA - Lab4XP
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Sistema centralizado de configuração com:
 * - Getters dinâmicos para Script Properties
 * - Cache de performance
 * - Validações robustas
 * - Compatibilidade com sistema de gráficos PNG
 * 
 * @version 3.0.0
 * @author Lab4XP Team
 */

// ═══════════════════════════════════════════════════════════════════
// OBJETO CONFIG GLOBAL (Compatibilidade)
// ═══════════════════════════════════════════════════════════════════

const CONFIG = {
  // ═══════════════════════════════════════════════════════════════════
  // GOOGLE COLAB
  // ═══════════════════════════════════════════════════════════════════
  
  /** @type {string} URL do notebook Google Colab */
  COLAB_NOTEBOOK_URL: 'https://colab.research.google.com/drive/14BuPbr3W91ME0UzcNE7iUiNIwb74It4y',
  
  /** @type {boolean} Usar Colab ao invés de API local */
  USE_COLAB: true,
  
  // ═══════════════════════════════════════════════════════════════════
  // IDs DINÂMICOS (Script Properties com Fallback)
  // ═══════════════════════════════════════════════════════════════════
  
  /**
   * Obtém o ID da planilha das Script Properties
   * Fallback: 1DomMU7g6etRO9G2CbCHgIxCvaUW-QxbQYyIstWkDKVY
   */
  get SPREADSHEET_ID() { 
    return getSpreadsheetIdFromProperties() || '1DomMU7g6etRO9G2CbCHgIxCvaUW-QxbQYyIstWkDKVY'; 
  },
  
  /**
   * Obtém o ID da pasta do Drive das Script Properties
   * Fallback: 1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx (pasta de gráficos PNG)
   */
  get DRIVE_FOLDER_ID() { 
    return getDriveFolderIdFromProperties() || '1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx'; 
  },
  
  // ═══════════════════════════════════════════════════════════════════
  // EXECUÇÃO E PERFORMANCE
  // ═══════════════════════════════════════════════════════════════════
  
  /** @type {number} Delay entre operações (ms) */
  DELAY_MS: 2000,
  
  /** @type {number} Timeout máximo para operações (ms) */
  TIMEOUT_MS: 300000,
  
  /** @type {number} Número máximo de tentativas em caso de erro */
  MAX_RETRIES: 3,
  
  /** @type {number} Delay entre tentativas (ms) */
  RETRY_DELAY_MS: 1000,
  
  // ═══════════════════════════════════════════════════════════════════
  // NOTIFICAÇÕES E LOGGING
  // ═══════════════════════════════════════════════════════════════════
  
  /** @type {boolean} Enviar emails de notificação */
  SEND_EMAIL: true,
  
  /** @type {string[]} Lista de emails para notificações */
  EMAIL_RECIPIENTS: ['lab4xp@gmail.com'],
  
  /** @type {boolean} Habilitar logging detalhado */
  VERBOSE_LOGGING: true,
  
  /** @type {string} Nível de log (INFO, WARNING, ERROR) */
  LOG_LEVEL: 'INFO',
  
  // ═══════════════════════════════════════════════════════════════════
  // AGENDAMENTO AUTOMÁTICO
  // ═══════════════════════════════════════════════════════════════════
  
  /** @type {boolean} Habilitar execução automática agendada */
  AUTO_RUN_ENABLED: false,
  
  /** @type {number[]} Horários para execução automática (0-23) */
  SCHEDULE_HOURS: [6, 12, 18],
  
  /** @type {number[]} Dias da semana (1=Seg, 7=Dom) */
  SCHEDULE_DAYS: [1, 2, 3, 4, 5], // Seg-Sex
  
  // ═══════════════════════════════════════════════════════════════════
  // ANÁLISES PRIORITÁRIAS (Mercado Brasileiro 2024)
  // ═══════════════════════════════════════════════════════════════════
  
  /**
   * IDs das análises com maior impacto financeiro
   * @type {number[]}
   */
  PRIORITY_ANALYSES: [
    6,  // Devoluções (maior problema do e-commerce BR) - R$ 700k/ano
    11, // Eficiência Industrial (sustentabilidade) - R$ 120k/ano
    12, // NPS (experiência do cliente) - R$ 500k/ano
    14  // Nicho de Mercado (plus size, moda inclusiva) - R$ 1,2M/ano
  ],
  
  // ═══════════════════════════════════════════════════════════════════
  // METADADOS DO SISTEMA
  // ═══════════════════════════════════════════════════════════════════
  
  /** @type {string} Nome da aplicação */
  APP_NAME: 'Lab4XP - Modelagem Cinética',
  
  /** @type {string} Versão do sistema */
  VERSION: '3.2.0',
  
  /** @type {string} Data da última atualização */
  LAST_UPDATE: '2024-11-20',
  
  /** @type {string} Ambiente (development, production) */
  ENVIRONMENT: 'production',
  
  /** @type {string} Nome da aba principal de dados */
  SHEET_NAME: 'Dashboard'
};

// Alias para compatibilidade
const CONFIG_UNIFIED = CONFIG;

// ═══════════════════════════════════════════════════════════════════
// CLASSE Config (API Avançada)
// ═══════════════════════════════════════════════════════════════════

const Config = {
  
  /**
   * Cache de configurações (melhora performance)
   * @private
   */
  _cache: {},
  
  /**
   * Tempo de vida do cache em segundos
   * @private
   */
  _cacheTTL: 300, // 5 minutos
  
  /**
   * Valores padrão APENAS para configurações não-sensíveis
   */
  DEFAULTS: {
    'ENVIRONMENT': 'development',
    'CORS_ORIGINS': '*',
    'RATE_LIMIT_MAX': '100',
    'RATE_LIMIT_WINDOW': '900000', // 15 minutos
    'LOG_LEVEL': 'info',
    'CACHE_TTL': '300',
    'SESSION_TIMEOUT': '3600', // 1 hora
    'MAX_UPLOAD_SIZE': '10485760', // 10MB
    'TIMEZONE': 'America/Sao_Paulo'
  },
  
  /**
   * Configurações sensíveis que nunca devem ser expostas
   * @private
   */
  _sensitiveKeys: ['JWT_SECRET', 'API_KEY', 'DB_PASSWORD', 'PRIVATE_KEY', 'GEMINI_API_KEY'],
  
  /**
   * Configurações obrigatórias para o sistema funcionar
   * @private
   */
  _requiredKeys: ['SPREADSHEET_ID', 'DRIVE_FOLDER_ID'],
  
  /**
   * Obtém valor da configuração com cache
   * @param {string} key - Chave da configuração
   * @param {boolean} [useCache=true] - Usar cache ou não
   * @returns {string} Valor da configuração
   */
  get: function(key, useCache = true) {
    // Verifica cache primeiro
    if (useCache && this._cache[key] && this._cache[key].expires > Date.now()) {
      return this._cache[key].value;
    }
    
    // Mapeia chaves antigas para CONFIG
    const keyMap = {
      'SPREADSHEET_ID': CONFIG.SPREADSHEET_ID,
      'DRIVE_FOLDER_ID': CONFIG.DRIVE_FOLDER_ID,
      'ENVIRONMENT': CONFIG.ENVIRONMENT,
      'VERSION': CONFIG.VERSION,
      'APP_NAME': CONFIG.APP_NAME,
      'LOG_LEVEL': CONFIG.LOG_LEVEL
    };
    
    // Tenta obter do mapeamento primeiro
    if (keyMap[key] !== undefined) {
      const value = keyMap[key];
      
      // Armazena no cache
      if (useCache && value) {
        this._cache[key] = {
          value: value,
          expires: Date.now() + (this._cacheTTL * 1000)
        };
      }
      
      return value;
    }
    
    // Ordem de prioridade: Script Properties > User Properties > Default
    const scriptProps = PropertiesService.getScriptProperties();
    const userProps = PropertiesService.getUserProperties();
    
    let value = scriptProps.getProperty(key);
    if (!value) {
      value = userProps.getProperty(key);
    }
    
    // Fallback para valores padrão
    if (!value) {
      value = this.DEFAULTS[key] || '';
    }
    
    // Armazena no cache
    if (useCache && value) {
      this._cache[key] = {
        value: value,
        expires: Date.now() + (this._cacheTTL * 1000)
      };
    }
    
    return value;
  },
  
  /**
   * Define valor de configuração
   * @param {string} key - Chave da configuração
   * @param {string} value - Valor da configuração
   * @param {boolean} [userLevel=false] - Salvar em User Properties ou Script Properties
   */
  set: function(key, value, userLevel = false) {
    const props = userLevel 
      ? PropertiesService.getUserProperties() 
      : PropertiesService.getScriptProperties();
    
    props.setProperty(key, String(value));
    
    // Limpa cache desta chave
    delete this._cache[key];
    
    console.log('✅ ' + key + ' configurado ' + (userLevel ? '(usuário)' : '(script)'));
  },
  
  /**
   * Limpa o cache de configurações
   */
  clearCache: function() {
    this._cache = {};
    console.log('🧹 Cache de configurações limpo');
  },
  
  /**
   * Valida configuração completa do sistema
   * @returns {Object} Resultado da validação {valid, errors, warnings}
   */
  validate: function() {
    const errors = [];
    const warnings = [];
    
    // 1. Validações obrigatórias
    for (let i = 0; i < this._requiredKeys.length; i++) {
      const key = this._requiredKeys[i];
      try {
        const value = this.get(key, false);
        if (!value) {
          errors.push('❌ ' + key + ' não configurado');
        }
      } catch (error) {
        errors.push('❌ ' + key + ': ' + error.message);
      }
    }
    
    // 2. Validação do SPREADSHEET_ID
    try {
      const spreadsheetId = CONFIG.SPREADSHEET_ID;
      if (spreadsheetId) {
        try {
          SpreadsheetApp.openById(spreadsheetId);
        } catch (error) {
          errors.push('❌ SPREADSHEET_ID inválido ou sem permissão de acesso');
        }
      }
    } catch (error) {
      // Já adicionado
    }
    
    // 3. Validação do DRIVE_FOLDER_ID (importante para gráficos PNG)
    try {
      const folderId = CONFIG.DRIVE_FOLDER_ID;
      if (folderId) {
        try {
          DriveApp.getFolderById(folderId);
        } catch (error) {
          errors.push('❌ DRIVE_FOLDER_ID inválido ou sem permissão (necessário para gráficos PNG)');
        }
      }
    } catch (error) {
      // Já adicionado
    }
    
    return {
      valid: errors.length === 0,
      errors: errors,
      warnings: warnings,
      summary: {
        total: errors.length + warnings.length,
        critical: errors.length,
        warnings: warnings.length
      }
    };
  },
  
  /**
   * Lista todas as configurações (sem expor valores sensíveis)
   * @param {boolean} [showSensitive=false] - Mostrar valores sensíveis (use com cuidado!)
   * @returns {Object} Objeto com as configurações
   */
  list: function(showSensitive = false) {
    const scriptProps = PropertiesService.getScriptProperties().getProperties();
    const userProps = PropertiesService.getUserProperties().getProperties();
    const result = {};
    
    // Combina propriedades (script tem prioridade)
    Object.assign(result, userProps, scriptProps);
    
    // Oculta valores sensíveis
    if (!showSensitive) {
      for (let i = 0; i < this._sensitiveKeys.length; i++) {
        const key = this._sensitiveKeys[i];
        if (result[key]) {
          result[key] = '****** (oculto por segurança)';
        }
      }
    }
    
    return result;
  },
  
  /**
   * Retorna informações sobre o sistema de configuração
   * @returns {Object} Metadados do sistema
   */
  info: function() {
    return {
      version: CONFIG.VERSION,
      appName: CONFIG.APP_NAME,
      environment: CONFIG.ENVIRONMENT,
      cacheEnabled: true,
      cacheTTL: this._cacheTTL,
      cachedKeys: Object.keys(this._cache).length,
      totalConfigs: Object.keys(this.list()).length,
      requiredConfigs: this._requiredKeys.length,
      sensitiveConfigs: this._sensitiveKeys.length,
      defaults: Object.keys(this.DEFAULTS).length,
      useColab: CONFIG.USE_COLAB,
      driveFolderId: CONFIG.DRIVE_FOLDER_ID ? 'Configurado' : 'Não configurado'
    };
  }
};

// ═══════════════════════════════════════════════════════════════════
// FUNÇÕES AUXILIARES (Compatibilidade)
// ═══════════════════════════════════════════════════════════════════

/**
 * Obtém o ID da planilha das Script Properties
 * @returns {string} ID da planilha ou string vazia
 */
function getSpreadsheetIdFromProperties() {
  const props = PropertiesService.getScriptProperties();
  return props.getProperty('SPREADSHEET_ID') || '';
}

/**
 * Obtém o ID da pasta do Drive das Script Properties
 * @returns {string} ID da pasta ou string vazia
 */
function getDriveFolderIdFromProperties() {
  const props = PropertiesService.getScriptProperties();
  return props.getProperty('DRIVE_FOLDER_ID') || '';
}

/**
 * Obtém a planilha ativa de forma segura
 * @returns {Spreadsheet|null} Planilha ativa ou null
 */
function getActiveSpreadsheetSafe() {
  try {
    return SpreadsheetApp.getActiveSpreadsheet();
  } catch (e) {
    console.log('Nenhuma planilha ativa: ' + e);
    return null;
  }
}

/**
 * Obtém a UI de forma segura
 * @returns {Ui|null} UI ou null
 */
function getUiSafe() {
  try {
    return SpreadsheetApp.getUi();
  } catch (e) {
    console.log('UI não disponível: ' + e);
    return null;
  }
}

/**
 * Exibe alerta de forma segura
 * @param {string} title - Título do alerta
 * @param {string} message - Mensagem do alerta
 */
function alertSafe(title, message) {
  // Valida parâmetros
  if (!title) title = 'Alerta';
  if (!message) message = '';
  
  const ui = getUiSafe();
  if (ui) {
    ui.alert(title, message, ui.ButtonSet.OK);
  } else {
    console.log('[' + title + '] ' + message);
  }
}
