/**
 * ═══════════════════════════════════════════════════════════════════
 * INICIALIZAÇÃO AUTOMÁTICA - Lab4XP v3.0
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Sistema de inicialização que:
 * - Detecta primeira execução
 * - Configura propriedades automaticamente
 * - Cria menu otimizado
 * - Valida sistema
 * 
 * @version 3.0.0
 */

/**
 * Função chamada pelo Colab para inicializar o sistema via API
 * @returns {Object} Status da inicialização
 */
function inicializarSistema() {
  Logger.log('🔄 Inicialização via Colab API');
  
  try {
    // Verificar se planilha está acessível
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    
    // Criar menu se não existir
    onOpen();
    
    // Retornar status
    return {
      sucesso: true,
      timestamp: new Date().toISOString(),
      spreadsheetId: ss.getId(),
      mensagem: 'Sistema inicializado com sucesso via Colab'
    };
    
  } catch (e) {
    Logger.log('❌ Erro na inicialização: ' + e.message);
    return {
      sucesso: false,
      erro: e.message
    };
  }
}

/**
 * Trigger automático ao abrir planilha
 */
function onOpen(e) {
  console.log('🚀 Lab4XP v3.0 - Inicializando...');
  
  try {
    // Cria menu otimizado
    criarMenuOtimizado();
    
    // Verifica se é primeira execução
    const props = PropertiesService.getScriptProperties();
    const primeiraExecucao = !props.getProperty('SISTEMA_INICIALIZADO');
    
    if (primeiraExecucao) {
      console.log('🎉 Primeira execução detectada!');
      
      // Configura automaticamente
      autoConfigurarSistema();
      
      // Marca como inicializado
      props.setProperty('SISTEMA_INICIALIZADO', 'true');
      props.setProperty('VERSAO', '3.0.0');
      props.setProperty('DATA_INSTALACAO', new Date().toISOString());
      
      // Mostra boas-vindas
      Utilities.sleep(1000); // Aguarda menu carregar
      mostrarBoasVindas();
    } else {
      console.log('✅ Sistema já inicializado');
    }
    
  } catch (error) {
    console.log('⚠️ Erro na inicialização:', error.message);
    // Não bloqueia abertura da planilha
  }
}

/**
 * Configuração automática do sistema
 */
function autoConfigurarSistema() {
  console.log('⚙️ Configurando sistema automaticamente...');
  
  const props = PropertiesService.getScriptProperties();
  
  try {
    // 1. Configurar SPREADSHEET_ID
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (ss) {
      const spreadsheetId = ss.getId();
      props.setProperty('SPREADSHEET_ID', spreadsheetId);
      console.log('✅ SPREADSHEET_ID configurado:', spreadsheetId);
    }
    
    // 2. Configurar DRIVE_FOLDER_ID (padrão)
    const defaultFolderId = '1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx';
    props.setProperty('DRIVE_FOLDER_ID', defaultFolderId);
    console.log('✅ DRIVE_FOLDER_ID configurado:', defaultFolderId);
    
    // 3. Configurar Logger
    props.setProperty('LOG_LEVEL', 'INFO');
    console.log('✅ LOG_LEVEL configurado: INFO');
    
    // 4. Configurar ExecutionManager
    props.setProperty('MAX_EXECUTION_TIME', '300000'); // 5 minutos
    console.log('✅ MAX_EXECUTION_TIME configurado: 5 minutos');
    
    console.log('✅ Configuração automática concluída!');
    
  } catch (error) {
    console.log('⚠️ Erro na configuração automática:', error.message);
  }
}

/**
 * Mostra mensagem de boas-vindas
 */
function mostrarBoasVindas() {
  const ui = getUiSafe();
  if (!ui) return;
  
  const mensagem = 
    '🎉 Bem-vindo ao Lab4XP v3.0!\n\n' +
    '✨ Sistema otimizado e pronto para uso\n\n' +
    '🚀 INÍCIO RÁPIDO:\n' +
    '1. Menu: Lab4XP (Otimizado)\n' +
    '2. Escolha uma opção:\n\n' +
    '   ⭐ Criar Abas Prioritárias (30s)\n' +
    '   📦 Criar por Lotes (1 min cada)\n' +
    '   📊 Criar Estrutura Completa (2-3 min)\n\n' +
    '💡 NOVIDADES v3.0:\n' +
    '• Controle de tempo (5 min)\n' +
    '• Retomada automática\n' +
    '• Criação por lotes\n' +
    '• Testes integrados\n\n' +
    '📚 Documentação: GUIA_USO_RAPIDO.md';
  
  ui.alert('🚀 Lab4XP v3.0', mensagem, ui.ButtonSet.OK);
}

/**
 * Validação completa do sistema
 */
function validarSistemaCompleto() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('🔍 VALIDAÇÃO COMPLETA DO SISTEMA');
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  const resultados = {
    total: 0,
    passou: 0,
    falhou: 0,
    avisos: []
  };
  
  // 1. Validar CONFIG
  console.log('📋 Validando CONFIG...');
  try {
    if (typeof CONFIG !== 'undefined') {
      console.log('✅ CONFIG definido');
      resultados.passou++;
    } else {
      console.log('❌ CONFIG não definido');
      resultados.falhou++;
    }
    resultados.total++;
  } catch (e) {
    console.log('❌ Erro ao validar CONFIG:', e.message);
    resultados.falhou++;
    resultados.total++;
  }
  
  // 2. Validar Logger
  console.log('\n📝 Validando Logger...');
  try {
    if (typeof Logger !== 'undefined' && Logger.info) {
      Logger.info('Teste de validação');
      console.log('✅ Logger funcionando');
      resultados.passou++;
    } else {
      console.log('❌ Logger não disponível');
      resultados.falhou++;
    }
    resultados.total++;
  } catch (e) {
    console.log('❌ Erro ao validar Logger:', e.message);
    resultados.falhou++;
    resultados.total++;
  }
  
  // 3. Validar Utils
  console.log('\n🛠️ Validando Utils...');
  try {
    if (typeof Utils !== 'undefined' && Utils.isNumeric) {
      const teste = Utils.isNumeric(42);
      console.log('✅ Utils funcionando');
      resultados.passou++;
    } else {
      console.log('❌ Utils não disponível');
      resultados.falhou++;
    }
    resultados.total++;
  } catch (e) {
    console.log('❌ Erro ao validar Utils:', e.message);
    resultados.falhou++;
    resultados.total++;
  }
  
  // 4. Validar ExecutionManager
  console.log('\n⏱️ Validando ExecutionManager...');
  try {
    if (typeof ExecutionManager !== 'undefined' && ExecutionManager.start) {
      console.log('✅ ExecutionManager disponível');
      resultados.passou++;
    } else {
      console.log('❌ ExecutionManager não disponível');
      resultados.falhou++;
    }
    resultados.total++;
  } catch (e) {
    console.log('❌ Erro ao validar ExecutionManager:', e.message);
    resultados.falhou++;
    resultados.total++;
  }
  
  // 5. Validar Planilha
  console.log('\n📊 Validando Planilha...');
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (ss) {
      console.log('✅ Planilha ativa:', ss.getName());
      resultados.passou++;
    } else {
      console.log('❌ Nenhuma planilha ativa');
      resultados.falhou++;
    }
    resultados.total++;
  } catch (e) {
    console.log('❌ Erro ao validar planilha:', e.message);
    resultados.falhou++;
    resultados.total++;
  }
  
  // 6. Validar Propriedades
  console.log('\n🔧 Validando Propriedades...');
  try {
    const props = PropertiesService.getScriptProperties();
    const spreadsheetId = props.getProperty('SPREADSHEET_ID');
    const folderId = props.getProperty('DRIVE_FOLDER_ID');
    
    if (spreadsheetId) {
      console.log('✅ SPREADSHEET_ID configurado');
      resultados.passou++;
    } else {
      console.log('⚠️ SPREADSHEET_ID não configurado');
      resultados.avisos.push('Configure SPREADSHEET_ID');
      resultados.falhou++;
    }
    
    if (folderId) {
      console.log('✅ DRIVE_FOLDER_ID configurado');
      resultados.passou++;
    } else {
      console.log('⚠️ DRIVE_FOLDER_ID não configurado');
      resultados.avisos.push('Configure DRIVE_FOLDER_ID');
      resultados.falhou++;
    }
    
    resultados.total += 2;
  } catch (e) {
    console.log('❌ Erro ao validar propriedades:', e.message);
    resultados.falhou += 2;
    resultados.total += 2;
  }
  
  // 7. Validar Funções Otimizadas
  console.log('\n🚀 Validando Funções Otimizadas...');
  try {
    if (typeof criarEstruturaCompletaOtimizada === 'function') {
      console.log('✅ criarEstruturaCompletaOtimizada disponível');
      resultados.passou++;
    } else {
      console.log('❌ criarEstruturaCompletaOtimizada não encontrada');
      resultados.falhou++;
    }
    
    if (typeof criarAbasPrioritarias === 'function') {
      console.log('✅ criarAbasPrioritarias disponível');
      resultados.passou++;
    } else {
      console.log('❌ criarAbasPrioritarias não encontrada');
      resultados.falhou++;
    }
    
    resultados.total += 2;
  } catch (e) {
    console.log('❌ Erro ao validar funções:', e.message);
    resultados.falhou += 2;
    resultados.total += 2;
  }
  
  // Relatório Final
  console.log('\n═══════════════════════════════════════════════════════════════════');
  console.log('📊 RELATÓRIO DE VALIDAÇÃO');
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('Total de validações: ' + resultados.total);
  console.log('✅ Passou: ' + resultados.passou);
  console.log('❌ Falhou: ' + resultados.falhou);
  
  const taxa = ((resultados.passou / resultados.total) * 100).toFixed(1);
  console.log('📈 Taxa de sucesso: ' + taxa + '%');
  
  if (resultados.avisos.length > 0) {
    console.log('\n⚠️ AVISOS:');
    resultados.avisos.forEach(aviso => console.log('   • ' + aviso));
  }
  
  console.log('═══════════════════════════════════════════════════════════════════');
  
  // Exibir resultado na UI
  const ui = getUiSafe();
  if (ui) {
    let status = '✅ SISTEMA OK';
    if (resultados.falhou > 0) {
      status = resultados.falhou > 3 ? '❌ PROBLEMAS CRÍTICOS' : '⚠️ ATENÇÃO NECESSÁRIA';
    }
    
    const mensagem = 
      status + '\n\n' +
      'Total: ' + resultados.total + '\n' +
      '✅ Passou: ' + resultados.passou + '\n' +
      '❌ Falhou: ' + resultados.falhou + '\n\n' +
      'Taxa de sucesso: ' + taxa + '%' +
      (resultados.avisos.length > 0 ? '\n\nVeja logs para detalhes' : '');
    
    ui.alert('Validação do Sistema', mensagem, ui.ButtonSet.OK);
  }
  
  return resultados;
}

/**
 * Reinstala o sistema (limpa e reconfigura)
 */
function reinstalarSistema() {
  const ui = getUiSafe();
  
  if (ui) {
    const response = ui.alert(
      'Reinstalar Sistema',
      'Isso vai:\n\n' +
      '1. Limpar todas as configurações\n' +
      '2. Reconfigurar automaticamente\n' +
      '3. Recriar menu\n\n' +
      'Deseja continuar?',
      ui.ButtonSet.YES_NO
    );
    
    if (response !== ui.Button.YES) return;
  }
  
  console.log('🔄 Reinstalando sistema...');
  
  try {
    // 1. Limpar propriedades
    const props = PropertiesService.getScriptProperties();
    props.deleteAllProperties();
    console.log('✅ Propriedades limpas');
    
    // 2. Limpar estado do ExecutionManager
    ExecutionManager.clearState();
    console.log('✅ Estado do ExecutionManager limpo');
    
    // 3. Reconfigurar
    autoConfigurarSistema();
    console.log('✅ Sistema reconfigurado');
    
    // 4. Marcar como inicializado
    props.setProperty('SISTEMA_INICIALIZADO', 'true');
    props.setProperty('VERSAO', '3.0.0');
    props.setProperty('DATA_INSTALACAO', new Date().toISOString());
    
    // 5. Recriar menu
    criarMenuOtimizado();
    console.log('✅ Menu recriado');
    
    const mensagem = '✅ Sistema reinstalado com sucesso!\n\n' +
      'Recarregue a planilha (F5) para aplicar mudanças.';
    
    if (ui) {
      ui.alert('Reinstalação Concluída', mensagem, ui.ButtonSet.OK);
    }
    console.log(mensagem);
    
  } catch (error) {
    const errorMsg = '❌ Erro na reinstalação: ' + error.message;
    if (ui) {
      ui.alert('Erro', errorMsg, ui.ButtonSet.OK);
    }
    console.log(errorMsg);
  }
}

/**
 * Mostra informações do sistema
 */
function mostrarInfoSistema() {
  const props = PropertiesService.getScriptProperties();
  
  const info = 
    '📊 INFORMAÇÕES DO SISTEMA\n\n' +
    '🔖 Versão: 3.0.0\n' +
    '📅 Instalação: ' + (props.getProperty('DATA_INSTALACAO') || 'N/A') + '\n' +
    '🆔 Planilha: ' + (props.getProperty('SPREADSHEET_ID') || 'Não configurado') + '\n' +
    '📁 Drive: ' + (props.getProperty('DRIVE_FOLDER_ID') || 'Não configurado') + '\n' +
    '📝 Log Level: ' + (props.getProperty('LOG_LEVEL') || 'INFO') + '\n' +
    '⏱️ Tempo Máx: ' + ((props.getProperty('MAX_EXECUTION_TIME') || '300000') / 1000) + 's\n\n' +
    '🚀 RECURSOS:\n' +
    '• ExecutionManager (controle de tempo)\n' +
    '• Criação otimizada de abas\n' +
    '• Retomada automática\n' +
    '• Testes integrados\n' +
    '• Validação completa\n\n' +
    '📚 Documentação:\n' +
    '• GUIA_USO_RAPIDO.md\n' +
    '• OTIMIZACAO_TEMPO_EXECUCAO.md\n' +
    '• RESUMO_CORRECOES_FINAL.md';
  
  alertSafe('Lab4XP v3.0', info);
}

/**
 * Atalho para criar menu (compatibilidade)
 */
function criarMenu() {
  criarMenuOtimizado();
}
