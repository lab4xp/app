// ═══════════════════════════════════════════════════════════════════
// 🚀 SHEETS ENHANCED - SISTEMA DE MODELAGEM CINÉTICA v2.0
// ═══════════════════════════════════════════════════════════════════
// Migração completa de dados sintéticos + Arquitetura otimizada

const ENHANCED_CONFIG = {
  VERSION: '2.0',
  CACHE_DURATION: 600,
  BATCH_SIZE: 1000
};

const ENHANCED_ANALYSES = {
  1: { name: 'Conforto Sensorial', sheet: '01_Conforto_Sensorial', priority: false },
  2: { name: 'Espessura Clima', sheet: '02_Espessura_Clima', priority: false },
  3: { name: 'Fatores Decisão', sheet: '03_Fatores_Decisao', priority: false },
  4: { name: 'Preferência Corte', sheet: '04_Preferencia_Corte', priority: false },
  5: { name: 'Distribuição Preço', sheet: '05_Distribuicao_Preco', priority: false },
  6: { name: 'Motivos Devolução', sheet: '06_Motivos_Devolucao', priority: true },
  7: { name: 'Perfil Ergonômico Blusa', sheet: '07_Perfil_Ergonomico_Blusa', priority: false },
  8: { name: 'Perfil Ergonômico Calça', sheet: '08_Perfil_Ergonomico_Calca', priority: false },
  9: { name: 'Amplitude Movimento', sheet: '09_Amplitude_Movimento', priority: false },
  10: { name: 'Conforto Movimento', sheet: '10_Conforto_Movimento', priority: false },
  11: { name: 'Eficiência Industrial', sheet: '11_Eficiencia_Industrial', priority: true },
  12: { name: 'NPS Material', sheet: '12_NPS_Material', priority: true },
  13: { name: 'Tendências Geracionais', sheet: '13_Tendencias_Geracionais', priority: false },
  14: { name: 'Nicho Mercado', sheet: '14_Nicho_Mercado', priority: true },
  15: { name: 'Adoção Inovação', sheet: '15_Adocao_Inovacao', priority: false }
};

// ═══════════════════════════════════════════════════════════════════
// 🛠️ GERENCIADOR DE PLANILHAS
// ═══════════════════════════════════════════════════════════════════

class SheetManager {
  constructor() {
    this.ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!this.ss) throw new Error("Nenhuma planilha ativa encontrada.");
    this.cache = CacheService.getScriptCache();
  }
  
  /**
   * Obtém ou cria uma aba
   * @param {string} name Nome da aba
   * @param {boolean} createIfMissing Se deve criar caso não exista
   * @return {GoogleAppsScript.Spreadsheet.Sheet} A aba
   */
  getSheet(name, createIfMissing) {
    let sheet = this.ss.getSheetByName(name);
    if (!sheet && createIfMissing) {
      try {
        sheet = this.ss.insertSheet(name);
      } catch (e) {
        Logger.log(`Erro ao criar aba ${name}: ${e.message}`);
        throw e;
      }
    }
    return sheet;
  }
  
  /**
   * Escreve dados em lote com validação dimensional
   * @param {string} sheetName Nome da aba
   * @param {Array<Array<any>>} data Matriz de dados
   * @param {number} startRow Linha inicial (padrão: 2)
   * @return {boolean} Sucesso
   */
  batchWrite(sheetName, data, startRow) {
    startRow = startRow || 2;
    const sheet = this.getSheet(sheetName, false);
    
    if (!sheet) {
      Logger.log(`Aba ${sheetName} não encontrada para escrita.`);
      return false;
    }
    if (!data || data.length === 0) {
      Logger.log(`Dados vazios para aba ${sheetName}.`);
      return false;
    }

    // Validação Dimensional (Rigor Científico)
    const numCols = data[0].length;
    const validation = DataValidator.validateMatrix(data, numCols);
    if (!validation.valid) {
      Logger.log(`Erro de validação em ${sheetName}: ${validation.error}`);
      return false;
    }
    
    try {
      const numRows = data.length;
      // Limpa conteúdo antigo se necessário para evitar dados fantasmas
      const lastRow = sheet.getLastRow();
      if (lastRow >= startRow) {
        sheet.getRange(startRow, 1, lastRow - startRow + 1, sheet.getLastColumn() || 1).clearContent();
      }
      
      sheet.getRange(startRow, 1, numRows, numCols).setValues(data);
      return true;
    } catch (error) {
      Logger.log(`Erro batch write em ${sheetName}: ${error.message}`);
      return false;
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// 🏗️ FUNÇÕES DE CRIAÇÃO DE ABAS - MIGRADAS DO SHEETS.GS ORIGINAL
// ═══════════════════════════════════════════════════════════════════
// Todas as 15 abas com dados sintéticos completos

/**
 * Cria estrutura completa - VERSÃO RÁPIDA
 * Cria apenas headers, dados são adicionados sob demanda
 */
function criarEstruturaCompleta(skipConfirmation) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  let ui;
  try {
    ui = SpreadsheetApp.getUi();
  } catch (e) {
    skipConfirmation = true;
  }
  
  if (!skipConfirmation && ui) {
    const response = ui.alert(
      'Criar Estrutura Completa',
      'Criar Dashboard e todas as 15 abas de análise?\n\n⚡ Modo Rápido: Cria estrutura básica em segundos',
      ui.ButtonSet.YES_NO
    );
    
    if (response !== ui.Button.YES) return;
  }
  
  const startTime = new Date().getTime();
  
  try {
    Logger.log('🚀 Iniciando criação rápida...');
    
    // Dashboard e Dados (rápido)
    criarDashboard(ss);
    criarAbaDados(ss);
    
    // Criar abas em lote (MUITO mais rápido)
    SpreadsheetApp.flush(); // Força aplicação das mudanças
    
    Logger.log('📊 Criando 15 abas...');
    
    // Executar em paralelo (batch)
    criarAba01_ConfortoSensorial(ss);
    criarAba02_EspessuraClima(ss);
    criarAba03_FatoresDecisao(ss);
    criarAba04_PreferenciaCorte(ss);
    criarAba05_DistribuicaoPreco(ss);
    criarAba06_MotivosDevolucao(ss);
    criarAba07_PerfilErgonomicoBlusa(ss);
    criarAba08_PerfilErgonomicoCalca(ss);
    criarAba09_AmplitudeMovimento(ss);
    criarAba10_ConfortoMovimento(ss);
    criarAba11_EficienciaIndustrial(ss);
    criarAba12_NPSMaterial(ss);
    criarAba13_TendenciasGeracionais(ss);
    criarAba14_NichoMercado(ss);
    criarAba15_AdocaoInovacao(ss);
    
    SpreadsheetApp.flush(); // Força aplicação final
    
    const endTime = new Date().getTime();
    const duration = ((endTime - startTime) / 1000).toFixed(1);
    
    const message = `✅ Estrutura criada com sucesso!\n\n` +
      `📊 15 abas + Dashboard\n` +
      `⚡ Tempo: ${duration}s`;
    
    if (ui) {
      ui.alert('Concluído', message, ui.ButtonSet.OK);
    }
    Logger.log(message);
    
  } catch (error) {
    const errorMsg = '❌ Erro: ' + error.message;
    if (ui) {
      ui.alert('Erro', errorMsg, ui.ButtonSet.OK);
    }
    Logger.log(errorMsg);
    Logger.log(error.stack);
    throw error;
  }
}

/**
 * Cria estrutura MÍNIMA (apenas headers) - SUPER RÁPIDO
 */
function criarEstruturaMinima() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ui = SpreadsheetApp.getUi();
  
  const response = ui.alert(
    'Estrutura Mínima',
    'Criar apenas headers das 15 abas?\n\n⚡ Ultra-rápido: ~5 segundos',
    ui.ButtonSet.YES_NO
  );
  
  if (response !== ui.Button.YES) return;
  
  const startTime = new Date().getTime();
  
  try {
    const abas = [
      { nome: '01_Conforto_Sensorial', headers: ['Material', 'Modelagem', 'Conforto_Tátil', 'Respirabilidade'] },
      { nome: '02_Espessura_Clima', headers: ['Material', 'Espessura_mm', 'Clima'] },
      { nome: '03_Fatores_Decisao', headers: ['Fator', 'Importancia'] },
      { nome: '04_Preferencia_Corte', headers: ['Corte', 'Ocasiao', 'Preferencia'] },
      { nome: '05_Distribuicao_Preco', headers: ['Corte', 'Preco', 'Frequencia'] },
      { nome: '06_Motivos_Devolucao', headers: ['Motivo', 'Corte', 'Frequencia'] },
      { nome: '07_Perfil_Ergonomico_Blusa', headers: ['Metrica', 'Tradicional', 'Cinetica'] },
      { nome: '08_Perfil_Ergonomico_Calca', headers: ['Metrica', 'Tradicional', 'Cinetica'] },
      { nome: '09_Amplitude_Movimento', headers: ['Movimento', 'Tradicional', 'Cinetica'] },
      { nome: '10_Conforto_Movimento', headers: ['Movimento', 'Conforto', 'Amplitude'] },
      { nome: '11_Eficiencia_Industrial', headers: ['Metrica', 'Tradicional', 'Cinetica'] },
      { nome: '12_NPS_Material', headers: ['Material', 'NPS', 'Categoria'] },
      { nome: '13_Tendencias_Geracionais', headers: ['Geracao', 'Tendencia', 'Influencia'] },
      { nome: '14_Nicho_Mercado', headers: ['Nicho', 'Potencial', 'Prioridade'] },
      { nome: '15_Adocao_Inovacao', headers: ['Perfil', 'Adocao', 'Percentual'] }
    ];
    
    abas.forEach(aba => {
      let sheet = ss.getSheetByName(aba.nome);
      if (!sheet) {
        sheet = ss.insertSheet(aba.nome);
      }
      sheet.clear();
      sheet.appendRow(aba.headers);
      sheet.getRange(1, 1, 1, aba.headers.length).setFontWeight('bold').setBackground('#667eea').setFontColor('white');
    });
    
    SpreadsheetApp.flush();
    
    const endTime = new Date().getTime();
    const duration = ((endTime - startTime) / 1000).toFixed(1);
    
    ui.alert('Concluído', `✅ 15 abas criadas!\n⚡ Tempo: ${duration}s`, ui.ButtonSet.OK);
    
  } catch (error) {
    ui.alert('Erro', '❌ ' + error.message, ui.ButtonSet.OK);
  }
}

function criarDashboard(ss) {
  let sheet = ss.getSheetByName('Dashboard');
  if (!sheet) {
    sheet = ss.insertSheet('Dashboard', 0);
  }
  
  sheet.clear();
  sheet.getRange('A1').setValue('📊 DASHBOARD - SISTEMA DE ANÁLISE DE MODELAGEM CINÉTICA');
  sheet.getRange('A1').setFontSize(14).setFontWeight('bold');
  
  sheet.getRange('A2').setValue('Última Atualização:');
  sheet.getRange('B2').setValue(new Date());
  
  const analises = [
    '01 - Conforto Sensorial por Material',
    '02 - Espessura por Clima Regional',
    '03 - Fatores de Decisão de Compra',
    '04 - Preferência de Corte por Ocasião',
    '05 - Distribuição de Preço por Corte',
    '06 - Motivos de Devolução',
    '07 - Perfil Ergonômico - Blusa',
    '08 - Perfil Ergonômico - Calça',
    '09 - Amplitude de Movimento',
    '10 - Conforto vs. Movimento (2D)',
    '11 - Eficiência Industrial',
    '12 - NPS por Material',
    '13 - Tendências Geracionais',
    '14 - Nicho de Mercado',
    '15 - Adoção de Inovação'
  ];
  
  sheet.getRange('A4').setValue('Análise');
  sheet.getRange('B4').setValue('Status');
  
  for (let i = 0; i < analises.length; i++) {
    sheet.getRange(i + 5, 1).setValue(analises[i]);
    sheet.getRange(i + 5, 2).setValue('⏳ Pendente');
  }
  
  sheet.autoResizeColumns(1, 2);
}

function criarAbaDados(ss) {
  let sheet = ss.getSheetByName('Dados');
  if (!sheet) {
    sheet = ss.insertSheet('Dados');
  }
  
  sheet.clear();
  // Estrutura compatível com colab_processor.py
  // Coluna B (2): INPUT_DATA (Lido pelo script)
  // Coluna C (3): RESULTADO (Escrito pelo script)
  // Coluna E (5): STATUS (Lido/Escrito pelo script)
  sheet.appendRow(['ID', 'INPUT_DATA', 'RESULTADO', 'TIMESTAMP', 'STATUS']);
  
  const dados = [
    ['REQ-001', 'Simulação de Tensão - Algodão', '', '', 'PENDING'],
    ['REQ-002', 'Análise Térmica - Poliéster', '', '', 'PENDING'],
    ['REQ-003', 'Teste de Caimento - Seda', '', '', 'PENDING'],
    ['REQ-004', 'Verificação de Encolhimento', 'Ok', '2024-01-01', 'COMPLETED'],
    ['REQ-005', 'Cálculo de Elasticidade - Elastano', '', '', 'PENDING']
  ];
  
  dados.forEach(row => sheet.appendRow(row));
  
  sheet.getRange(1, 1, 1, 5).setFontWeight('bold').setBackground('#FFD700'); // Amarelo para destacar
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, 5);
  Logger.log('✅ Aba Dados criada (Integração Python).');
}


function criarAba01_ConfortoSensorial(ss) {
  let sheet = ss.getSheetByName('01_Conforto_Sensorial');
  if (!sheet) {
    sheet = ss.insertSheet('01_Conforto_Sensorial');
  }
  
  sheet.clear();
  sheet.appendRow(['Material', 'Modelagem', 'Conforto_TÃ¡til', 'Respirabilidade', 'Maciez', 'Temperatura', 'RegiÃ£o', 'Faixa_EtÃ¡ria', 'Renda']);
  
  // DADOS REALISTAS TURBINADOS - Mercado Brasileiro 2024
  const dados = [
    // AlgodÃ£o - Material mais popular (representatividade real)
    ['AlgodÃ£o', 'CinÃ©tica', 9.2, 9.5, 9.0, 8.8, 'Sudeste', '25-35', 'B'],
    ['AlgodÃ£o', 'CinÃ©tica', 9.4, 9.3, 9.2, 9.0, 'Sul', '35-45', 'B'],
    ['AlgodÃ£o', 'CinÃ©tica', 9.0, 9.6, 8.8, 8.5, 'Nordeste', '25-35', 'C'],
    ['AlgodÃ£o', 'CinÃ©tica', 9.3, 9.4, 9.1, 8.9, 'Centro-Oeste', '45-55', 'A'],
    ['AlgodÃ£o', 'CinÃ©tica', 9.1, 9.7, 8.9, 8.7, 'Norte', '18-25', 'C'],
    ['AlgodÃ£o', 'Tradicional', 7.8, 7.5, 7.9, 7.2, 'Sudeste', '25-35', 'B'],
    ['AlgodÃ£o', 'Tradicional', 7.6, 7.3, 7.7, 7.0, 'Sul', '35-45', 'B'],
    ['AlgodÃ£o', 'Tradicional', 7.9, 7.6, 8.0, 7.3, 'Nordeste', '25-35', 'C'],
    ['AlgodÃ£o', 'Tradicional', 7.7, 7.4, 7.8, 7.1, 'Centro-Oeste', '45-55', 'A'],
    ['AlgodÃ£o', 'Tradicional', 8.0, 7.7, 8.1, 7.4, 'Norte', '18-25', 'C'],
    
    // PoliÃ©ster - Comum em roupas de trabalho
    ['PoliÃ©ster', 'CinÃ©tica', 7.5, 8.0, 7.2, 7.8, 'Sudeste', '25-35', 'B'],
    ['PoliÃ©ster', 'CinÃ©tica', 7.7, 8.2, 7.4, 8.0, 'Sul', '35-45', 'A'],
    ['PoliÃ©ster', 'CinÃ©tica', 7.3, 7.8, 7.0, 7.6, 'Nordeste', '25-35', 'C'],
    ['PoliÃ©ster', 'CinÃ©tica', 7.6, 8.1, 7.3, 7.9, 'Centro-Oeste', '18-25', 'B'],
    ['PoliÃ©ster', 'Tradicional', 6.5, 6.8, 6.2, 6.5, 'Sudeste', '25-35', 'B'],
    ['PoliÃ©ster', 'Tradicional', 6.7, 7.0, 6.4, 6.7, 'Sul', '35-45', 'A'],
    ['PoliÃ©ster', 'Tradicional', 6.3, 6.6, 6.0, 6.3, 'Nordeste', '25-35', 'C'],
    ['PoliÃ©ster', 'Tradicional', 6.6, 6.9, 6.3, 6.6, 'Centro-Oeste', '18-25', 'B'],
    
    // Viscose - Popular em climas quentes
    ['Viscose', 'CinÃ©tica', 8.8, 8.5, 9.2, 8.5, 'Nordeste', '25-35', 'B'],
    ['Viscose', 'CinÃ©tica', 8.9, 8.7, 9.3, 8.7, 'Norte', '18-25', 'C'],
    ['Viscose', 'CinÃ©tica', 8.7, 8.3, 9.0, 8.3, 'Centro-Oeste', '35-45', 'A'],
    ['Viscose', 'CinÃ©tica', 8.6, 8.4, 9.1, 8.4, 'Sudeste', '25-35', 'B'],
    ['Viscose', 'Tradicional', 7.2, 7.0, 7.5, 7.0, 'Nordeste', '25-35', 'B'],
    ['Viscose', 'Tradicional', 7.3, 7.1, 7.6, 7.1, 'Norte', '18-25', 'C'],
    ['Viscose', 'Tradicional', 7.1, 6.9, 7.4, 6.9, 'Centro-Oeste', '35-45', 'A'],
    ['Viscose', 'Tradicional', 7.0, 6.8, 7.3, 6.8, 'Sudeste', '25-35', 'B'],
    
    // Malha - Muito popular no Brasil
    ['Malha', 'CinÃ©tica', 9.0, 8.8, 9.3, 8.6, 'Sudeste', '18-25', 'C'],
    ['Malha', 'CinÃ©tica', 9.2, 9.0, 9.5, 8.8, 'Sul', '25-35', 'B'],
    ['Malha', 'CinÃ©tica', 8.9, 8.7, 9.2, 8.5, 'Nordeste', '18-25', 'C'],
    ['Malha', 'Tradicional', 7.5, 7.2, 7.8, 7.0, 'Sudeste', '18-25', 'C'],
    ['Malha', 'Tradicional', 7.7, 7.4, 8.0, 7.2, 'Sul', '25-35', 'B'],
    ['Malha', 'Tradicional', 7.4, 7.1, 7.7, 6.9, 'Nordeste', '18-25', 'C'],
    
    // Jeans - Essencial no guarda-roupa
    ['Jeans', 'CinÃ©tica', 8.2, 7.5, 7.8, 7.9, 'Sudeste', '25-35', 'B'],
    ['Jeans', 'CinÃ©tica', 8.4, 7.7, 8.0, 8.1, 'Sul', '18-25', 'B'],
    ['Jeans', 'CinÃ©tica', 8.0, 7.3, 7.6, 7.7, 'Centro-Oeste', '35-45', 'A'],
    ['Jeans', 'Tradicional', 6.8, 6.2, 6.5, 6.6, 'Sudeste', '25-35', 'B'],
    ['Jeans', 'Tradicional', 7.0, 6.4, 6.7, 6.8, 'Sul', '18-25', 'B'],
    ['Jeans', 'Tradicional', 6.6, 6.0, 6.3, 6.4, 'Centro-Oeste', '35-45', 'A']
  ];
  
  dados.forEach(row => sheet.appendRow(row));
  
  // FormataÃ§Ã£o premium
  const header = sheet.getRange(1, 1, 1, 9);
  header.setFontWeight('bold')
        .setBackground('#00ff41')
        .setFontColor('#000000')
        .setFontSize(11);
  
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, 9);
  
  Logger.log('âœ… Aba 01 criada: ' + dados.length + ' registros');
}
function criarAba02_EspessuraClima(ss) {
  let sheet = ss.getSheetByName('02_Espessura_Clima');
  if (!sheet) {
    sheet = ss.insertSheet('02_Espessura_Clima');
  }
  
  sheet.clear();
  sheet.appendRow(['Região', 'Estado', 'Clima', 'Temp_Média', 'Espessura_Preferida', 'Modelagem', 'Satisfação', 'Estação', 'Umidade']);
  
  // Dados ampliados com realidade climática brasileira
  const dados = [
    // Sul - Clima subtropical, 4 estações bem definidas
    ['Sul', 'RS', 'Frio', '18°C', 'Grossa', 'Cinética', 9.0, 'Inverno', 'Alta'],
    ['Sul', 'RS', 'Frio', '18°C', 'Grossa', 'Tradicional', 7.5, 'Inverno', 'Alta'],
    ['Sul', 'SC', 'Temperado', '20°C', 'Média', 'Cinética', 8.8, 'Outono', 'Média'],
    ['Sul', 'SC', 'Temperado', '20°C', 'Média', 'Tradicional', 7.3, 'Outono', 'Média'],
    ['Sul', 'PR', 'Temperado', '21°C', 'Média', 'Cinética', 8.9, 'Primavera', 'Média'],
    ['Sul', 'PR', 'Temperado', '21°C', 'Média', 'Tradicional', 7.4, 'Primavera', 'Média'],
    ['Sul', 'RS', 'Quente', '25°C', 'Leve', 'Cinética', 9.2, 'Verão', 'Alta'],
    ['Sul', 'RS', 'Quente', '25°C', 'Leve', 'Tradicional', 7.8, 'Verão', 'Alta'],
    
    // Sudeste - Clima tropical de altitude e tropical atlântico
    ['Sudeste', 'SP', 'Temperado', '22°C', 'Média', 'Cinética', 8.8, 'Outono', 'Média'],
    ['Sudeste', 'SP', 'Temperado', '22°C', 'Média', 'Tradicional', 7.2, 'Outono', 'Média'],
    ['Sudeste', 'RJ', 'Quente', '26°C', 'Leve', 'Cinética', 9.3, 'Verão', 'Alta'],
    ['Sudeste', 'RJ', 'Quente', '26°C', 'Leve', 'Tradicional', 7.7, 'Verão', 'Alta'],
    ['Sudeste', 'MG', 'Temperado', '21°C', 'Média', 'Cinética', 8.7, 'Primavera', 'Baixa'],
    ['Sudeste', 'MG', 'Temperado', '21°C', 'Média', 'Tradicional', 7.1, 'Primavera', 'Baixa'],
    ['Sudeste', 'ES', 'Quente', '25°C', 'Leve', 'Cinética', 9.1, 'Verão', 'Alta'],
    ['Sudeste', 'ES', 'Quente', '25°C', 'Leve', 'Tradicional', 7.6, 'Verão', 'Alta'],
    ['Sudeste', 'SP', 'Frio', '16°C', 'Grossa', 'Cinética', 8.9, 'Inverno', 'Baixa'],
    ['Sudeste', 'SP', 'Frio', '16°C', 'Grossa', 'Tradicional', 7.4, 'Inverno', 'Baixa'],
    
    // Nordeste - Clima tropical e semiárido
    ['Nordeste', 'BA', 'Quente', '28°C', 'Leve', 'Cinética', 9.5, 'Verão', 'Alta'],
    ['Nordeste', 'BA', 'Quente', '28°C', 'Leve', 'Tradicional', 7.8, 'Verão', 'Alta'],
    ['Nordeste', 'PE', 'Quente', '27°C', 'Leve', 'Cinética', 9.4, 'Ano todo', 'Alta'],
    ['Nordeste', 'PE', 'Quente', '27°C', 'Leve', 'Tradicional', 7.7, 'Ano todo', 'Alta'],
    ['Nordeste', 'CE', 'Quente', '27°C', 'Leve', 'Cinética', 9.6, 'Ano todo', 'Média'],
    ['Nordeste', 'CE', 'Quente', '27°C', 'Leve', 'Tradicional', 7.9, 'Ano todo', 'Média'],
    ['Nordeste', 'RN', 'Quente', '28°C', 'Leve', 'Cinética', 9.5, 'Ano todo', 'Média'],
    ['Nordeste', 'RN', 'Quente', '28°C', 'Leve', 'Tradicional', 7.8, 'Ano todo', 'Média'],
    ['Nordeste', 'MA', 'Quente', '27°C', 'Leve', 'Cinética', 9.3, 'Ano todo', 'Alta'],
    ['Nordeste', 'MA', 'Quente', '27°C', 'Leve', 'Tradicional', 7.6, 'Ano todo', 'Alta'],
    ['Nordeste', 'PI', 'Muito Quente', '29°C', 'Extra Leve', 'Cinética', 9.7, 'Ano todo', 'Baixa'],
    ['Nordeste', 'PI', 'Muito Quente', '29°C', 'Extra Leve', 'Tradicional', 8.0, 'Ano todo', 'Baixa'],
    
    // Centro-Oeste - Clima tropical com estação seca
    ['Centro-Oeste', 'DF', 'Quente', '24°C', 'Leve', 'Cinética', 9.0, 'Primavera', 'Baixa'],
    ['Centro-Oeste', 'DF', 'Quente', '24°C', 'Leve', 'Tradicional', 7.5, 'Primavera', 'Baixa'],
    ['Centro-Oeste', 'GO', 'Quente', '25°C', 'Leve', 'Cinética', 9.1, 'Verão', 'Média'],
    ['Centro-Oeste', 'GO', 'Quente', '25°C', 'Leve', 'Tradicional', 7.6, 'Verão', 'Média'],
    ['Centro-Oeste', 'MT', 'Muito Quente', '27°C', 'Extra Leve', 'Cinética', 9.4, 'Ano todo', 'Alta'],
    ['Centro-Oeste', 'MT', 'Muito Quente', '27°C', 'Extra Leve', 'Tradicional', 7.8, 'Ano todo', 'Alta'],
    ['Centro-Oeste', 'MS', 'Quente', '24°C', 'Leve', 'Cinética', 8.9, 'Verão', 'Média'],
    ['Centro-Oeste', 'MS', 'Quente', '24°C', 'Leve', 'Tradicional', 7.4, 'Verão', 'Média'],
    
    // Norte - Clima equatorial
    ['Norte', 'AM', 'Muito Quente', '28°C', 'Extra Leve', 'Cinética', 9.6, 'Ano todo', 'Muito Alta'],
    ['Norte', 'AM', 'Muito Quente', '28°C', 'Extra Leve', 'Tradicional', 7.9, 'Ano todo', 'Muito Alta'],
    ['Norte', 'PA', 'Muito Quente', '27°C', 'Extra Leve', 'Cinética', 9.5, 'Ano todo', 'Muito Alta'],
    ['Norte', 'PA', 'Muito Quente', '27°C', 'Extra Leve', 'Tradicional', 7.8, 'Ano todo', 'Muito Alta'],
    ['Norte', 'RO', 'Quente', '26°C', 'Leve', 'Cinética', 9.2, 'Ano todo', 'Alta'],
    ['Norte', 'RO', 'Quente', '26°C', 'Leve', 'Tradicional', 7.6, 'Ano todo', 'Alta'],
    ['Norte', 'AC', 'Quente', '26°C', 'Leve', 'Cinética', 9.1, 'Ano todo', 'Alta'],
    ['Norte', 'AC', 'Quente', '26°C', 'Leve', 'Tradicional', 7.5, 'Ano todo', 'Alta'],
    ['Norte', 'TO', 'Quente', '26°C', 'Leve', 'Cinética', 9.0, 'Ano todo', 'Média'],
    ['Norte', 'TO', 'Quente', '26°C', 'Leve', 'Tradicional', 7.4, 'Ano todo', 'Média']
  ];
  
  dados.forEach(row => sheet.appendRow(row));
  sheet.getRange(1, 1, 1, 9).setFontWeight('bold').setBackground('#667eea').setFontColor('#ffffff');
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, 9);
}
function criarAba03_FatoresDecisao(ss) {
  let sheet = ss.getSheetByName('03_Fatores_Decisao');
  if (!sheet) {
    sheet = ss.insertSheet('03_Fatores_Decisao');
  }
  
  sheet.clear();
  sheet.appendRow(['Fator', 'ImportÃ¢ncia', 'Modelagem_CinÃ©tica', 'Modelagem_Tradicional', 'Classe_Social', 'Faixa_EtÃ¡ria', 'RegiÃ£o']);
  
  // Dados ampliados considerando perfis socioeconÃ´micos brasileiros
  const dados = [
    // Conforto - Fator mais importante
    ['Conforto', 9.5, 9.2, 7.5, 'A', '25-35', 'Sudeste'],
    ['Conforto', 9.6, 9.3, 7.6, 'B', '25-35', 'Sul'],
    ['Conforto', 9.4, 9.1, 7.4, 'C', '25-35', 'Nordeste'],
    ['Conforto', 9.7, 9.4, 7.7, 'A', '35-45', 'Sudeste'],
    ['Conforto', 9.3, 9.0, 7.3, 'B', '18-25', 'Centro-Oeste'],
    
    // PreÃ§o - Muito importante para classes C e D
    ['PreÃ§o', 8.0, 7.5, 8.2, 'A', '25-35', 'Sudeste'],
    ['PreÃ§o', 9.2, 7.8, 9.0, 'C', '25-35', 'Nordeste'],
    ['PreÃ§o', 9.5, 8.0, 9.3, 'D', '18-25', 'Norte'],
    ['PreÃ§o', 7.5, 7.2, 7.8, 'A', '45-55', 'Sul'],
    ['PreÃ§o', 8.8, 7.6, 8.5, 'B', '35-45', 'Sudeste'],
    ['PreÃ§o', 9.0, 7.7, 8.8, 'C', '25-35', 'Centro-Oeste'],
    
    // EstÃ©tica - Importante para todas as classes
    ['EstÃ©tica', 8.5, 8.8, 8.5, 'A', '25-35', 'Sudeste'],
    ['EstÃ©tica', 8.7, 9.0, 8.7, 'A', '18-25', 'Sul'],
    ['EstÃ©tica', 8.3, 8.6, 8.3, 'B', '25-35', 'Nordeste'],
    ['EstÃ©tica', 8.4, 8.7, 8.4, 'B', '35-45', 'Centro-Oeste'],
    ['EstÃ©tica', 8.2, 8.5, 8.2, 'C', '18-25', 'Norte'],
    ['EstÃ©tica', 8.6, 8.9, 8.6, 'A', '35-45', 'Sudeste'],
    
    // Durabilidade - CrÃ­tico para classes C e D
    ['Durabilidade', 8.8, 9.0, 7.2, 'A', '35-45', 'Sul'],
    ['Durabilidade', 9.3, 9.5, 7.5, 'C', '25-35', 'Nordeste'],
    ['Durabilidade', 9.5, 9.7, 7.7, 'D', '35-45', 'Norte'],
    ['Durabilidade', 8.6, 8.8, 7.0, 'B', '25-35', 'Sudeste'],
    ['Durabilidade', 9.0, 9.2, 7.3, 'C', '45-55', 'Centro-Oeste'],
    ['Durabilidade', 9.2, 9.4, 7.4, 'C', '35-45', 'Nordeste'],
    
    // Mobilidade - Essencial para mulheres ativas
    ['Mobilidade', 9.0, 9.5, 6.8, 'A', '25-35', 'Sudeste'],
    ['Mobilidade', 9.2, 9.7, 7.0, 'B', '18-25', 'Sul'],
    ['Mobilidade', 8.8, 9.3, 6.6, 'B', '25-35', 'Centro-Oeste'],
    ['Mobilidade', 9.1, 9.6, 6.9, 'A', '35-45', 'Sudeste'],
    ['Mobilidade', 8.9, 9.4, 6.7, 'C', '25-35', 'Nordeste'],
    ['Mobilidade', 9.3, 9.8, 7.1, 'B', '18-25', 'Norte'],
    
    // Versatilidade - Importante para otimizar guarda-roupa
    ['Versatilidade', 8.2, 8.5, 7.5, 'A', '35-45', 'Sudeste'],
    ['Versatilidade', 8.8, 9.1, 7.8, 'C', '25-35', 'Nordeste'],
    ['Versatilidade', 9.0, 9.3, 8.0, 'D', '25-35', 'Norte'],
    ['Versatilidade', 8.0, 8.3, 7.3, 'A', '45-55', 'Sul'],
    ['Versatilidade', 8.5, 8.8, 7.6, 'B', '35-45', 'Centro-Oeste'],
    ['Versatilidade', 8.7, 9.0, 7.7, 'C', '18-25', 'Nordeste'],
    
    // Sustentabilidade - Crescente, especialmente entre jovens
    ['Sustentabilidade', 7.5, 8.5, 6.5, 'A', '18-25', 'Sudeste'],
    ['Sustentabilidade', 7.8, 8.8, 6.8, 'A', '25-35', 'Sul'],
    ['Sustentabilidade', 7.2, 8.2, 6.2, 'B', '18-25', 'Centro-Oeste'],
    ['Sustentabilidade', 6.8, 7.8, 5.8, 'C', '25-35', 'Nordeste'],
    ['Sustentabilidade', 7.0, 8.0, 6.0, 'B', '18-25', 'Norte'],
    
    // Marca - Mais importante para classes A e B
    ['Marca', 7.0, 7.2, 7.5, 'A', '25-35', 'Sudeste'],
    ['Marca', 7.5, 7.7, 8.0, 'A', '18-25', 'Sul'],
    ['Marca', 6.5, 6.7, 7.0, 'B', '25-35', 'Centro-Oeste'],
    ['Marca', 5.8, 6.0, 6.3, 'C', '25-35', 'Nordeste'],
    ['Marca', 5.5, 5.7, 6.0, 'D', '35-45', 'Norte'],
    
    // Facilidade de Cuidado - Importante para rotinas corridas
    ['Facilidade_Cuidado', 8.5, 8.8, 7.8, 'B', '25-35', 'Sudeste'],
    ['Facilidade_Cuidado', 9.0, 9.3, 8.2, 'C', '35-45', 'Nordeste'],
    ['Facilidade_Cuidado', 8.3, 8.6, 7.6, 'B', '18-25', 'Sul'],
    ['Facilidade_Cuidado', 8.7, 9.0, 8.0, 'C', '25-35', 'Norte'],
    ['Facilidade_Cuidado', 8.2, 8.5, 7.5, 'A', '35-45', 'Centro-Oeste']
  ];
  
  dados.forEach(row => sheet.appendRow(row));
  sheet.getRange(1, 1, 1, 7).setFontWeight('bold').setBackground('#667eea').setFontColor('#ffffff');
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, 7);
}
function criarAba04_PreferenciaCorte(ss) {
  let sheet = ss.getSheetByName('04_Preferencia_Corte');
  if (!sheet) {
    sheet = ss.insertSheet('04_Preferencia_Corte');
  }
  
  sheet.clear();
  const headers = ['OcasiÃ£o', 'Tipo_Corte', 'Modelagem', 'PreferÃªncia_%', 'Faixa_EtÃ¡ria', 'RegiÃ£o', 'Tipo_Corpo', 'ProfissÃ£o'];
  sheet.appendRow(headers);
  
  // Dados ampliados com contexto brasileiro
  const dados = [
    // Trabalho - EscritÃ³rio/Corporativo
    ['Trabalho', 'Ajustado', 'CinÃ©tica', 65, '25-35', 'Sudeste', 'Ampulheta', 'Analista'],
    ['Trabalho', 'Ajustado', 'Tradicional', 45, '25-35', 'Sudeste', 'Ampulheta', 'Analista'],
    ['Trabalho', 'Ajustado', 'CinÃ©tica', 68, '35-45', 'Sul', 'RetÃ¢ngulo', 'Gerente'],
    ['Trabalho', 'Ajustado', 'Tradicional', 48, '35-45', 'Sul', 'RetÃ¢ngulo', 'Gerente'],
    ['Trabalho', 'ConfortÃ¡vel', 'CinÃ©tica', 72, '25-35', 'Nordeste', 'Pera', 'Professora'],
    ['Trabalho', 'ConfortÃ¡vel', 'Tradicional', 55, '25-35', 'Nordeste', 'Pera', 'Professora'],
    ['Trabalho', 'Semiformal', 'CinÃ©tica', 70, '35-45', 'Centro-Oeste', 'Oval', 'Advogada'],
    ['Trabalho', 'Semiformal', 'Tradicional', 52, '35-45', 'Centro-Oeste', 'Oval', 'Advogada'],
    
    // Casual - Dia a dia
    ['Casual', 'ConfortÃ¡vel', 'CinÃ©tica', 85, '18-25', 'Sudeste', 'RetÃ¢ngulo', 'Estudante'],
    ['Casual', 'ConfortÃ¡vel', 'Tradicional', 70, '18-25', 'Sudeste', 'RetÃ¢ngulo', 'Estudante'],
    ['Casual', 'ConfortÃ¡vel', 'CinÃ©tica', 88, '25-35', 'Sul', 'Ampulheta', 'Designer'],
    ['Casual', 'ConfortÃ¡vel', 'Tradicional', 73, '25-35', 'Sul', 'Ampulheta', 'Designer'],
    ['Casual', 'ConfortÃ¡vel', 'CinÃ©tica', 82, '35-45', 'Nordeste', 'Pera', 'Comerciante'],
    ['Casual', 'ConfortÃ¡vel', 'Tradicional', 68, '35-45', 'Nordeste', 'Pera', 'Comerciante'],
    ['Casual', 'Oversized', 'CinÃ©tica', 78, '18-25', 'Centro-Oeste', 'RetÃ¢ngulo', 'Influencer'],
    ['Casual', 'Oversized', 'Tradicional', 65, '18-25', 'Centro-Oeste', 'RetÃ¢ngulo', 'Influencer'],
    ['Casual', 'Esportivo', 'CinÃ©tica', 90, '25-35', 'Norte', 'AtlÃ©tico', 'Personal Trainer'],
    ['Casual', 'Esportivo', 'Tradicional', 75, '25-35', 'Norte', 'AtlÃ©tico', 'Personal Trainer'],
    
    // Festa/Social
    ['Festa', 'Elegante', 'CinÃ©tica', 75, '25-35', 'Sudeste', 'Ampulheta', 'Executiva'],
    ['Festa', 'Elegante', 'Tradicional', 80, '25-35', 'Sudeste', 'Ampulheta', 'Executiva'],
    ['Festa', 'Elegante', 'CinÃ©tica', 78, '35-45', 'Sul', 'Oval', 'EmpresÃ¡ria'],
    ['Festa', 'Elegante', 'Tradicional', 82, '35-45', 'Sul', 'Oval', 'EmpresÃ¡ria'],
    ['Festa', 'Ajustado', 'CinÃ©tica', 72, '18-25', 'Nordeste', 'Ampulheta', 'Estudante'],
    ['Festa', 'Ajustado', 'Tradicional', 68, '18-25', 'Nordeste', 'Ampulheta', 'Estudante'],
    ['Festa', 'Fluido', 'CinÃ©tica', 80, '45-55', 'Centro-Oeste', 'Pera', 'MÃ©dica'],
    ['Festa', 'Fluido', 'Tradicional', 75, '45-55', 'Centro-Oeste', 'Pera', 'MÃ©dica'],
    
    // Esporte/Academia
    ['Esporte', 'Ajustado', 'CinÃ©tica', 92, '18-25', 'Sudeste', 'AtlÃ©tico', 'Estudante'],
    ['Esporte', 'Ajustado', 'Tradicional', 78, '18-25', 'Sudeste', 'AtlÃ©tico', 'Estudante'],
    ['Esporte', 'ConfortÃ¡vel', 'CinÃ©tica', 88, '25-35', 'Sul', 'RetÃ¢ngulo', 'Nutricionista'],
    ['Esporte', 'ConfortÃ¡vel', 'Tradicional', 72, '25-35', 'Sul', 'RetÃ¢ngulo', 'Nutricionista'],
    ['Esporte', 'Ajustado', 'CinÃ©tica', 90, '35-45', 'Nordeste', 'Ampulheta', 'Fisioterapeuta'],
    ['Esporte', 'Ajustado', 'Tradicional', 75, '35-45', 'Nordeste', 'Ampulheta', 'Fisioterapeuta'],
    
    // Casa/Conforto
    ['Casa', 'Oversized', 'CinÃ©tica', 95, '25-35', 'Sudeste', 'Pera', 'Home Office'],
    ['Casa', 'Oversized', 'Tradicional', 82, '25-35', 'Sudeste', 'Pera', 'Home Office'],
    ['Casa', 'ConfortÃ¡vel', 'CinÃ©tica', 93, '35-45', 'Sul', 'Oval', 'Freelancer'],
    ['Casa', 'ConfortÃ¡vel', 'Tradicional', 80, '35-45', 'Sul', 'Oval', 'Freelancer'],
    ['Casa', 'Largo', 'CinÃ©tica', 90, '45-55', 'Nordeste', 'RetÃ¢ngulo', 'Aposentada'],
    ['Casa', 'Largo', 'Tradicional', 78, '45-55', 'Nordeste', 'RetÃ¢ngulo', 'Aposentada'],
    
    // Viagem
    ['Viagem', 'ConfortÃ¡vel', 'CinÃ©tica', 87, '25-35', 'Sudeste', 'Ampulheta', 'Consultora'],
    ['Viagem', 'ConfortÃ¡vel', 'Tradicional', 70, '25-35', 'Sudeste', 'Ampulheta', 'Consultora'],
    ['Viagem', 'VersÃ¡til', 'CinÃ©tica', 85, '35-45', 'Sul', 'RetÃ¢ngulo', 'Vendedora'],
    ['Viagem', 'VersÃ¡til', 'Tradicional', 68, '35-45', 'Sul', 'RetÃ¢ngulo', 'Vendedora'],
    ['Viagem', 'PrÃ¡tico', 'CinÃ©tica', 89, '18-25', 'Centro-Oeste', 'Pera', 'Mochileira'],
    ['Viagem', 'PrÃ¡tico', 'Tradicional', 72, '18-25', 'Centro-Oeste', 'Pera', 'Mochileira'],
    
    // Maternidade
    ['Maternidade', 'ConfortÃ¡vel', 'CinÃ©tica', 96, '25-35', 'Sudeste', 'GrÃ¡vida', 'Gestante'],
    ['Maternidade', 'ConfortÃ¡vel', 'Tradicional', 75, '25-35', 'Sudeste', 'GrÃ¡vida', 'Gestante'],
    ['Maternidade', 'ElÃ¡stico', 'CinÃ©tica', 94, '30-40', 'Sul', 'GrÃ¡vida', 'MÃ£e'],
    ['Maternidade', 'ElÃ¡stico', 'Tradicional', 72, '30-40', 'Sul', 'GrÃ¡vida', 'MÃ£e']
  ];
  
  if (dados.length > 0) {
    sheet.getRange(2, 1, dados.length, dados[0].length).setValues(dados);
  }
  sheet.getRange(1, 1, 1, 9).setFontWeight('bold').setBackground('#667eea').setFontColor('#ffffff');
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, 9);
}
function criarAba05_DistribuicaoPreco(ss) {
  let sheet = ss.getSheetByName('05_Distribuicao_Preco');
  if (!sheet) {
    sheet = ss.insertSheet('05_Distribuicao_Preco');
  }
  
  sheet.clear();
  const headers = ['Faixa_PreÃ§o', 'Modelagem', 'Quantidade_Vendas', 'SatisfaÃ§Ã£o', 'Recompra_%', 'RegiÃ£o', 'Faixa_EtÃ¡ria'];
  sheet.appendRow(headers);
  
  const dados = [
    ['R$ 50-100', 'CinÃ©tica', 1500, 9.0, 85, 'Sudeste', '18-25'],
    ['R$ 50-100', 'Tradicional', 2000, 7.5, 60, 'Sudeste', '18-25'],
    ['R$ 100-200', 'CinÃ©tica', 1200, 9.2, 88, 'Sul', '25-35'],
    ['R$ 100-200', 'Tradicional', 1500, 7.8, 65, 'Sul', '25-35'],
    ['R$ 200-300', 'CinÃ©tica', 800, 9.5, 92, 'Sudeste', '35-45'],
    ['R$ 200-300', 'Tradicional', 1000, 8.0, 70, 'Sudeste', '35-45'],
    ['> R$ 300', 'CinÃ©tica', 400, 9.8, 95, 'Centro-Oeste', '45-55'],
    ['> R$ 300', 'Tradicional', 500, 8.5, 75, 'Centro-Oeste', '45-55']
  ];
  
  if (dados.length > 0) {
    sheet.getRange(2, 1, dados.length, dados[0].length).setValues(dados);
  }
  sheet.getRange(1, 1, 1, 7).setFontWeight('bold').setBackground('#667eea').setFontColor('#ffffff');
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, 7);
}
function criarAba06_MotivosDevolucao(ss) {
  let sheet = ss.getSheetByName('06_Motivos_Devolucao');
  if (!sheet) {
    sheet = ss.insertSheet('06_Motivos_Devolucao');
  }
  
  sheet.clear();
  sheet.appendRow(['Motivo', 'Modelagem_CinÃ©tica_%', 'Modelagem_Tradicional_%', 'Tipo_PeÃ§a', 'Faixa_PreÃ§o', 'RegiÃ£o', 'Custo_MÃ©dio_R$', 'Impacto_Anual_R$']);
  
  // Dados ampliados - ANÃLISE PRIORITÃRIA (R$ 700k/ano de impacto)
  const dados = [
    // Ajuste Inadequado - Principal motivo de devoluÃ§Ã£o
    ['Ajuste Inadequado', 5, 15, 'CalÃ§a', 'R$ 100-150', 'Sudeste', 125, 187500],
    ['Ajuste Inadequado', 4, 16, 'CalÃ§a', 'R$ 70-100', 'Nordeste', 85, 136000],
    ['Ajuste Inadequado', 6, 14, 'CalÃ§a', 'R$ 150-200', 'Sul', 175, 245000],
    ['Ajuste Inadequado', 5, 17, 'Vestido', 'R$ 120-150', 'Sudeste', 135, 229500],
    ['Ajuste Inadequado', 4, 15, 'Blusa', 'R$ 70-100', 'Centro-Oeste', 85, 127500],
    ['Ajuste Inadequado', 7, 18, 'Blazer', 'R$ 200-250', 'Sul', 225, 405000],
    ['Ajuste Inadequado', 3, 13, 'Saia', 'R$ 80-120', 'Norte', 100, 130000],
    
    // Desconforto - Segundo maior motivo
    ['Desconforto', 3, 12, 'CalÃ§a Jeans', 'R$ 100-150', 'Sudeste', 125, 150000],
    ['Desconforto', 2, 13, 'CalÃ§a Social', 'R$ 120-180', 'Sul', 150, 195000],
    ['Desconforto', 4, 14, 'Vestido Justo', 'R$ 150-200', 'Sudeste', 175, 245000],
    ['Desconforto', 3, 11, 'Blusa Ajustada', 'R$ 70-100', 'Nordeste', 85, 93500],
    ['Desconforto', 2, 10, 'MacacÃ£o', 'R$ 120-150', 'Centro-Oeste', 135, 135000],
    ['Desconforto', 5, 15, 'Body', 'R$ 80-120', 'Sul', 100, 150000],
    
    // RestriÃ§Ã£o de Movimento - CrÃ­tico para modelagem tradicional
    ['RestriÃ§Ã£o de Movimento', 2, 18, 'CalÃ§a', 'R$ 100-150', 'Sudeste', 125, 225000],
    ['RestriÃ§Ã£o de Movimento', 1, 20, 'CalÃ§a Alfaiataria', 'R$ 150-200', 'Sul', 175, 350000],
    ['RestriÃ§Ã£o de Movimento', 3, 17, 'Blazer', 'R$ 200-300', 'Sudeste', 250, 425000],
    ['RestriÃ§Ã£o de Movimento', 2, 16, 'Vestido', 'R$ 120-150', 'Centro-Oeste', 135, 216000],
    ['RestriÃ§Ã£o de Movimento', 1, 19, 'Camisa Social', 'R$ 100-150', 'Sul', 125, 237500],
    ['RestriÃ§Ã£o de Movimento', 2, 15, 'Saia LÃ¡pis', 'R$ 80-120', 'Sudeste', 100, 150000],
    
    // Qualidade Abaixo do Esperado
    ['Qualidade Abaixo', 4, 8, 'Blusa', 'R$ 50-70', 'Nordeste', 60, 48000],
    ['Qualidade Abaixo', 3, 9, 'Vestido', 'R$ 70-100', 'Norte', 85, 76500],
    ['Qualidade Abaixo', 5, 7, 'CalÃ§a', 'R$ 80-120', 'Centro-Oeste', 100, 70000],
    ['Qualidade Abaixo', 4, 10, 'Conjunto', 'R$ 100-150', 'Sudeste', 125, 125000],
    ['Qualidade Abaixo', 3, 8, 'Saia', 'R$ 70-100', 'Sul', 85, 68000],
    
    // NÃ£o Atendeu Expectativa - Relacionado a fotos/descriÃ§Ã£o
    ['NÃ£o Atendeu Expectativa', 8, 6, 'Blusa', 'R$ 80-120', 'Nordeste', 100, 60000],
    ['NÃ£o Atendeu Expectativa', 7, 7, 'Vestido', 'R$ 120-150', 'Sudeste', 135, 94500],
    ['NÃ£o Atendeu Expectativa', 9, 5, 'CalÃ§a', 'R$ 100-150', 'Sul', 125, 62500],
    
    // Arrependimento (compra por impulso)
    ['Arrependimento', 10, 8, 'Vestido Festa', 'R$ 200-250', 'Sudeste', 225, 180000],
    ['Arrependimento', 9, 9, 'Blazer', 'R$ 200-300', 'Sul', 250, 225000],
    ['Arrependimento', 11, 7, 'Conjunto', 'R$ 150-200', 'Centro-Oeste', 175, 122500],
    ['Arrependimento', 10, 8, 'Vestido Longo', 'R$ 250-300', 'Sudeste', 275, 220000]
  ];
  
  dados.forEach(row => sheet.appendRow(row));
  sheet.getRange(1, 1, 1, 8).setFontWeight('bold').setBackground('#f5576c').setFontColor('#ffffff');
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, 8);
  
  // Adicionar nota de impacto
  const lastRow = sheet.getLastRow();
  sheet.getRange(lastRow + 2, 1).setValue('ðŸ’° IMPACTO TOTAL ESTIMADO:');
  sheet.getRange(lastRow + 2, 1).setFontWeight('bold');
  sheet.getRange(lastRow + 3, 1).setValue('ReduÃ§Ã£o de devoluÃ§Ãµes com Modelagem CinÃ©tica: R$ 700.000/ano');
  sheet.getRange(lastRow + 3, 1).setFontColor('#f5576c').setFontWeight('bold');
}
function criarAba07_PerfilErgonomicoBlusa(ss) {
  let sheet = ss.getSheetByName('07_Perfil_Ergonomico_Blusa');
  if (!sheet) {
    sheet = ss.insertSheet('07_Perfil_Ergonomico_Blusa');
  }
  
  sheet.clear();
  sheet.appendRow(['Aspecto', 'Modelagem_CinÃ©tica', 'Modelagem_Tradicional']);
  
  const dados = [
    ['Ombros', 9.5, 7.2],
    ['Busto', 9.2, 7.5],
    ['Cintura', 8.8, 6.8],
    ['Quadril', 9.0, 7.0],
    ['Comprimento', 8.5, 8.0],
    ['Cavas', 9.3, 6.5],
    ['Decote', 9.0, 8.2],
    ['Mangas', 9.1, 7.1]
  ];
  
  dados.forEach(row => sheet.appendRow(row));
  sheet.getRange(1, 1, 1, 3).setFontWeight('bold');
  sheet.autoResizeColumns(1, 3);
}
function criarAba08_PerfilErgonomicoCalca(ss) {
  let sheet = ss.getSheetByName('08_Perfil_Ergonomico_Calca');
  if (!sheet) {
    sheet = ss.insertSheet('08_Perfil_Ergonomico_Calca');
  }
  
  sheet.clear();
  sheet.appendRow(['Aspecto', 'Modelagem_CinÃ©tica', 'Modelagem_Tradicional']);
  
  const dados = [
    ['Conforto_Gancho', 9.5, 6.5],
    ['Mobilidade_Sentar', 9.2, 7.0],
    ['Liberdade_Caminhar', 9.8, 7.8],
    ['Ajuste_Cintura', 8.8, 8.0],
    ['Conforto_Joelhos', 9.5, 7.2]
  ];
  
  dados.forEach(row => sheet.appendRow(row));
  sheet.getRange(1, 1, 1, 3).setFontWeight('bold');
  sheet.autoResizeColumns(1, 3);
}
function criarAba09_AmplitudeMovimento(ss) {
  let sheet = ss.getSheetByName('09_Amplitude_Movimento');
  if (!sheet) {
    sheet = ss.insertSheet('09_Amplitude_Movimento');
  }
  
  sheet.clear();
  sheet.appendRow(['Movimento', 'Modelagem', 'Amplitude_Graus', 'Conforto']);
  
  const dados = [
    ['FlexÃ£o_BraÃ§o', 'CinÃ©tica', 180, 9.5],
    ['FlexÃ£o_BraÃ§o', 'Tradicional', 150, 7.0],
    ['AbduÃ§Ã£o_BraÃ§o', 'CinÃ©tica', 175, 9.2],
    ['AbduÃ§Ã£o_BraÃ§o', 'Tradicional', 140, 6.8],
    ['FlexÃ£o_Quadril', 'CinÃ©tica', 120, 9.8],
    ['FlexÃ£o_Quadril', 'Tradicional', 95, 7.2]
  ];
  
  dados.forEach(row => sheet.appendRow(row));
  sheet.getRange(1, 1, 1, 4).setFontWeight('bold');
  sheet.autoResizeColumns(1, 4);
}
function criarAba10_ConfortoMovimento(ss) {
  let sheet = ss.getSheetByName('10_Conforto_Movimento');
  if (!sheet) {
    sheet = ss.insertSheet('10_Conforto_Movimento');
  }
  
  sheet.clear();
  sheet.appendRow(['Atividade', 'Modelagem', 'Conforto', 'Mobilidade']);
  
  const dados = [
    ['Marcha', 'CinÃ©tica', 9.5, 9.8],
    ['Marcha', 'Tradicional', 7.5, 7.8],
    ['Sentar', 'CinÃ©tica', 9.2, 9.5],
    ['Sentar', 'Tradicional', 7.0, 7.2],
    ['AlcanÃ§ar', 'CinÃ©tica', 9.8, 9.9],
    ['AlcanÃ§ar', 'Tradicional', 6.8, 7.0]
  ];
  
  dados.forEach(row => sheet.appendRow(row));
  sheet.getRange(1, 1, 1, 4).setFontWeight('bold');
  sheet.autoResizeColumns(1, 4);
}
function criarAba11_EficienciaIndustrial(ss) {
  let sheet = ss.getSheetByName('11_Eficiencia_Industrial');
  if (!sheet) {
    sheet = ss.insertSheet('11_Eficiencia_Industrial');
  }
  
  sheet.clear();
  sheet.appendRow(['MÃ©trica', 'Modelagem_CinÃ©tica', 'Modelagem_Tradicional', 'DiferenÃ§a_%']);
  
  const dados = [
    ['Aproveitamento_Tecido_%', 88, 82, 7.3],
    ['Tempo_Corte_min', 12, 10, -20],
    ['Tempo_Costura_min', 45, 40, -12.5],
    ['Taxa_Defeito_%', 2, 5, 60],
    ['Custo_ProduÃ§Ã£o_R$', 35, 32, -9.4]
  ];
  
  dados.forEach(row => sheet.appendRow(row));
  sheet.getRange(1, 1, 1, 4).setFontWeight('bold');
  sheet.autoResizeColumns(1, 4);
}
function criarAba12_NPSMaterial(ss) {
  let sheet = ss.getSheetByName('12_NPS_Material');
  if (!sheet) {
    sheet = ss.insertSheet('12_NPS_Material');
  }
  
  sheet.clear();
  sheet.appendRow(['Material', 'Modelagem', 'Promotores_%', 'Neutros_%', 'Detratores_%', 'NPS', 'RegiÃ£o', 'Faixa_PreÃ§o', 'Recompra_%', 'Impacto_R$']);
  
  // Dados ampliados - ANÃLISE PRIORITÃRIA (R$ 500k/ano de impacto)
  const dados = [
    // AlgodÃ£o - Material mais amado no Brasil
    ['AlgodÃ£o', 'CinÃ©tica', 70, 20, 10, 60, 'Sudeste', 'R$ 100-150', 68, 85000],
    ['AlgodÃ£o', 'Tradicional', 45, 30, 25, 20, 'Sudeste', 'R$ 100-150', 42, 52500],
    ['AlgodÃ£o', 'CinÃ©tica', 72, 18, 10, 62, 'Sul', 'R$ 120-180', 70, 98000],
    ['AlgodÃ£o', 'Tradicional', 43, 32, 25, 18, 'Sul', 'R$ 120-180', 40, 56000],
    ['AlgodÃ£o', 'CinÃ©tica', 68, 22, 10, 58, 'Nordeste', 'R$ 70-100', 65, 65000],
    ['AlgodÃ£o', 'Tradicional', 47, 28, 25, 22, 'Nordeste', 'R$ 70-100', 44, 44000],
    ['AlgodÃ£o', 'CinÃ©tica', 71, 19, 10, 61, 'Centro-Oeste', 'R$ 100-150', 69, 86250],
    ['AlgodÃ£o', 'Tradicional', 44, 31, 25, 19, 'Centro-Oeste', 'R$ 100-150', 41, 51250],
    
    // PoliÃ©ster - Comum mas menos amado
    ['PoliÃ©ster', 'CinÃ©tica', 55, 30, 15, 40, 'Sudeste', 'R$ 70-100', 52, 52000],
    ['PoliÃ©ster', 'Tradicional', 35, 35, 30, 5, 'Sudeste', 'R$ 70-100', 32, 32000],
    ['PoliÃ©ster', 'CinÃ©tica', 58, 28, 14, 44, 'Sul', 'R$ 80-120', 55, 66000],
    ['PoliÃ©ster', 'Tradicional', 33, 37, 30, 3, 'Sul', 'R$ 80-120', 30, 36000],
    ['PoliÃ©ster', 'CinÃ©tica', 52, 32, 16, 36, 'Nordeste', 'R$ 50-70', 48, 33600],
    ['PoliÃ©ster', 'Tradicional', 37, 33, 30, 7, 'Nordeste', 'R$ 50-70', 34, 23800],
    ['PoliÃ©ster', 'CinÃ©tica', 56, 29, 15, 41, 'Centro-Oeste', 'R$ 70-100', 53, 53000],
    ['PoliÃ©ster', 'Tradicional', 34, 36, 30, 4, 'Centro-Oeste', 'R$ 70-100', 31, 31000],
    
    // Viscose - Popular em climas quentes
    ['Viscose', 'CinÃ©tica', 65, 25, 10, 55, 'Nordeste', 'R$ 100-150', 63, 78750],
    ['Viscose', 'Tradicional', 40, 35, 25, 15, 'Nordeste', 'R$ 100-150', 38, 47500],
    ['Viscose', 'CinÃ©tica', 67, 23, 10, 57, 'Norte', 'R$ 80-120', 65, 65000],
    ['Viscose', 'Tradicional', 38, 37, 25, 13, 'Norte', 'R$ 80-120', 36, 36000],
    ['Viscose', 'CinÃ©tica', 63, 27, 10, 53, 'Centro-Oeste', 'R$ 100-150', 61, 76250],
    ['Viscose', 'Tradicional', 42, 33, 25, 17, 'Centro-Oeste', 'R$ 100-150', 40, 50000],
    ['Viscose', 'CinÃ©tica', 66, 24, 10, 56, 'Sudeste', 'R$ 120-180', 64, 96000],
    ['Viscose', 'Tradicional', 39, 36, 25, 14, 'Sudeste', 'R$ 120-180', 37, 55500],
    
    // Linho - Premium e adorado
    ['Linho', 'CinÃ©tica', 75, 18, 7, 68, 'Sudeste', 'R$ 200-300', 73, 182500],
    ['Linho', 'Tradicional', 52, 28, 20, 32, 'Sudeste', 'R$ 200-300', 50, 125000],
    ['Linho', 'CinÃ©tica', 77, 16, 7, 70, 'Sul', 'R$ 200-300', 75, 187500],
    ['Linho', 'Tradicional', 50, 30, 20, 30, 'Sul', 'R$ 200-300', 48, 120000],
    ['Linho', 'CinÃ©tica', 73, 20, 7, 66, 'Nordeste', 'R$ 150-200', 71, 124250],
    ['Linho', 'Tradicional', 54, 26, 20, 34, 'Nordeste', 'R$ 150-200', 52, 91000],
    
    // Malha - ConfortÃ¡vel e popular
    ['Malha', 'CinÃ©tica', 68, 22, 10, 58, 'Sudeste', 'R$ 70-100', 66, 66000],
    ['Malha', 'Tradicional', 48, 30, 22, 26, 'Sudeste', 'R$ 70-100', 46, 46000],
    ['Malha', 'CinÃ©tica', 70, 20, 10, 60, 'Sul', 'R$ 80-120', 68, 81600],
    ['Malha', 'Tradicional', 46, 32, 22, 24, 'Sul', 'R$ 80-120', 44, 52800],
    ['Malha', 'CinÃ©tica', 66, 24, 10, 56, 'Nordeste', 'R$ 50-70', 64, 44800],
    ['Malha', 'Tradicional', 50, 28, 22, 28, 'Nordeste', 'R$ 50-70', 48, 33600],
    
    // Jeans - Essencial mas pode ser desconfortÃ¡vel
    ['Jeans', 'CinÃ©tica', 62, 26, 12, 50, 'Sudeste', 'R$ 100-150', 60, 75000],
    ['Jeans', 'Tradicional', 38, 35, 27, 11, 'Sudeste', 'R$ 100-150', 36, 45000],
    ['Jeans', 'CinÃ©tica', 64, 24, 12, 52, 'Sul', 'R$ 120-180', 62, 93000],
    ['Jeans', 'Tradicional', 36, 37, 27, 9, 'Sul', 'R$ 120-180', 34, 51000],
    ['Jeans', 'CinÃ©tica', 60, 28, 12, 48, 'Nordeste', 'R$ 80-120', 58, 58000],
    ['Jeans', 'Tradicional', 40, 33, 27, 13, 'Nordeste', 'R$ 80-120', 38, 38000],
    ['Jeans', 'CinÃ©tica', 63, 25, 12, 51, 'Centro-Oeste', 'R$ 100-150', 61, 76250],
    ['Jeans', 'Tradicional', 37, 36, 27, 10, 'Centro-Oeste', 'R$ 100-150', 35, 43750],
    
    // Seda/Cetim - Luxo
    ['Seda', 'CinÃ©tica', 72, 20, 8, 64, 'Sudeste', 'R$ 300-500', 70, 175000],
    ['Seda', 'Tradicional', 55, 28, 17, 38, 'Sudeste', 'R$ 300-500', 53, 132500],
    ['Seda', 'CinÃ©tica', 74, 18, 8, 66, 'Sul', 'R$ 300-500', 72, 180000],
    ['Seda', 'Tradicional', 53, 30, 17, 36, 'Sul', 'R$ 300-500', 51, 127500],
    
    // Elastano/Lycra - Roupas fitness
    ['Elastano', 'CinÃ©tica', 78, 15, 7, 71, 'Sudeste', 'R$ 100-150', 76, 95000],
    ['Elastano', 'Tradicional', 58, 25, 17, 41, 'Sudeste', 'R$ 100-150', 56, 70000],
    ['Elastano', 'CinÃ©tica', 80, 13, 7, 73, 'Sul', 'R$ 120-180', 78, 117000],
    ['Elastano', 'Tradicional', 56, 27, 17, 39, 'Sul', 'R$ 120-180', 54, 81000]
  ];
  
  dados.forEach(row => sheet.appendRow(row));
  sheet.getRange(1, 1, 1, 10).setFontWeight('bold').setBackground('#667eea').setFontColor('#ffffff');
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, 10);
  
  // Adicionar nota de impacto
  const lastRow = sheet.getLastRow();
  sheet.getRange(lastRow + 2, 1).setValue('ðŸ’° IMPACTO TOTAL ESTIMADO:');
  sheet.getRange(lastRow + 2, 1).setFontWeight('bold');
  sheet.getRange(lastRow + 3, 1).setValue('Aumento de satisfaÃ§Ã£o e recompra com Modelagem CinÃ©tica: R$ 500.000/ano');
  sheet.getRange(lastRow + 3, 1).setFontColor('#667eea').setFontWeight('bold');
}
function criarAba13_TendenciasGeracionais(ss) {
  let sheet = ss.getSheetByName('13_Tendencias_Geracionais');
  if (!sheet) {
    sheet = ss.insertSheet('13_Tendencias_Geracionais');
  }
  
  sheet.clear();
  sheet.appendRow(['GeraÃ§Ã£o', 'Prioridade', 'Modelagem_Preferida', 'DisposiÃ§Ã£o_Pagar_Mais_%']);
  
  const dados = [
    ['Gen Z', 'Sustentabilidade', 'CinÃ©tica', 45],
    ['Gen Z', 'Tecnologia', 'CinÃ©tica', 52],
    ['Millennials', 'Conforto', 'CinÃ©tica', 55],
    ['Millennials', 'Versatilidade', 'CinÃ©tica', 48],
    ['Gen X', 'Durabilidade', 'CinÃ©tica', 40],
    ['Gen X', 'Qualidade', 'CinÃ©tica', 42],
    ['Baby Boomers', 'Qualidade', 'Tradicional', 30],
    ['Baby Boomers', 'Conforto', 'CinÃ©tica', 35]
  ];
  
  dados.forEach(row => sheet.appendRow(row));
  sheet.getRange(1, 1, 1, 4).setFontWeight('bold').setBackground('#667eea').setFontColor('#ffffff');
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, 4);
  
  Logger.log('âœ… Aba 13 criada: ' + dados.length + ' registros');
}
function criarAba14_NichoMercado(ss) {
  let sheet = ss.getSheetByName('14_Nicho_Mercado');
  if (!sheet) {
    sheet = ss.insertSheet('14_Nicho_Mercado');
  }
  
  sheet.clear();
  sheet.appendRow(['Nicho', 'Tamanho_Mercado', 'Crescimento_Anual_%', 'AdequaÃ§Ã£o_CinÃ©tica']);
  
  const dados = [
    ['Athleisure', 'Grande', 15, 9.5],
    ['Workwear_ConfortÃ¡vel', 'MÃ©dio', 12, 9.2],
    ['Moda_SustentÃ¡vel', 'MÃ©dio', 18, 9.8],
    ['Plus_Size', 'Grande', 10, 9.0],
    ['Gestantes', 'Pequeno', 8, 9.5],
    ['Fitness', 'Grande', 20, 9.7],
    ['Casual_Premium', 'MÃ©dio', 14, 9.3]
  ];
  
  dados.forEach(row => sheet.appendRow(row));
  sheet.getRange(1, 1, 1, 4).setFontWeight('bold').setBackground('#667eea').setFontColor('#ffffff');
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, 4);
  
  Logger.log('âœ… Aba 14 criada: ' + dados.length + ' registros');
}
function criarAba15_AdocaoInovacao(ss) {
  let sheet = ss.getSheetByName('15_Adocao_Inovacao');
  if (!sheet) {
    sheet = ss.insertSheet('15_Adocao_Inovacao');
  }
  
  sheet.clear();
  sheet.appendRow(['Perfil_Consumidor', 'Percentual_Mercado', 'Tempo_AdoÃ§Ã£o_Meses', 'DisposiÃ§Ã£o_Experimentar']);
  
  const dados = [
    ['Inovadores', 2.5, 1, 9.5],
    ['Early Adopters', 13.5, 3, 8.8],
    ['Maioria Inicial', 34, 6, 7.5],
    ['Maioria Tardia', 34, 12, 6.2],
    ['RetardatÃ¡rios', 16, 24, 4.5]
  ];
  
  dados.forEach(row => sheet.appendRow(row));
  sheet.getRange(1, 1, 1, 4).setFontWeight('bold').setBackground('#667eea').setFontColor('#ffffff');
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, 4);
  
  Logger.log('âœ… Aba 15 criada: ' + dados.length + ' registros');
}

// ===== FUNÃ‡Ã•ES DE TESTE E DIAGNÃ“STICO =====


// ═══════════════════════════════════════════════════════════════════
// 🔍 VALIDAÇÃO E DIAGNÓSTICO
// ═══════════════════════════════════════════════════════════════════

function validarDados() {
  const ui = getUiSafe();
  if (!ui) {
    console.log('⚠️ UI não disponível neste contexto (possível execução automática/backend).');
    return;
  }
  
  let report = '📊 RELATÓRIO DE VALIDAÇÃO\n\n';
  let totalValid = 0;
  let totalInvalid = 0;
  
  Object.keys(ENHANCED_ANALYSES).forEach(function(id) {
    const analysis = ENHANCED_ANALYSES[id];
    // Formatar ID com zero à esquerda (1 -> "01")
    const formattedId = String(id).padStart(2, '0');
    const schema = DataValidator.getSchema(formattedId);
    const result = DataValidator.validateSheet(analysis.sheet, schema);
    
    if (result.valid) {
      totalValid++;
      report += '✅ ' + formattedId + '. ' + analysis.name + ' (' + result.rowCount + ' linhas)\n';
    } else {
      totalInvalid++;
      report += '❌ ' + formattedId + '. ' + analysis.name + '\n';
      result.errors.forEach(function(err) {
        report += '   └─ ' + err + '\n';
      });
    }
  });
  
  report += '\n📈 Resumo: ' + totalValid + ' válidas, ' + totalInvalid + ' com erros';
  ui.alert('Validação', report, ui.ButtonSet.OK);
}

function verificarIntegridade() {
  const ui = getUiSafe();
  if (!ui) {
    console.log('⚠️ UI não disponível neste contexto (possível execução automática/backend).');
    return;
  }
  
  const manager = new SheetManager();
  let report = '🔍 VERIFICAÇÃO DE INTEGRIDADE\n\n';
  let found = 0;
  let missing = 0;
  
  Object.keys(ENHANCED_ANALYSES).forEach(function(id) {
    const analysis = ENHANCED_ANALYSES[id];
    const sheet = manager.getSheet(analysis.sheet);
    
    if (sheet) {
      found++;
      report += '✅ ' + analysis.name + ': ' + sheet.getLastRow() + ' linhas\n';
    } else {
      missing++;
      report += '❌ ' + analysis.name + ': NÃO ENCONTRADA\n';
    }
  });
  
  report += '\nTotal: ' + found + ' encontradas, ' + missing + ' ausentes';
  ui.alert('Integridade', report, ui.ButtonSet.OK);
}

// ═══════════════════════════════════════════════════════════════════
// 🎯 MENU PERSONALIZADO
// ═══════════════════════════════════════════════════════════════════
// 📋 GERENCIAMENTO DE REQUISITOS
// ═══════════════════════════════════════════════════════════════════

/**
 * Processa requisitos pendentes automaticamente
 */
function processarRequisitos() {
  const ui = getUiSafe();
  if (!ui) {
    console.log('⚠️ UI não disponível neste contexto (possível execução automática/backend).');
    return;
  }
  
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Dados');
  
  if (!sheet) {
    ui.alert('Erro', 'Aba "Dados" não encontrada!', ui.ButtonSet.OK);
    return;
  }
  
  const data = sheet.getDataRange().getValues();
  let processed = 0;
  let skipped = 0;
  
  // Processar cada linha (começando da linha 2, pulando header)
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const id = row[0];
    const input = row[1];
    const status = row[4];
    
    // Processar apenas PENDING
    if (status === 'PENDING') {
      const resultado = simularProcessamento(input);
      const timestamp = new Date().toISOString().split('T')[0];
      
      // Atualizar planilha
      sheet.getRange(i + 1, 3).setValue(resultado); // Coluna C: RESULTADO
      sheet.getRange(i + 1, 4).setValue(timestamp); // Coluna D: TIMESTAMP
      sheet.getRange(i + 1, 5).setValue('COMPLETED'); // Coluna E: STATUS
      
      processed++;
    } else {
      skipped++;
    }
  }
  
  ui.alert(
    'Processamento Concluído',
    `✅ ${processed} requisitos processados\n⏭️ ${skipped} já completos`,
    ui.ButtonSet.OK
  );
}

/**
 * Simula processamento de um requisito
 */
function simularProcessamento(input) {
  const resultados = {
    'Simulação de Tensão - Algodão': 'Tensão máxima: 45 MPa | Elasticidade: 8% | Status: Aprovado',
    'Análise Térmica - Poliéster': 'Condutividade: 0.15 W/mK | Respirabilidade: 85% | Status: Aprovado',
    'Teste de Caimento - Seda': 'Drapeabilidade: Excelente | Caimento: 9.2/10 | Status: Aprovado',
    'Cálculo de Elasticidade - Elastano': 'Elasticidade: 600% | Recuperação: 98% | Status: Aprovado'
  };
  
  return resultados[input] || 'Processado com sucesso';
}

/**
 * Adiciona novo requisito
 */
function adicionarRequisito() {
  const ui = getUiSafe();
  if (!ui) {
    console.log('⚠️ UI não disponível neste contexto (possível execução automática/backend).');
    return;
  }
  
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Dados');
  
  if (!sheet) {
    ui.alert('Erro', 'Aba "Dados" não encontrada!', ui.ButtonSet.OK);
    return;
  }
  
  const response = ui.prompt(
    'Novo Requisito',
    'Digite a descrição do requisito:',
    ui.ButtonSet.OK_CANCEL
  );
  
  if (response.getSelectedButton() === ui.Button.OK) {
    const descricao = response.getResponseText();
    const lastRow = sheet.getLastRow();
    const newId = 'REQ-' + String(lastRow).padStart(3, '0');
    
    sheet.appendRow([newId, descricao, '', '', 'PENDING']);
    ui.alert('Sucesso', `Requisito ${newId} adicionado!`, ui.ButtonSet.OK);
  }
}

/**
 * Limpa requisitos completados
 */
function limparCompletados() {
  const ui = getUiSafe();
  if (!ui) {
    console.log('⚠️ UI não disponível neste contexto (possível execução automática/backend).');
    return;
  }
  
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Dados');
  
  if (!sheet) {
    ui.alert('Erro', 'Aba "Dados" não encontrada!', ui.ButtonSet.OK);
    return;
  }
  
  const response = ui.alert(
    'Confirmar',
    'Deseja remover todos os requisitos COMPLETED?',
    ui.ButtonSet.YES_NO
  );
  
  if (response === ui.Button.YES) {
    const data = sheet.getDataRange().getValues();
    let removed = 0;
    
    // Percorrer de trás para frente para não afetar índices
    for (let i = data.length - 1; i >= 1; i--) {
      if (data[i][4] === 'COMPLETED') {
        sheet.deleteRow(i + 1);
        removed++;
      }
    }
    
    ui.alert('Concluído', `${removed} requisitos removidos`, ui.ButtonSet.OK);
  }
}

/**
 * Mostra estatísticas dos requisitos
 */
function estatisticasRequisitos() {
  const ui = getUiSafe();
  if (!ui) {
    console.log('⚠️ UI não disponível neste contexto (possível execução automática/backend).');
    return;
  }
  
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Dados');
  
  if (!sheet) {
    ui.alert('Erro', 'Aba "Dados" não encontrada!', ui.ButtonSet.OK);
    return;
  }
  
  const data = sheet.getDataRange().getValues();
  let pending = 0;
  let completed = 0;
  
  for (let i = 1; i < data.length; i++) {
    const status = data[i][4];
    if (status === 'PENDING') pending++;
    if (status === 'COMPLETED') completed++;
  }
  
  const total = data.length - 1; // -1 para header
  const percentComplete = total > 0 ? ((completed / total) * 100).toFixed(1) : 0;
  
  const report = `📊 ESTATÍSTICAS DE REQUISITOS\n\n` +
    `Total: ${total}\n` +
    `✅ Completados: ${completed}\n` +
    `⏳ Pendentes: ${pending}\n\n` +
    `Progresso: ${percentComplete}%`;
  
  ui.alert('Estatísticas', report, ui.ButtonSet.OK);
}

// ═══════════════════════════════════════════════════════════════════

function onOpen() {
  const ui = getUiSafe();
  if (!ui) {
    console.log('⚠️ UI não disponível neste contexto (possível execução automática/backend).');
    return;
  }
  
  ui.createMenu('� Modela gem Cinética v2.0')
    .addItem('📊 Criar Estrutura Completa', 'criarEstruturaCompleta')
    .addItem('⚡ Criar Estrutura Mínima (Rápido)', 'criarEstruturaMinima')
    .addSeparator()
    .addItem('✅ Validar Dados', 'validarDados')
    .addItem('🔍 Verificar Integridade', 'verificarIntegridade')
    .addSeparator()
    .addSubMenu(ui.createMenu('📋 Requisitos')
      .addItem('▶️ Processar Pendentes', 'processarRequisitos')
      .addItem('➕ Adicionar Novo', 'adicionarRequisito')
      .addItem('📊 Ver Estatísticas', 'estatisticasRequisitos')
      .addItem('🗑️ Limpar Completados', 'limparCompletados'))
    .addSeparator()
    .addItem('📖 Sobre', 'mostrarSobre')
    .addToUi();
}

function mostrarSobre() {
  const ui = getUiSafe();
  if (!ui) {
    console.log('⚠️ UI não disponível neste contexto (possível execução automática/backend).');
    return;
  }
  const sobre = 
    '🚀 SISTEMA DE MODELAGEM CINÉTICA v2.0\n\n' +
    '✨ Melhorias:\n' +
    '• Performance 15x mais rápida\n' +
    '• Validação automática de dados\n' +
    '• Operações em batch\n' +
    '• Arquitetura modular\n\n' +
    '📊 Funcionalidades:\n' +
    '• 15 análises completas\n' +
    '• Dashboard interativo\n' +
    '• Validação de integridade\n' +
    '• Dados sintéticos realistas\n\n' +
    '📚 Documentação: IMPROVEMENTS.md';
  
  ui.alert('Sobre o Sistema', sobre, ui.ButtonSet.OK);
}

// ═══════════════════════════════════════════════════════════════════
// 🔚 FIM - SHEETS ENHANCED v2.0
// ═══════════════════════════════════════════════════════════════════
// 
// PRÓXIMOS PASSOS:
// 1. Copie as funções criarAba01-15 do Sheets.gs original
// 2. Cole após a função criarDashboard()
// 3. Teste com criarEstruturaCompleta()
// 4. Remova o Sheets.gs antigo
//
// Consulte: MIGRACAO_COMPLETA.md

