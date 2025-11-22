/**
 * ═══════════════════════════════════════════════════════════════════
 * 📊 MONITOR DO SISTEMA - HEALTH CHECK AVANÇADO
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Sistema de monitoramento em tempo real com alertas e métricas
 * 
 * @version 1.0.0
 * @date 20/11/2024
 */

const MonitorSistema = {
  
  /**
   * Métricas coletadas
   * @private
   */
  _metricas: {
    ultimaVerificacao: null,
    tempoResposta: [],
    erros: [],
    sucessos: 0,
    falhas: 0
  },
  
  /**
   * 🏥 Health Check Completo
   * @returns {Object} Status de saúde do sistema
   */
  healthCheck: function() {
    console.log('═══════════════════════════════════════════════════════════════════');
    console.log('🏥 HEALTH CHECK DO SISTEMA');
    console.log('═══════════════════════════════════════════════════════════════════\n');
    
    const resultado = {
      timestamp: new Date().toISOString(),
      status: 'healthy',
      componentes: [],
      metricas: {},
      alertas: []
    };
    
    // 1. Gemini API
    resultado.componentes.push(this._checkGemini());
    
    // 2. Planilha
    resultado.componentes.push(this._checkPlanilha());
    
    // 3. Configurações
    resultado.componentes.push(this._checkConfig());
    
    // 4. Dependências
    resultado.componentes.push(this._checkDependencias());
    
    // 5. Performance
    resultado.componentes.push(this._checkPerformance());
    
    // Determina status geral
    const temCritico = resultado.componentes.some(c => c.status === 'critical');
    const temWarning = resultado.componentes.some(c => c.status === 'warning');
    
    if (temCritico) {
      resultado.status = 'critical';
      resultado.alertas.push('⚠️ Sistema com problemas críticos');
    } else if (temWarning) {
      resultado.status = 'warning';
      resultado.alertas.push('⚠️ Sistema com avisos');
    }
    
    // Métricas gerais
    resultado.metricas = {
      componentesOK: resultado.componentes.filter(c => c.status === 'ok').length,
      componentesTotal: resultado.componentes.length,
      uptime: this._getUptime()
    };
    
    this._metricas.ultimaVerificacao = new Date();
    
    // Log do resultado
    this._logHealthCheck(resultado);
    
    return resultado;
  },
  
  /**
   * Verifica Gemini API
   * @private
   */
  _checkGemini: function() {
    const componente = {
      nome: 'Gemini API',
      status: 'ok',
      detalhes: {},
      mensagem: ''
    };
    
    try {
      // Verifica API Key
      const apiKey = GeminiAPIClient._getAPIKey();
      componente.detalhes.apiKeyConfigured = true;
      
      // Testa conexão
      const inicio = Date.now();
      const teste = GeminiAPIClient.test();
      const duracao = Date.now() - inicio;
      
      if (teste.success) {
        componente.detalhes.responseTime = duracao;
        componente.detalhes.model = GeminiAPIClient.getConfig().model;
        componente.mensagem = `Funcionando (${duracao}ms)`;
        
        // Alerta se resposta lenta
        if (duracao > 5000) {
          componente.status = 'warning';
          componente.mensagem += ' - Resposta lenta';
        }
        
        this._metricas.tempoResposta.push(duracao);
        this._metricas.sucessos++;
      } else {
        throw new Error(teste.error);
      }
    } catch (error) {
      componente.status = 'critical';
      componente.mensagem = error.message;
      componente.detalhes.error = error.message;
      this._metricas.falhas++;
      this._metricas.erros.push({
        timestamp: new Date(),
        componente: 'Gemini',
        erro: error.message
      });
    }
    
    return componente;
  },
  
  /**
   * Verifica Planilha
   * @private
   */
  _checkPlanilha: function() {
    const componente = {
      nome: 'Planilha',
      status: 'ok',
      detalhes: {},
      mensagem: ''
    };
    
    try {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const sheets = ss.getSheets();
      
      componente.detalhes.nome = ss.getName();
      componente.detalhes.id = ss.getId();
      componente.detalhes.abas = sheets.length;
      componente.detalhes.abasVazias = sheets.filter(s => s.getLastRow() <= 1).length;
      
      componente.mensagem = `${sheets.length} abas`;
      
      // Alerta se muitas abas vazias
      if (componente.detalhes.abasVazias > sheets.length / 2) {
        componente.status = 'warning';
        componente.mensagem += ` (${componente.detalhes.abasVazias} vazias)`;
      }
    } catch (error) {
      componente.status = 'critical';
      componente.mensagem = error.message;
      componente.detalhes.error = error.message;
    }
    
    return componente;
  },
  
  /**
   * Verifica Configurações
   * @private
   */
  _checkConfig: function() {
    const componente = {
      nome: 'Configurações',
      status: 'ok',
      detalhes: {},
      mensagem: ''
    };
    
    try {
      if (typeof Config !== 'undefined') {
        const validacao = Config.validate();
        
        componente.detalhes.erros = validacao.errors.length;
        componente.detalhes.avisos = validacao.warnings.length;
        
        if (validacao.errors.length > 0) {
          componente.status = 'critical';
          componente.mensagem = `${validacao.errors.length} erros`;
        } else if (validacao.warnings.length > 0) {
          componente.status = 'warning';
          componente.mensagem = `${validacao.warnings.length} avisos`;
        } else {
          componente.mensagem = 'Todas OK';
        }
      } else {
        componente.status = 'warning';
        componente.mensagem = 'Config não disponível';
      }
    } catch (error) {
      componente.status = 'warning';
      componente.mensagem = error.message;
    }
    
    return componente;
  },
  
  /**
   * Verifica Dependências
   * @private
   */
  _checkDependencias: function() {
    const componente = {
      nome: 'Dependências',
      status: 'ok',
      detalhes: {},
      mensagem: ''
    };
    
    const deps = [
      'Config',
      'Utils',
      'GeminiAPIClient',
      'GeminiRateLimiter',
      'MonitorSistema'
    ];
    
    const faltando = [];
    const presentes = [];
    
    deps.forEach(dep => {
      try {
        if (typeof eval(dep) !== 'undefined') {
          presentes.push(dep);
        } else {
          faltando.push(dep);
        }
      } catch (e) {
        faltando.push(dep);
      }
    });
    
    componente.detalhes.presentes = presentes.length;
    componente.detalhes.faltando = faltando.length;
    componente.detalhes.lista = faltando;
    
    if (faltando.length > 0) {
      componente.status = 'warning';
      componente.mensagem = `${faltando.length} faltando: ${faltando.join(', ')}`;
    } else {
      componente.mensagem = `Todas OK (${presentes.length})`;
    }
    
    return componente;
  },
  
  /**
   * Verifica Performance
   * @private
   */
  _checkPerformance: function() {
    const componente = {
      nome: 'Performance',
      status: 'ok',
      detalhes: {},
      mensagem: ''
    };
    
    try {
      // Tempo médio de resposta
      if (this._metricas.tempoResposta.length > 0) {
        const media = this._metricas.tempoResposta.reduce((a, b) => a + b, 0) / 
                      this._metricas.tempoResposta.length;
        
        componente.detalhes.tempoMedio = Math.round(media);
        componente.detalhes.chamadas = this._metricas.tempoResposta.length;
        
        if (media > 5000) {
          componente.status = 'warning';
          componente.mensagem = `Lento (${Math.round(media)}ms)`;
        } else {
          componente.mensagem = `OK (${Math.round(media)}ms)`;
        }
      } else {
        componente.mensagem = 'Sem dados';
      }
      
      // Taxa de sucesso
      const total = this._metricas.sucessos + this._metricas.falhas;
      if (total > 0) {
        const taxaSucesso = (this._metricas.sucessos / total) * 100;
        componente.detalhes.taxaSucesso = Math.round(taxaSucesso);
        
        if (taxaSucesso < 80) {
          componente.status = 'warning';
          componente.mensagem += ` - ${Math.round(taxaSucesso)}% sucesso`;
        }
      }
    } catch (error) {
      componente.status = 'warning';
      componente.mensagem = 'Erro ao calcular';
    }
    
    return componente;
  },
  
  /**
   * Calcula uptime
   * @private
   */
  _getUptime: function() {
    // Simplificado - em produção usaria cache properties
    return 'N/A';
  },
  
  /**
   * Loga resultado do health check
   * @private
   */
  _logHealthCheck: function(resultado) {
    console.log(`Status Geral: ${this._getStatusEmoji(resultado.status)} ${resultado.status.toUpperCase()}\n`);
    
    console.log('Componentes:');
    resultado.componentes.forEach(c => {
      console.log(`  ${this._getStatusEmoji(c.status)} ${c.nome}: ${c.mensagem}`);
    });
    
    if (resultado.alertas.length > 0) {
      console.log('\nAlertas:');
      resultado.alertas.forEach(a => console.log(`  ${a}`));
    }
    
    console.log('\n═══════════════════════════════════════════════════════════════════');
  },
  
  /**
   * Retorna emoji para status
   * @private
   */
  _getStatusEmoji: function(status) {
    const emojis = {
      'ok': '✅',
      'healthy': '✅',
      'warning': '⚠️',
      'critical': '❌'
    };
    return emojis[status] || '❓';
  },
  
  /**
   * 📊 Relatório de Métricas
   */
  relatorioMetricas: function() {
    console.log('═══════════════════════════════════════════════════════════════════');
    console.log('📊 RELATÓRIO DE MÉTRICAS');
    console.log('═══════════════════════════════════════════════════════════════════\n');
    
    console.log(`Última verificação: ${this._metricas.ultimaVerificacao || 'Nunca'}`);
    console.log(`Total de sucessos: ${this._metricas.sucessos}`);
    console.log(`Total de falhas: ${this._metricas.falhas}`);
    
    if (this._metricas.tempoResposta.length > 0) {
      const media = this._metricas.tempoResposta.reduce((a, b) => a + b, 0) / 
                    this._metricas.tempoResposta.length;
      const min = Math.min(...this._metricas.tempoResposta);
      const max = Math.max(...this._metricas.tempoResposta);
      
      console.log(`\nTempo de Resposta:`);
      console.log(`  Média: ${Math.round(media)}ms`);
      console.log(`  Mínimo: ${min}ms`);
      console.log(`  Máximo: ${max}ms`);
    }
    
    if (this._metricas.erros.length > 0) {
      console.log(`\nÚltimos Erros (${this._metricas.erros.length}):`);
      this._metricas.erros.slice(-5).forEach(e => {
        console.log(`  ${e.timestamp.toLocaleString()}: ${e.componente} - ${e.erro}`);
      });
    }
    
    console.log('\n═══════════════════════════════════════════════════════════════════');
  },
  
  /**
   * 🧹 Limpa métricas
   */
  limparMetricas: function() {
    this._metricas = {
      ultimaVerificacao: null,
      tempoResposta: [],
      erros: [],
      sucessos: 0,
      falhas: 0
    };
    console.log('🧹 Métricas limpas');
  }
};

/**
 * Atalho para health check
 */
function verificarSaude() {
  return MonitorSistema.healthCheck();
}

/**
 * Atalho para métricas
 */
function verMetricas() {
  return MonitorSistema.relatorioMetricas();
}
