/**
 * ═══════════════════════════════════════════════════════════════════
 * MAIN - PONTO DE ENTRADA ÚNICO DO SISTEMA
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Arquivo principal que consolida:
 * - Função onOpen() única (menu principal)
 * - Inicialização do sistema
 * - Funções de controle principais
 * 
 * @version 3.0.0
 * @author Lab4XP Team
 */

/**
 * ═══════════════════════════════════════════════════════════════════
 * FUNÇÃO onOpen() - MENU PRINCIPAL
 * ═══════════════════════════════════════════════════════════════════
 * 
 * NOTA: Esta é a ÚNICA função onOpen() do sistema.
 * Todos os menus são criados aqui de forma centralizada.
 */
function onOpen() {
  const ui = getUiSafe();
  if (!ui) {
    Logger.info('Menu não pode ser criado: UI não disponível');
    return;
  }
  
  // ═══════════════════════════════════════════════════════════════════
  // MENU ÚNICO - MODELAGEM CINÉTICA v2.0
  // ═══════════════════════════════════════════════════════════════════
  
  ui.createMenu('🎨 MODELAGEM CINÉTICA v2.0')
    // Colab & Sincronização
    .addItem('📓 Abrir Google Colab', 'abrirColab')
    .addItem('🔄 Sincronizar com Colab', 'menuSincronizarColab')
    .addItem('📊 Verificar Status Colab', 'menuVerificarStatusColab')
    .addSeparator()
    
    // Controle de Células do Colab
    .addSubMenu(ui.createMenu('🎛️ Controle Colab')
      .addItem('📋 Criar Aba de Controle', 'criarAbaControleCelulas')
      .addItem('📤 Gerar Código Python', 'gerarCodigoPython')
      .addSeparator()
      .addItem('💾 Salvar Configuração', 'salvarConfiguracao')
      .addItem('📥 Carregar Configuração', 'carregarConfiguracao')
      .addSeparator()
      .addItem('✅ Ativar Todas', 'ativarTodasCelulas')
      .addItem('❌ Desativar Todas', 'desativarTodasCelulas')
      .addSeparator()
      .addItem('❓ Ajuda', 'mostrarAjudaCelulas'))
    .addSeparator()
    
    // Análises
    .addItem('🎯 Análises Prioritárias', 'executarPrioritarias')
    .addItem('📊 Executar Todas', 'executarTodas')
    .addSeparator()
    
    // Impacto Financeiro
    .addSubMenu(ui.createMenu('💰 Impacto Financeiro')
      .addItem('06 - Devoluções (R$ 700k)', 'mostrarAnalise06')
      .addItem('11 - Eficiência (R$ 120k)', 'mostrarAnalise11')
      .addItem('12 - NPS (R$ 500k)', 'mostrarAnalise12')
      .addItem('14 - Nichos (R$ 1,2M)', 'mostrarAnalise14'))
    .addSeparator()
    
    // Gráficos & Dashboard
    .addSubMenu(ui.createMenu('📊 Gráficos & Dashboard')
      .addItem('🔄 Atualizar Dashboard', 'atualizarGraficosDashboard')
      .addItem('📋 Listar Arquivos do Drive', 'listarArquivosDrive')
      .addItem('✅ Verificar Disponíveis', 'mostrarGraficosDisponiveis')
      .addSeparator()
      .addItem('🔗 Obter URL de Gráfico', 'solicitarURLGrafico')
      .addItem('🧹 Limpar Cache', 'limparCacheGraficos'))
    .addSeparator()
    
    // Integração & Web App
    .addSubMenu(ui.createMenu('🔄 Integração & Web App')
      .addItem('🔄 Atualizar Dashboard', 'atualizarDashboardSimples')
      .addItem('📊 Verificar Status', 'verificarStatusIntegracao')
      .addItem('🔗 Obter URL do Web App', 'mostrarURLWebApp'))
    .addSeparator()
    
    // Relatórios
    .addSubMenu(ui.createMenu('📄 Relatórios')
      .addItem('📊 Gerar Relatório Completo', 'menuGerarRelatorioCompleto')
      .addItem('🧪 Testar Geração', 'testarGeracaoRelatorio')
      .addSeparator()
      .addItem('📁 Abrir Pasta de Relatórios', 'abrirPastaRelatorios'))
    .addSeparator()
    
    // Testes
    .addSubMenu(ui.createMenu('🧪 Testes')
      .addItem('🚀 Teste Rápido (sem Colab)', 'testeRapidoCompleto')
      .addItem('🎓 Demonstração do Fluxo', 'demonstracaoFluxoCompleto')
      .addSeparator()
      .addItem('🔍 Verificação Rápida', 'verificacaoRapida')
      .addItem('📊 Status do Sistema', 'statusSistema')
      .addSeparator()
      .addItem('🧪 Teste Completo', 'testarSistemaCompleto')
      .addItem('📊 Testar Todos Gráficos', 'testarTodosGraficos')
      .addItem('⚡ Teste de Performance', 'testarPerformance'))
    .addSeparator()
    
    // Gemini AI
    .addSubMenu(ui.createMenu('🤖 Gemini AI')
      .addItem('⚙️ Configurar API Key', 'configurarGeminiAPIKey')
      .addItem('✅ Verificar Configuração', 'verificarConfiguracaoGemini')
      .addItem('🧪 Testar Conexão', 'testarConexaoGemini')
      .addSeparator()
      .addItem('🗑️ Remover Configuração', 'removerConfiguracaoGemini'))
    .addSeparator()
    
    // Configuração & Sistema
    .addItem('⚙️ Configurar Propriedades', 'configurarPropriedades')
    .addItem('ℹ️ Sobre o Sistema', 'mostrarConfig')
    .addItem('✅ Verificar Status', 'testarConexao')
    .addToUi();
  
  // ═══════════════════════════════════════════════════════════════════
  // AUTO-CONFIGURAÇÃO
  // ═══════════════════════════════════════════════════════════════════
  
  autoConfigurarSeNecessario();
  
  // Log de inicialização
  Logger.info('📝 Sistema inicializado - Menus criados');
}

/**
 * ═══════════════════════════════════════════════════════════════════
 * INICIALIZAÇÃO DO SISTEMA
 * ═══════════════════════════════════════════════════════════════════
 */

/**
 * Inicializa o sistema completo
 */
function initializeSystem() {
  try {
    Logger.info('🚀 Iniciando sistema Lab4XP...');
    
    // 1. Configurar logger
    setupLogger();
    
    // 2. Validar configurações
    const validation = Config.validate();
    if (!validation.valid) {
      Logger.warn('⚠️ Configuração incompleta', validation.errors);
    }
    
    // 3. Auto-configurar se necessário
    autoConfigurarSeNecessario();
    
    Logger.info('✅ Sistema inicializado com sucesso');
    
    return {
      success: true,
      validation: validation
    };
    
  } catch (error) {
    Logger.error('❌ Erro ao inicializar sistema', error);
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Auto-configura propriedades se necessário
 */
function autoConfigurarSeNecessario() {
  try {
    const props = PropertiesService.getScriptProperties();
    const spreadsheetId = props.getProperty('SPREADSHEET_ID');
    const folderId = props.getProperty('DRIVE_FOLDER_ID');
    
    // Se SPREADSHEET_ID não existe, configurar automaticamente
    if (!spreadsheetId) {
      try {
        const ss = SpreadsheetApp.getActiveSpreadsheet();
        if (ss) {
          const id = ss.getId();
          props.setProperty('SPREADSHEET_ID', id);
          Logger.info(`Auto-configurado SPREADSHEET_ID: ${id}`);
        }
      } catch (e) {
        Logger.warn('Erro na auto-configuração SPREADSHEET_ID: ' + e);
      }
    }
    
    // Se DRIVE_FOLDER_ID não existe, configurar com valor padrão
    if (!folderId) {
      const defaultFolderId = '1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx';
      try {
        DriveApp.getFolderById(defaultFolderId);
        props.setProperty('DRIVE_FOLDER_ID', defaultFolderId);
        Logger.info(`Auto-configurado DRIVE_FOLDER_ID: ${defaultFolderId}`);
        
        const ui = getUiSafe();
        if (ui) {
          ui.alert(
            '⚙️ Configuração Inicial',
            'SPREADSHEET_ID e DRIVE_FOLDER_ID configurados automaticamente.\n\n' +
            'Para alterar, use:\n' +
            'Menu → ⚙️ Configuração → Configurar Propriedades',
            ui.ButtonSet.OK
          );
        }
      } catch (e) {
        Logger.warn('Erro ao configurar DRIVE_FOLDER_ID padrão: ' + e);
      }
    }
  } catch (error) {
    Logger.error('Erro na auto-configuração', error);
  }
}

/**
 * ═══════════════════════════════════════════════════════════════════
 * FUNÇÕES DE CONTROLE PRINCIPAIS
 * ═══════════════════════════════════════════════════════════════════
 */

/**
 * Abre o Google Colab
 */
function abrirColab() {
  const message = '📓 GOOGLE COLAB\n\n' +
                 'O notebook será aberto em nova aba.\n\n' +
                 'Para executar:\n' +
                 '1. Menu: Runtime → Run all\n' +
                 '2. Autorize o acesso (primeira vez)\n' +
                 '3. Aguarde 15-20 minutos\n' +
                 '4. Resultados salvos no Drive\n\n' +
                 'Pasta: MyDrive/ModelagemCinetica/';
  
  alertSafe('Instruções', message);
  
  const colabUrl = 'https://colab.research.google.com';
  const html = HtmlService.createHtmlOutput(`
    <script>
      window.open('${colabUrl}', '_blank');
      google.script.host.close();
    </script>
  `);
  
  const ui = getUiSafe();
  if (ui) {
    ui.showModalDialog(html, 'Abrindo Google Colab...');
  } else {
    Logger.info('Abrir: ' + colabUrl);
  }
}

/**
 * Executa análises prioritárias
 */
function executarPrioritarias() {
  const ui = getUiSafe();
  
  if (CONFIG.USE_COLAB) {
    const message = '🎯 Análises Prioritárias:\n\n' +
                   '• 06 - Devoluções (R$ 700k/ano)\n' +
                   '• 11 - Eficiência (R$ 120k/ano)\n' +
                   '• 12 - NPS (R$ 500k/ano)\n' +
                   '• 14 - Nichos (R$ 1,2M/ano)\n\n' +
                   'Para executar:\n\n' +
                   `1. Abra: ${CONFIG.COLAB_NOTEBOOK_URL}\n\n` +
                   '2. Execute as células: 06, 11, 12, 14\n\n' +
                   '3. Resultados salvos no Drive';
    
    alertSafe('Executar no Google Colab', message);
    
    const html = HtmlService.createHtmlOutput(`
      <script>
        window.open('${CONFIG.COLAB_NOTEBOOK_URL}', '_blank');
        google.script.host.close();
      </script>
    `);
    
    if (ui) {
      ui.showModalDialog(html, 'Abrindo Google Colab...');
    }
  }
}

/**
 * Executa todas as análises
 */
function executarTodas() {
  const ui = getUiSafe();
  
  // Carregar configuração
  const config = typeof Config !== 'undefined' ? Config : null;
  const useColab = config ? config.USE_COLAB : true;
  
  if (useColab) {
    const colabUrl = config ? config.COLAB_NOTEBOOK_URL : 'https://colab.research.google.com';
    const message = 'Para executar todas as análises:\n\n' +
                   `1. Abra o Google Colab\n\n` +
                   '2. No menu: Runtime → Run all\n\n' +
                   '3. Aguarde a execução (15-20 min)\n\n' +
                   '4. Resultados salvos automaticamente no Drive';
    
    alertSafe('Executar no Google Colab', message);
    
    const html = HtmlService.createHtmlOutput(`
      <script>
        window.open('${CONFIG.COLAB_NOTEBOOK_URL}', '_blank');
        google.script.host.close();
      </script>
    `);
    
    if (ui) {
      ui.showModalDialog(html, 'Abrindo Google Colab...');
    }
  }
}

/**
 * Mostra configuração atual
 */
function mostrarConfig() {
  const info = `
📋 CONFIGURAÇÃO ATUAL

🔗 Modo: Google Colab
📓 Notebook: ${CONFIG.COLAB_NOTEBOOK_URL}
📊 Planilha: ${CONFIG.SPREADSHEET_ID || '[Configure nas Script Properties]'}
📁 Drive: ${CONFIG.DRIVE_FOLDER_ID || '[Configure nas Script Properties]'}

🎯 Análises Prioritárias: ${CONFIG.PRIORITY_ANALYSES.length}
💰 Impacto Total: R$ 2,52M/ano
📈 ROI: 1.680%

Para executar análises:
1. Abra o notebook no Colab
2. Execute as células desejadas
3. Resultados salvos automaticamente
  `;
  
  alertSafe('Configuração', info);
}

/**
 * Testa conexão do sistema
 */
function testarConexao() {
  try {
    const validation = Config.validate();
    
    if (validation.valid) {
      alertSafe('✅ Sistema OK', 
        'Todas as configurações estão corretas!\n\n' +
        `Planilha: ${CONFIG.SPREADSHEET_ID}\n` +
        `Drive: ${CONFIG.DRIVE_FOLDER_ID}\n\n` +
        'Sistema pronto para uso.');
    } else {
      alertSafe('⚠️ Configuração Incompleta',
        'Alguns problemas foram encontrados:\n\n' +
        validation.errors.join('\n') + '\n\n' +
        'Use: Menu → ⚙️ Configuração → Configurar Propriedades');
    }
  } catch (error) {
    alertSafe('❌ Erro', 'Erro ao testar conexão: ' + error.message);
  }
}

/**
 * ═══════════════════════════════════════════════════════════════════
 * FUNÇÕES DE ANÁLISES INDIVIDUAIS
 * ═══════════════════════════════════════════════════════════════════
 */

function mostrarAnalise06() {
  alertSafe('Análise 06 - Devoluções', 
    '💰 Impacto: R$ 700.000/ano\n\n' +
    'Problema: 18% de devoluções por problemas de fit\n\n' +
    'Solução: Modelagem Cinética reduz devoluções em 65%\n\n' +
    'Execute no Colab para ver os gráficos detalhados.');
}

function mostrarAnalise11() {
  alertSafe('Análise 11 - Eficiência Industrial',
    '💰 Impacto: R$ 120.000/ano\n\n' +
    'Problema: Desperdício de 15% no corte\n\n' +
    'Solução: Otimização reduz desperdício para 8%\n\n' +
    'Execute no Colab para ver os gráficos detalhados.');
}

function mostrarAnalise12() {
  alertSafe('Análise 12 - NPS por Material',
    '💰 Impacto: R$ 500.000/ano\n\n' +
    'Problema: NPS médio de 45\n\n' +
    'Solução: Modelagem Cinética eleva NPS para 72\n\n' +
    'Execute no Colab para ver os gráficos detalhados.');
}

function mostrarAnalise14() {
  alertSafe('Análise 14 - Nichos de Mercado',
    '💰 Impacto: R$ 1.200.000/ano\n\n' +
    'Oportunidade: Moda Plus Size e Inclusiva\n\n' +
    'Mercado: 54% da população brasileira\n\n' +
    'Execute no Colab para ver os gráficos detalhados.');
}


/**
 * ═══════════════════════════════════════════════════════════════════
 * FUNÇÕES DE MENU - RELATÓRIOS
 * ═══════════════════════════════════════════════════════════════════
 */

/**
 * Menu: Gerar Relatório Completo
 */
function menuGerarRelatorioCompleto() {
  const ui = SpreadsheetApp.getUi();
  
  const resposta = ui.alert(
    '📄 Gerar Relatório Completo',
    'Isso irá:\n\n' +
    '• Analisar todas as 15 abas de dados\n' +
    '• Gerar análises com Gemini AI\n' +
    '• Criar um Google Doc na pasta do projeto\n' +
    '• Tempo estimado: 2-3 minutos\n\n' +
    'Deseja continuar?',
    ui.ButtonSet.YES_NO
  );
  
  if (resposta === ui.Button.YES) {
    ui.alert('⏳ Gerando relatório...', 'Aguarde. Isso pode levar alguns minutos.', ui.ButtonSet.OK);
    
    try {
      const resultado = generateFullReportWithGemini();
      
      if (resultado.sucesso) {
        if (resultado.arquivo) {
          ui.alert(
            '✅ Relatório Gerado!',
            `Relatório salvo com sucesso!\n\n` +
            `📄 Arquivo: ${resultado.arquivo.nome}\n\n` +
            `🔗 Acesse em:\n${resultado.arquivo.url}\n\n` +
            `📁 Ou vá em: Menu → Relatórios → Abrir Pasta de Relatórios`,
            ui.ButtonSet.OK
          );
        } else {
          ui.alert(
            '⚠️ Relatório Gerado (com aviso)',
            `Relatório gerado mas não foi salvo no Drive.\n\n` +
            `Erro: ${resultado.erro || 'Desconhecido'}\n\n` +
            `Verifique as permissões do Drive.`,
            ui.ButtonSet.OK
          );
        }
      } else {
        ui.alert(
          '❌ Erro',
          `Não foi possível gerar o relatório.\n\n` +
          `Erro: ${resultado.erro}\n\n` +
          `Verifique:\n` +
          `• GEMINI_API_KEY está configurada\n` +
          `• Todas as abas de dados existem\n` +
          `• Há dados nas abas`,
          ui.ButtonSet.OK
        );
      }
    } catch (error) {
      ui.alert(
        '❌ Erro Inesperado',
        `Erro ao gerar relatório: ${error.message}\n\n` +
        `Verifique os logs (Ctrl+Enter) para mais detalhes.`,
        ui.ButtonSet.OK
      );
    }
  }
}

/**
 * Menu: Abrir Pasta de Relatórios
 */
function abrirPastaRelatorios() {
  const ui = SpreadsheetApp.getUi();
  const DRIVE_FOLDER_ID = '1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx';
  const url = `https://drive.google.com/drive/folders/${DRIVE_FOLDER_ID}`;
  
  ui.alert(
    '📁 Pasta de Relatórios',
    `Abra esta URL no navegador:\n\n${url}\n\n` +
    `Todos os relatórios gerados são salvos nesta pasta.`,
    ui.ButtonSet.OK
  );
  
  Logger.log(`📁 URL da pasta: ${url}`);
}
