/**
 * ═══════════════════════════════════════════════════════════════════
 * 🌐 WEB APP PRINCIPAL - UNIFICADO
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Sistema completo de Web App com roteamento e API
 * 
 * @version 2.0.0
 * @date 20/11/2024
 */

/**
 * Função principal do Web App
 * Serve WEBAPP_INTERFACE.html IMEDIATAMENTE
 */
function doGet(e) {
  try {
    Logger.log('🚀 doGet() chamado');
    
    // Servir versão COMPLETA com Chat IA e Relatórios
    const html = HtmlService.createHtmlOutputFromFile('WEBAPP_COMPLETO')
      .setTitle('Modelagem Cinética - Lab4XP')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
    
    Logger.log('✅ WEBAPP_COMPLETO.html servido com sucesso');
    return html;
    
  } catch (error) {
    Logger.log('❌ ERRO CRÍTICO no doGet: ' + error);
    Logger.log('Stack: ' + error.stack);
    
    return HtmlService.createHtmlOutput(
      '<!DOCTYPE html>' +
      '<html><head><meta charset="UTF-8"><title>Erro</title></head><body>' +
      '<h1 style="color: red;">❌ Erro ao carregar interface</h1>' +
      '<p><strong>Detalhes:</strong> ' + error.toString() + '</p>' +
      '<p><strong>Arquivo esperado:</strong> WEBAPP_COMPLETO.html</p>' +
      '<hr>' +
      '<p>Verifique se o arquivo existe no projeto do Apps Script.</p>' +
      '</body></html>'
    );
  }
}

/**
 * Serve a interface principal moderna (WEBAPP_INTERFACE.html)
 */
function serveWebAppInterface() {
  try {
    const html = HtmlService.createHtmlOutputFromFile('WEBAPP_INTERFACE')
      .setTitle('Modelagem Cinética - Lab4XP')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
      .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no')
      .addMetaTag('theme-color', '#667eea')
      .setFaviconUrl('https://www.gstatic.com/images/branding/product/1x/apps_script_48dp.png');
    
    Logger.log('✅ WEBAPP_INTERFACE.html servido com sucesso');
    return html;
      
  } catch (error) {
    Logger.log('❌ Erro ao servir WEBAPP_INTERFACE: ' + error);
    Logger.log('Stack: ' + error.stack);
    
    // Retornar erro detalhado
    return HtmlService.createHtmlOutput(
      '<h1>Erro ao carregar interface</h1>' +
      '<p>Detalhes: ' + error.toString() + '</p>' +
      '<p>Verifique se o arquivo WEBAPP_INTERFACE.html existe.</p>'
    );
  }
}

/**
 * Serve a interface principal moderna (UI_MAIN - fallback)
 */
function serveMainInterface() {
  try {
    const template = HtmlService.createTemplateFromFile('UI_MAIN');
    
    return template.evaluate()
      .setTitle('Sistema de Análise IA - Lab4XP')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setFaviconUrl('https://www.gstatic.com/images/branding/product/1x/apps_script_48dp.png');
      
  } catch (error) {
    Logger.log('Erro ao servir interface: ' + error);
    // Fallback para dashboard antigo
    return serveDashboard();
  }
}

/**
 * Serve o dashboard antigo (fallback)
 */
function serveDashboard() {
  try {
    return HtmlService.createHtmlOutputFromFile('dashboard')
      .setTitle('Dashboard - Lab4XP')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  } catch (error) {
    Logger.log('Erro ao servir dashboard: ' + error);
    return HtmlService.createHtmlOutput('<h1>Dashboard não disponível</h1>');
  }
}

/**
 * Serve uma página específica
 */
function servePage(pageName) {
  const pages = {
    'dashboard': serveDashboard,
    'interface': serveWebAppInterface,
    'webapp': serveWebAppInterface,
    'ui': serveMainInterface,
    'health': serveHealthCheck
  };
  
  const pageFunction = pages[pageName];
  if (pageFunction) {
    return pageFunction();
  }
  
  return HtmlService.createHtmlOutput('<h1>Página não encontrada</h1>');
}

/**
 * Serve página de health check
 */
function serveHealthCheck() {
  const status = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '2.0.0',
    services: {
      sheets: checkSheetsAccess(),
      gemini: checkGeminiAccess(),
      properties: checkPropertiesAccess()
    }
  };
  
  return ContentService
    .createTextOutput(JSON.stringify(status, null, 2))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Processa requisições de API
 */
function handleApiRequest(e) {
  const action = e.parameter.action;
  
  try {
    let result;
    
    switch(action) {
      case 'stats':
        result = getStats();
        break;
      
      case 'analyze':
        const text = e.parameter.text;
        const type = e.parameter.type || 'sentiment';
        result = analyzeText(text, type);
        break;
      
      case 'history':
        const limit = parseInt(e.parameter.limit) || 10;
        result = getHistory(limit);
        break;
      
      case 'health':
        result = getHealthStatus();
        break;
      
      default:
        result = { error: 'Ação não reconhecida: ' + action };
    }
    
    return ContentService
      .createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    Logger.log('Erro na API: ' + error);
    return ContentService
      .createTextOutput(JSON.stringify({ error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Função auxiliar para incluir arquivos
 */
function include(filename) {
  try {
    return HtmlService.createHtmlOutputFromFile(filename).getContent();
  } catch (error) {
    Logger.log('Erro ao incluir arquivo ' + filename + ': ' + error);
    return '<!-- Erro ao carregar ' + filename + ' -->';
  }
}

// ═══════════════════════════════════════════════════════════════════
// FUNÇÕES DE API
// ═══════════════════════════════════════════════════════════════════

/**
 * Obtém estatísticas do sistema
 */
function getStats() {
  try {
    if (typeof UIBackend !== 'undefined') {
      return UIBackend.obterEstatisticas();
    }
    
    return {
      total: 0,
      sucesso: 0,
      taxaSucesso: 0,
      duracaoMedia: 0
    };
  } catch (error) {
    Logger.log('Erro ao obter stats: ' + error);
    return { error: error.toString() };
  }
}

/**
 * Analisa texto
 */
function analyzeText(text, type) {
  try {
    if (typeof UIBackend !== 'undefined') {
      return UIBackend.analisarTexto(text, type);
    }
    
    // Fallback simples
    return {
      sucesso: true,
      resultado: 'Análise simulada: ' + text.substring(0, 100),
      tipo: type,
      duracao: 100
    };
  } catch (error) {
    Logger.log('Erro ao analisar: ' + error);
    return { sucesso: false, erro: error.toString() };
  }
}

/**
 * Obtém histórico
 */
function getHistory(limit) {
  try {
    if (typeof UIBackend !== 'undefined') {
      return UIBackend.obterHistorico(limit);
    }
    
    return [];
  } catch (error) {
    Logger.log('Erro ao obter histórico: ' + error);
    return { error: error.toString() };
  }
}

/**
 * Obtém status de saúde
 */
function getHealthStatus() {
  return {
    status: 'ok',
    timestamp: new Date().toISOString(),
    services: {
      sheets: checkSheetsAccess(),
      gemini: checkGeminiAccess(),
      properties: checkPropertiesAccess()
    }
  };
}

// ═══════════════════════════════════════════════════════════════════
// FUNÇÕES DE VERIFICAÇÃO
// ═══════════════════════════════════════════════════════════════════

function checkSheetsAccess() {
  try {
    SpreadsheetApp.getActiveSpreadsheet();
    return { status: 'ok', available: true };
  } catch (error) {
    return { status: 'error', available: false, error: error.toString() };
  }
}

function checkGeminiAccess() {
  try {
    const props = PropertiesService.getScriptProperties();
    const apiKey = props.getProperty('GEMINI_API_KEY');
    return { 
      status: apiKey ? 'ok' : 'warning', 
      available: !!apiKey,
      configured: !!apiKey
    };
  } catch (error) {
    return { status: 'error', available: false, error: error.toString() };
  }
}

function checkPropertiesAccess() {
  try {
    PropertiesService.getScriptProperties();
    return { status: 'ok', available: true };
  } catch (error) {
    return { status: 'error', available: false, error: error.toString() };
  }
}

// ═══════════════════════════════════════════════════════════════════
// FUNÇÕES LEGADAS (COMPATIBILIDADE)
// ═══════════════════════════════════════════════════════════════════

/**
 * Retorna lista de análises (compatibilidade)
 */
function getAnalysesList() {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Análise');
    if (!sheet) return [];
    
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return [];
    
    const numCols = Math.max(sheet.getLastColumn(), 3);
    const data = sheet.getRange(2, 1, lastRow - 1, numCols).getValues();
    
    return data.map(function(row) {
      return {
        id: row[0],
        descricao: row[1] || 'Sem descrição',
        status: row[2] || 'pending'
      };
    });
  } catch (error) {
    Logger.log('Erro ao obter lista de análises: ' + error);
    return [];
  }
}

/**
 * Obtém URL do arquivo de imagem (compatibilidade)
 */
function getImageUrl(analysisId) {
  try {
    const fileName = 'output_' + analysisId + '.png';
    const folderId = '1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx';
    const folder = DriveApp.getFolderById(folderId);
    const files = folder.getFilesByName(fileName);
    
    if (files.hasNext()) {
      const file = files.next();
      return 'https://drive.google.com/uc?export=view&id=' + file.getId();
    }
    
    return null;
  } catch (error) {
    Logger.log('Erro ao obter URL da imagem: ' + error);
    return null;
  }
}

// ═══════════════════════════════════════════════════════════════════
// FUNÇÕES PARA WEBAPP_INTERFACE.html
// ═══════════════════════════════════════════════════════════════════

/**
 * Obtém URL de gráfico para uma análise específica
 * @param {string} sheetName - Nome da aba da análise
 * @returns {string|null} URL do gráfico ou null
 */
function getGraphUrl(sheetName) {
  try {
    // Mapear nome da aba para ID
    const sheetToId = {
      '01_Conforto_Sensorial': 1,
      '02_Espessura_Clima': 2,
      '03_Fatores_Decisao': 3,
      '04_Preferencia_Corte': 4,
      '05_Distribuicao_Preco': 5,
      '06_Motivos_Devolucao': 6,
      '07_Perfil_Ergonomico_Blusa': 7,
      '08_Perfil_Ergonomico_Calca': 8,
      '09_Amplitude_Movimento': 9,
      '10_Conforto_Movimento': 10,
      '11_Eficiencia_Industrial': 11,
      '12_NPS_Material': 12,
      '13_Tendencias_Geracionais': 13,
      '14_Nicho_Mercado': 14,
      '15_Adocao_Inovacao': 15
    };
    
    const id = sheetToId[sheetName];
    if (!id) {
      Logger.log('Nome de aba não reconhecido: ' + sheetName);
      return null;
    }
    
    // Usar função de cache se disponível
    if (typeof obterURLGraficoComCache !== 'undefined') {
      return obterURLGraficoComCache(id);
    }
    
    // Fallback: buscar diretamente
    return getImageUrl(id);
    
  } catch (error) {
    Logger.log('Erro ao obter URL do gráfico: ' + error);
    return null;
  }
}

/**
 * Analisa dados com Gemini AI
 * @param {string} spreadsheetId - ID da planilha
 * @param {string} sheetName - Nome da aba
 * @param {string} analysisType - Tipo de análise ('quick', 'complete', 'insights')
 * @returns {Object} Resultado da análise
 */
function analyzeWithGemini(spreadsheetId, sheetName, analysisType) {
  try {
    Logger.log(`Analisando ${sheetName} com Gemini (tipo: ${analysisType})`);
    
    // Obter dados da planilha
    const ss = SpreadsheetApp.openById(spreadsheetId);
    const sheet = ss.getSheetByName(sheetName);
    
    if (!sheet) {
      return {
        sucesso: false,
        erro: 'Aba não encontrada: ' + sheetName
      };
    }
    
    // Verificar se há dados
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) {
      return {
        sucesso: false,
        erro: 'Sem dados para analisar'
      };
    }
    
    // Obter dados (limitar a 100 linhas para não exceder limites)
    const maxRows = Math.min(lastRow, 100);
    const data = sheet.getRange(1, 1, maxRows, sheet.getLastColumn()).getValues();
    
    // Preparar dados para análise
    const headers = data[0];
    const rows = data.slice(1);
    
    // Criar resumo dos dados
    const summary = {
      aba: sheetName,
      totalLinhas: lastRow - 1,
      colunas: headers,
      amostra: rows.slice(0, 5) // Primeiras 5 linhas
    };
    
    // Montar prompt baseado no tipo de análise
    let prompt = '';
    
    if (analysisType === 'quick') {
      prompt = `Analise rapidamente estes dados da análise "${sheetName}":\n\n` +
               `Colunas: ${headers.join(', ')}\n` +
               `Total de registros: ${summary.totalLinhas}\n\n` +
               `Forneça 3 insights principais em formato de lista.`;
    } else if (analysisType === 'complete') {
      prompt = `Análise completa dos dados de "${sheetName}":\n\n` +
               `Colunas: ${headers.join(', ')}\n` +
               `Total de registros: ${summary.totalLinhas}\n` +
               `Amostra dos dados:\n${JSON.stringify(summary.amostra, null, 2)}\n\n` +
               `Forneça:\n` +
               `1. Principais descobertas\n` +
               `2. Padrões identificados\n` +
               `3. Recomendações práticas\n` +
               `4. Impacto no negócio`;
    } else { // insights
      prompt = `Gere insights estratégicos sobre "${sheetName}":\n\n` +
               `Dados: ${summary.totalLinhas} registros\n` +
               `Dimensões: ${headers.join(', ')}\n\n` +
               `Foque em:\n` +
               `- Oportunidades de mercado\n` +
               `- Riscos e desafios\n` +
               `- Ações recomendadas`;
    }
    
    // Chamar Gemini com system prompt e validação
    let analise;
    if (typeof GeminiAPIClient !== 'undefined') {
      analise = GeminiAPIClient.call(prompt, {
        temperature: 0.3,
        maxOutputTokens: 2048,
        useSystemPrompt: true,
        promptType: 'analise'
      });
    } else {
      // Fallback se GeminiAPIClient não estiver disponível
      analise = 'Análise simulada: Dados processados com sucesso. ' +
                `Total de ${summary.totalLinhas} registros analisados.`;
    }
    
    return {
      sucesso: true,
      analise: analise,
      tipo: analysisType,
      aba: sheetName,
      totalLinhas: summary.totalLinhas,
      timestamp: new Date().toISOString()
    };
    
  } catch (error) {
    Logger.log('Erro na análise com Gemini: ' + error);
    return {
      sucesso: false,
      erro: error.toString()
    };
  }
}

/**
 * Executa análise individual e retorna feedback
 * @param {number} id - ID da análise (1-15)
 * @returns {Object} Resultado da execução
 */
function executarAnaliseComFeedback(id) {
  try {
    Logger.log(`Executando análise ${id}`);
    
    // Validar ID
    if (!id || id < 1 || id > 15) {
      return {
        sucesso: false,
        erro: 'ID inválido. Deve ser entre 1 e 15.'
      };
    }
    
    // Mapear ID para nome da aba
    const nomes = {
      1: '01_Conforto_Sensorial',
      2: '02_Espessura_Clima',
      3: '03_Fatores_Decisao',
      4: '04_Preferencia_Corte',
      5: '05_Distribuicao_Preco',
      6: '06_Motivos_Devolucao',
      7: '07_Perfil_Ergonomico_Blusa',
      8: '08_Perfil_Ergonomico_Calca',
      9: '09_Amplitude_Movimento',
      10: '10_Conforto_Movimento',
      11: '11_Eficiencia_Industrial',
      12: '12_NPS_Material',
      13: '13_Tendencias_Geracionais',
      14: '14_Nicho_Mercado',
      15: '15_Adocao_Inovacao'
    };
    
    const nomeAba = nomes[id];
    
    // Verificar se a aba existe e tem dados
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(nomeAba);
    
    if (!sheet) {
      return {
        sucesso: false,
        erro: `Aba ${nomeAba} não encontrada. Execute a análise no Colab primeiro.`
      };
    }
    
    const lastRow = sheet.getLastRow();
    const temDados = lastRow > 1;
    
    if (!temDados) {
      return {
        sucesso: false,
        erro: `Aba ${nomeAba} não tem dados. Execute a análise no Colab primeiro.`
      };
    }
    
    // Obter URL do gráfico
    const graphUrl = getGraphUrl(nomeAba);
    
    return {
      sucesso: true,
      id: id,
      nome: nomeAba,
      temDados: true,
      linhas: lastRow - 1,
      graphUrl: graphUrl,
      timestamp: new Date().toISOString()
    };
    
  } catch (error) {
    Logger.log('Erro ao executar análise: ' + error);
    return {
      sucesso: false,
      erro: error.toString()
    };
  }
}

/**
 * Obtém todas as URLs de gráficos disponíveis
 * @returns {Object} Objeto com IDs e URLs
 */
function getAllGraphUrls() {
  try {
    if (typeof obterTodosGraficosOtimizado !== 'undefined') {
      return obterTodosGraficosOtimizado();
    }
    
    // Fallback: buscar um por um
    const urls = {};
    for (let id = 1; id <= 15; id++) {
      const url = getImageUrl(id);
      if (url) {
        urls[id] = url;
      }
    }
    return urls;
    
  } catch (error) {
    Logger.log('Erro ao obter URLs de gráficos: ' + error);
    return {};
  }
}


/**
 * Chama Gemini Flash Thinking (Deep Research) diretamente
 * @param {string} prompt - Prompt para análise
 * @returns {string} Resposta do Gemini
 */
function callGeminiDeepResearch(prompt) {
  try {
    const props = PropertiesService.getScriptProperties();
    const apiKey = props.getProperty('GEMINI_API_KEY');
    
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY não configurada');
    }
    
    // Usar modelo gemini-2.0-flash-thinking-exp para pesquisa profunda
    const model = 'gemini-2.0-flash-thinking-exp-01-21';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    
    const payload = {
      contents: [{
        parts: [{
          text: prompt
        }]
      }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 8192,
        topK: 40,
        topP: 0.95
      }
    };
    
    const options = {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    };
    
    Logger.log(`🔍 Chamando Gemini Deep Research...`);
    
    const response = UrlFetchApp.fetch(url, options);
    const responseCode = response.getResponseCode();
    
    if (responseCode !== 200) {
      const errorText = response.getContentText();
      Logger.log(`❌ Erro HTTP ${responseCode}: ${errorText}`);
      throw new Error(`Erro na API: ${responseCode}`);
    }
    
    const result = JSON.parse(response.getContentText());
    
    if (!result.candidates || result.candidates.length === 0) {
      throw new Error('Nenhuma resposta gerada');
    }
    
    const text = result.candidates[0].content.parts[0].text;
    
    if (!text) {
      throw new Error('Resposta vazia');
    }
    
    // Aplicar sanitização
    if (typeof GeminiSystemPrompt !== 'undefined') {
      const processed = GeminiSystemPrompt.process(text);
      return processed.text;
    }
    
    return text;
    
  } catch (error) {
    Logger.log(`❌ Erro no Deep Research: ${error.message}`);
    throw error;
  }
}

/**
 * Salva relatório como TXT na pasta do projeto
 * @param {Object} relatorio - Objeto com dados do relatório
 * @returns {Object} Resultado da operação
 */
function salvarRelatorioNoDrive(relatorio) {
  try {
    Logger.log('💾 Salvando relatório no Google Drive...');
    
    const DRIVE_FOLDER_ID = '1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx';
    const folder = DriveApp.getFolderById(DRIVE_FOLDER_ID);
    
    // Criar nome do arquivo com timestamp
    const timestamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd_HHmm');
    const nomeArquivo = `Relatorio_Modelagem_Cinetica_${timestamp}`;
    
    // Montar conteúdo TXT
    let conteudoTXT = '';
    conteudoTXT += '═══════════════════════════════════════════════════════════════════\n';
    conteudoTXT += relatorio.titulo.toUpperCase() + '\n';
    conteudoTXT += '═══════════════════════════════════════════════════════════════════\n\n';
    
    conteudoTXT += `Data: ${relatorio.data}\n`;
    conteudoTXT += `Autor: ${relatorio.autor}\n`;
    conteudoTXT += `Instituição: ${relatorio.instituicao}\n`;
    
    if (relatorio.focoPersonalizado) {
      conteudoTXT += `Foco Personalizado: ${relatorio.focoPersonalizado}\n`;
    }
    
    conteudoTXT += '\n' + '─'.repeat(70) + '\n\n';
    
    // Adicionar seções
    relatorio.secoes.forEach((secao, index) => {
      conteudoTXT += `${secao.titulo}\n`;
      conteudoTXT += '─'.repeat(70) + '\n\n';
      
      if (secao.descricao) {
        conteudoTXT += `${secao.descricao}\n\n`;
      }
      
      conteudoTXT += `${secao.analise}\n\n`;
      
      if (index < relatorio.secoes.length - 1) {
        conteudoTXT += '\n';
      }
    });
    
    // Adicionar estatísticas no final
    if (relatorio.estatisticas) {
      conteudoTXT += '\n' + '═'.repeat(70) + '\n';
      conteudoTXT += 'ESTATÍSTICAS DO ESTUDO\n';
      conteudoTXT += '═'.repeat(70) + '\n\n';
      
      if (relatorio.estatisticas.analises) {
        conteudoTXT += `Total de análises: ${relatorio.estatisticas.total}\n`;
        conteudoTXT += `Total de registros: ${relatorio.estatisticas.totalRegistros}\n\n`;
        
        conteudoTXT += 'Detalhamento por análise:\n';
        relatorio.estatisticas.analises.forEach(a => {
          conteudoTXT += `  ${a.numero}. ${a.nome}: ${a.registros} registros\n`;
        });
      }
    }
    
    conteudoTXT += '\n' + '═'.repeat(70) + '\n';
    conteudoTXT += 'Relatório gerado automaticamente pelo Sistema de Análise Lab4XP\n';
    conteudoTXT += '═'.repeat(70) + '\n';
    
    // Criar arquivo TXT no Drive
    const file = folder.createFile(nomeArquivo + '.txt', conteudoTXT, MimeType.PLAIN_TEXT);
    
    const url = file.getUrl();
    const downloadUrl = `https://drive.google.com/uc?export=download&id=${file.getId()}`;
    
    Logger.log(`✅ Relatório TXT salvo: ${nomeArquivo}.txt`);
    Logger.log(`📄 URL: ${url}`);
    Logger.log(`📥 Download: ${downloadUrl}`);
    
    // Salvar no histórico
    salvarNoHistorico({
      tipo: relatorio.titulo.includes('Rápido') ? 'rapido' : 'completo',
      timestamp: timestamp,
      nomeArquivo: nomeArquivo + '.txt',
      fileId: file.getId(),
      url: url,
      downloadUrl: downloadUrl,
      focoPersonalizado: relatorio.focoPersonalizado || null,
      conteudo: conteudoTXT
    });
    
    return {
      sucesso: true,
      nomeArquivo: nomeArquivo + '.txt',
      url: url,
      fileId: file.getId(),
      downloadUrl: downloadUrl,
      file: file,
      conteudoTXT: conteudoTXT
    };
    
  } catch (error) {
    Logger.log(`❌ Erro ao salvar relatório: ${error.message}`);
    return {
      sucesso: false,
      erro: error.message
    };
  }
}

/**
 * Envia relatório por email com TXT anexado
 * @param {Object} dadosRelatorio - Dados do relatório salvo
 * @param {string} emailDestino - Email do destinatário (opcional, usa email do usuário se não fornecido)
 * @param {Object} opcoes - Opções adicionais (cc, bcc, mensagemPersonalizada)
 * @returns {Object} Resultado do envio
 */
function enviarRelatorioPorEmail(dadosRelatorio, emailDestino, opcoes) {
  try {
    Logger.log('📧 Enviando relatório por email...');
    
    opcoes = opcoes || {};
    
    // Se não forneceu email, usa o email do usuário atual
    if (!emailDestino) {
      emailDestino = Session.getActiveUser().getEmail();
    }
    
    if (!emailDestino) {
      throw new Error('Email do destinatário não fornecido e não foi possível obter email do usuário');
    }
    
    // Obter o arquivo TXT do Drive
    const file = DriveApp.getFileById(dadosRelatorio.fileId);
    const txtBlob = file.getBlob();
    
    // Montar assunto
    const assunto = opcoes.assunto || `📊 ${dadosRelatorio.nomeArquivo}`;
    
    // Montar corpo do email
    let corpo = '';
    
    if (opcoes.mensagemPersonalizada) {
      corpo += opcoes.mensagemPersonalizada + '\n\n';
      corpo += '─'.repeat(60) + '\n\n';
    }
    
    corpo += '📊 RELATÓRIO DE MODELAGEM CINÉTICA DO VESTUÁRIO\n\n';
    corpo += `📅 Data: ${new Date().toLocaleDateString('pt-BR')}\n`;
    corpo += `📄 Arquivo: ${dadosRelatorio.nomeArquivo}\n\n`;
    corpo += '─'.repeat(60) + '\n\n';
    corpo += '� O Lrelatório completo está anexado em formato TXT.\n\n';
    corpo += '� Votcê também pode acessar o documento online:\n';
    corpo += dadosRelatorio.url + '\n\n';
    corpo += '📥 Download direto:\n';
    corpo += dadosRelatorio.downloadUrl + '\n\n';
    corpo += '─'.repeat(60) + '\n\n';
    corpo += '💡 Este relatório foi gerado automaticamente pelo sistema de análise com Gemini AI.\n\n';
    corpo += '🔬 Dra. Samira Moraes Troncoso Kroeff\n';
    corpo += '🏛️ UFRGS, 2023\n';
    
    // Opções do email
    const emailOptions = {
      name: 'Sistema de Análise - Lab4XP',
      attachments: [txtBlob],
      htmlBody: corpo.replace(/\n/g, '<br>')
    };
    
    // Adicionar CC e BCC se fornecidos
    if (opcoes.cc) {
      emailOptions.cc = opcoes.cc;
    }
    if (opcoes.bcc) {
      emailOptions.bcc = opcoes.bcc;
    }
    
    // Enviar email
    MailApp.sendEmail(emailDestino, assunto, corpo, emailOptions);
    
    Logger.log(`✅ Email enviado para: ${emailDestino}`);
    
    return {
      sucesso: true,
      destinatario: emailDestino,
      assunto: assunto,
      mensagem: 'Email enviado com sucesso!'
    };
    
  } catch (error) {
    Logger.log(`❌ Erro ao enviar email: ${error.message}`);
    return {
      sucesso: false,
      erro: error.message
    };
  }
}

/**
 * Gera relatório completo e envia por email automaticamente
 * @param {string} customFocus - Foco personalizado (opcional)
 * @param {string} emailDestino - Email do destinatário (opcional)
 * @param {Object} opcoesEmail - Opções do email (opcional)
 * @returns {Object} Resultado completo
 */
function gerarEEnviarRelatorio(customFocus, emailDestino, opcoesEmail) {
  try {
    Logger.log('🚀 Gerando e enviando relatório...');
    
    // Gerar relatório
    const resultado = generateFullReportWithGemini(customFocus);
    
    if (!resultado.sucesso) {
      return resultado;
    }
    
    // Enviar por email
    const resultadoEmail = enviarRelatorioPorEmail(
      resultado.arquivo,
      emailDestino,
      opcoesEmail
    );
    
    return {
      sucesso: true,
      relatorio: resultado,
      email: resultadoEmail,
      mensagem: 'Relatório gerado e enviado com sucesso!'
    };
    
  } catch (error) {
    Logger.log(`❌ Erro: ${error.message}`);
    return {
      sucesso: false,
      erro: error.message
    };
  }
}

/**
 * Gera relatório rápido e envia por email automaticamente
 * @param {string} customFocus - Foco personalizado (opcional)
 * @param {string} emailDestino - Email do destinatário (opcional)
 * @param {Object} opcoesEmail - Opções do email (opcional)
 * @returns {Object} Resultado completo
 */
function gerarEEnviarRelatorioRapido(customFocus, emailDestino, opcoesEmail) {
  try {
    Logger.log('⚡ Gerando e enviando relatório rápido...');
    
    // Gerar relatório rápido
    const resultado = generateQuickReport(customFocus);
    
    if (!resultado.sucesso) {
      return resultado;
    }
    
    // Enviar por email
    const resultadoEmail = enviarRelatorioPorEmail(
      resultado.arquivo,
      emailDestino,
      opcoesEmail
    );
    
    return {
      sucesso: true,
      relatorio: resultado,
      email: resultadoEmail,
      mensagem: 'Relatório rápido gerado e enviado com sucesso!'
    };
    
  } catch (error) {
    Logger.log(`❌ Erro: ${error.message}`);
    return {
      sucesso: false,
      erro: error.message
    };
  }
}

/**
 * Gera relatório SIMPLIFICADO com resumo executivo das 15 análises
 * VERSÃO RÁPIDA - Agrupa análises para reduzir chamadas ao Gemini
 * @param {string} customFocus - Foco personalizado para o relatório (opcional)
 * @returns {Object} Relatório simplificado
 */
function generateFullReportWithGemini(customFocus) {
  try {
    customFocus = customFocus || '';
    
    Logger.log('📄 Gerando RELATÓRIO SIMPLIFICADO (versão rápida)...');
    if (customFocus) {
      Logger.log(`🎯 Foco: ${customFocus}`);
    }
    
    // Verificar API Key
    const props = PropertiesService.getScriptProperties();
    const apiKey = props.getProperty('GEMINI_API_KEY');
    
    if (!apiKey) {
      Logger.log('❌ GEMINI_API_KEY não configurada');
      return {
        sucesso: false,
        erro: 'GEMINI_API_KEY não configurada. Configure em: Menu → Gemini AI → Configurar API Key'
      };
    }
    
    const spreadsheetId = '1DomMU7g6etRO9G2CbCHgIxCvaUW-QxbQYyIstWkDKVY';
    const ss = SpreadsheetApp.openById(spreadsheetId);
    
    const sheets = [
      '01_Conforto_Sensorial',
      '02_Espessura_Clima',
      '03_Fatores_Decisao',
      '04_Preferencia_Corte',
      '05_Distribuicao_Preco',
      '06_Motivos_Devolucao',
      '07_Perfil_Ergonomico_Blusa',
      '08_Perfil_Ergonomico_Calca',
      '09_Amplitude_Movimento',
      '10_Conforto_Movimento',
      '11_Eficiencia_Industrial',
      '12_NPS_Material',
      '13_Tendencias_Geracionais',
      '14_Nicho_Mercado',
      '15_Adocao_Inovacao'
    ];
    
    Logger.log(`📊 Coletando dados de ${sheets.length} abas...`);
    
    // ETAPA 1: Coletar resumo de todas as abas (SEM chamar Gemini ainda)
    const dadosAbas = [];
    let totalRegistros = 0;
    
    sheets.forEach((sheetName, index) => {
      try {
        const sheet = ss.getSheetByName(sheetName);
        if (!sheet) {
          Logger.log(`⚠️ Aba ${sheetName} não encontrada`);
          return;
        }
        
        const lastRow = sheet.getLastRow();
        if (lastRow < 2) {
          Logger.log(`⚠️ Aba ${sheetName} sem dados`);
          return;
        }
        
        const headers = sheet.getRange(1, 1, 1, Math.min(sheet.getLastColumn(), 10)).getValues()[0];
        const numRegistros = lastRow - 1;
        totalRegistros += numRegistros;
        
        dadosAbas.push({
          numero: index + 1,
          nome: sheetName,
          nomeFormatado: sheetName.replace(/_/g, ' '),
          registros: numRegistros,
          colunas: headers.slice(0, 5).join(', ')
        });
        
        Logger.log(`✅ ${index + 1}/15 - ${sheetName}: ${numRegistros} registros`);
        
      } catch (error) {
        Logger.log(`❌ Erro em ${sheetName}: ${error.message}`);
      }
    });
    
    if (dadosAbas.length === 0) {
      return {
        sucesso: false,
        erro: 'Nenhuma aba com dados foi encontrada.'
      };
    }
    
    Logger.log(`\n📊 Total coletado: ${dadosAbas.length} abas, ${totalRegistros} registros`);
    
    // ETAPA 2: Gerar análise AGRUPADA (apenas 3 chamadas ao Gemini)
    Logger.log('\n🤖 Gerando análises com Gemini (3 grupos)...');
    
    const secoes = [];
    let sucessos = 0;
    let falhas = 0;
    
    // Dividir em 3 grupos de 5 análises cada
    const grupos = [
      { nome: 'Conforto e Preferências', abas: dadosAbas.slice(0, 5) },
      { nome: 'Ergonomia e Movimento', abas: dadosAbas.slice(5, 10) },
      { nome: 'Mercado e Inovação', abas: dadosAbas.slice(10, 15) }
    ];
    
    grupos.forEach((grupo, grupoIndex) => {
      Logger.log(`\n📋 Grupo ${grupoIndex + 1}/3: ${grupo.nome}`);
      
      try {
        // Usar prompt otimizado do RelatorioService
        const prompt = gerarPromptRelatorioCompleto(grupo, customFocus);
        
        // Chamar Gemini
        const analise = callGeminiDeepResearch(prompt);
        Logger.log(`✅ Análise do grupo gerada: ${analise.length} caracteres`);
        
        // Adicionar seção
        secoes.push({
          titulo: `${grupoIndex + 1}. ${grupo.nome}`,
          descricao: `Análise consolidada de ${grupo.abas.length} dimensões`,
          insight: `Total de ${grupo.abas.reduce((sum, aba) => sum + aba.registros, 0)} registros analisados`,
          analise: analise,
          abasIncluidas: grupo.abas.map(a => a.nomeFormatado)
        });
        
        sucessos++;
        
        // Aguardar para evitar rate limit
        if (grupoIndex < grupos.length - 1) {
          Logger.log('⏳ Aguardando 5 segundos...');
          Utilities.sleep(5000);
        }
        
      } catch (error) {
        Logger.log(`❌ Erro no grupo ${grupo.nome}: ${error.message}`);
        falhas++;
        
        // Fallback: análise básica
        secoes.push({
          titulo: `${grupoIndex + 1}. ${grupo.nome}`,
          descricao: `Análise consolidada de ${grupo.abas.length} dimensões`,
          insight: `Erro ao gerar análise`,
          analise: `Este grupo inclui as análises: ${grupo.abas.map(a => a.nomeFormatado).join(', ')}. Não foi possível gerar análise detalhada devido a um erro técnico.`,
          abasIncluidas: grupo.abas.map(a => a.nomeFormatado)
        });
      }
    });
    
    Logger.log(`\n✅ ${secoes.length} seções geradas (${sucessos} sucessos, ${falhas} falhas)`);
    
    // Criar título do relatório
    let tituloRelatorio = 'Relatório Executivo - Modelagem Cinética do Vestuário';
    if (customFocus) {
      tituloRelatorio += ' (Personalizado)';
    }
    
    const relatorio = {
      titulo: tituloRelatorio,
      data: new Date().toLocaleDateString('pt-BR'),
      autor: 'Dra. Samira Moraes Troncoso Kroeff',
      instituicao: 'UFRGS, 2023',
      focoPersonalizado: customFocus || null,
      secoes: secoes,
      estatisticas: {
        total: sheets.length,
        totalRegistros: totalRegistros,
        analises: dadosAbas,
        sucessos: sucessos,
        falhas: falhas
      }
    };
    
    Logger.log(`✅ Relatório completo gerado com ${secoes.length} seções`);
    
    // Salvar no Google Drive
    const resultadoSalvar = salvarRelatorioNoDrive(relatorio);
    
    if (resultadoSalvar.sucesso) {
      return {
        sucesso: true,
        relatorio: relatorio,
        arquivo: {
          nome: resultadoSalvar.nomeArquivo,
          url: resultadoSalvar.url,
          fileId: resultadoSalvar.fileId,
          downloadUrl: resultadoSalvar.downloadUrl
        },
        mensagem: `Relatório salvo com sucesso! Acesse em: ${resultadoSalvar.url}`
      };
    } else {
      return {
        sucesso: true,
        relatorio: relatorio,
        aviso: 'Relatório gerado mas não foi possível salvar no Drive',
        erro: resultadoSalvar.erro
      };
    }
    
  } catch (error) {
    Logger.log(`❌ Erro ao gerar relatório: ${error.message}`);
    return {
      sucesso: false,
      erro: error.message
    };
  }
}

/**
 * Função auxiliar para testar geração e salvamento de relatório
 */
function testarGeracaoRelatorio() {
  Logger.log('🧪 Testando geração de relatório...');
  Logger.log('⏱️ Tempo estimado: 2-3 minutos');
  
  const inicio = new Date();
  
  try {
    const resultado = generateFullReportWithGemini();
    
    const duracao = Math.round((new Date() - inicio) / 1000);
    Logger.log(`⏱️ Tempo total: ${duracao} segundos`);
    
    if (resultado.sucesso) {
      Logger.log('✅ Relatório gerado com sucesso!');
      
      if (resultado.arquivo) {
        Logger.log(`📄 Arquivo: ${resultado.arquivo.nome}`);
        Logger.log(`🔗 URL: ${resultado.arquivo.url}`);
        Logger.log(`📁 Pasta: https://drive.google.com/drive/folders/1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx`);
      }
      
      if (resultado.relatorio && resultado.relatorio.secoes) {
        Logger.log(`📊 Seções geradas: ${resultado.relatorio.secoes.length}`);
        
        if (resultado.relatorio.estatisticas) {
          Logger.log(`✅ Sucessos: ${resultado.relatorio.estatisticas.sucessos}`);
          Logger.log(`❌ Falhas: ${resultado.relatorio.estatisticas.falhas}`);
        }
      }
    } else {
      Logger.log(`❌ Erro: ${resultado.erro}`);
    }
    
    return resultado;
    
  } catch (error) {
    Logger.log(`❌ Erro inesperado: ${error.message}`);
    Logger.log(`Stack: ${error.stack}`);
    return {
      sucesso: false,
      erro: error.message
    };
  }
}

/**
 * Teste rápido do Deep Research (apenas 1 análise)
 */
function testarDeepResearch() {
  Logger.log('🧪 Testando Gemini Deep Research...');
  
  try {
    const prompt = `Analise brevemente a importância da modelagem cinética no vestuário. 
    
Forneça uma análise em 2-3 parágrafos sobre:
1. O que é modelagem cinética
2. Principais benefícios
3. Impacto no mercado

Use apenas texto corrido, sem listas ou formatação.`;
    
    const resposta = callGeminiDeepResearch(prompt);
    
    Logger.log('✅ Deep Research funcionando!');
    Logger.log(`📝 Resposta (${resposta.length} caracteres):`);
    Logger.log(resposta);
    
    return {
      sucesso: true,
      resposta: resposta
    };
    
  } catch (error) {
    Logger.log(`❌ Erro: ${error.message}`);
    return {
      sucesso: false,
      erro: error.message
    };
  }
}

/**
 * Testa envio de email com relatório
 * ATENÇÃO: Vai enviar email de verdade!
 */
function testarEnvioEmail() {
  Logger.log('🧪 Testando envio de email...');
  
  try {
    // Gerar relatório rápido e enviar
    const resultado = gerarEEnviarRelatorioRapido('', '', {
      assunto: '🧪 TESTE - Relatório de Modelagem Cinética',
      mensagemPersonalizada: 'Este é um email de TESTE do sistema automatizado de relatórios.'
    });
    
    if (resultado.sucesso) {
      Logger.log('✅ Email enviado com sucesso!');
      Logger.log(`📧 Destinatário: ${resultado.email.destinatario}`);
      Logger.log(`📄 Arquivo: ${resultado.relatorio.arquivo.nome}`);
      Logger.log(`🔗 URL: ${resultado.relatorio.arquivo.url}`);
    } else {
      Logger.log(`❌ Erro: ${resultado.erro}`);
    }
    
    return resultado;
    
  } catch (error) {
    Logger.log(`❌ Erro inesperado: ${error.message}`);
    return {
      sucesso: false,
      erro: error.message
    };
  }
}

/**
 * Gera relatório SUPER SIMPLIFICADO - apenas estatísticas + 1 análise geral
 * VERSÃO ULTRA RÁPIDA - Apenas 1 chamada ao Gemini
 * @param {string} customFocus - Foco personalizado (opcional)
 * @returns {Object} Relatório básico
 */
function generateQuickReport(customFocus) {
  try {
    Logger.log('⚡ Gerando RELATÓRIO RÁPIDO (1 chamada ao Gemini)...');
    
    const props = PropertiesService.getScriptProperties();
    const apiKey = props.getProperty('GEMINI_API_KEY');
    
    if (!apiKey) {
      return {
        sucesso: false,
        erro: 'GEMINI_API_KEY não configurada'
      };
    }
    
    const spreadsheetId = '1DomMU7g6etRO9G2CbCHgIxCvaUW-QxbQYyIstWkDKVY';
    const ss = SpreadsheetApp.openById(spreadsheetId);
    
    const sheets = [
      '01_Conforto_Sensorial', '02_Espessura_Clima', '03_Fatores_Decisao',
      '04_Preferencia_Corte', '05_Distribuicao_Preco', '06_Motivos_Devolucao',
      '07_Perfil_Ergonomico_Blusa', '08_Perfil_Ergonomico_Calca', '09_Amplitude_Movimento',
      '10_Conforto_Movimento', '11_Eficiencia_Industrial', '12_NPS_Material',
      '13_Tendencias_Geracionais', '14_Nicho_Mercado', '15_Adocao_Inovacao'
    ];
    
    // Coletar estatísticas
    Logger.log('📊 Coletando estatísticas...');
    const estatisticas = [];
    let totalRegistros = 0;
    
    sheets.forEach((sheetName, index) => {
      try {
        const sheet = ss.getSheetByName(sheetName);
        if (sheet && sheet.getLastRow() > 1) {
          const numRegistros = sheet.getLastRow() - 1;
          totalRegistros += numRegistros;
          estatisticas.push({
            numero: index + 1,
            nome: sheetName.replace(/_/g, ' '),
            registros: numRegistros
          });
        }
      } catch (e) {
        Logger.log(`⚠️ Erro em ${sheetName}: ${e.message}`);
      }
    });
    
    Logger.log(`✅ ${estatisticas.length} abas coletadas, ${totalRegistros} registros totais`);
    
    // Gerar análise geral com Gemini (apenas 1 chamada)
    Logger.log('🤖 Gerando análise geral...');
    
    // Usar prompt otimizado do RelatorioService
    const prompt = gerarPromptRelatorioRapido(estatisticas, totalRegistros, customFocus);
    
    const analiseGeral = callGeminiDeepResearch(prompt);
    Logger.log(`✅ Análise gerada: ${analiseGeral.length} caracteres`);
    
    // Montar relatório
    const relatorio = {
      titulo: 'Relatório Rápido - Modelagem Cinética do Vestuário',
      data: new Date().toLocaleDateString('pt-BR'),
      autor: 'Dra. Samira Moraes Troncoso Kroeff',
      instituicao: 'UFRGS, 2023',
      focoPersonalizado: customFocus || null,
      secoes: [
        {
          titulo: '1. Visão Geral do Estudo',
          descricao: `Análise de ${estatisticas.length} dimensões`,
          insight: `Total de ${totalRegistros} registros`,
          analise: analiseGeral,
          estatisticas: estatisticas
        }
      ],
      estatisticas: {
        total: estatisticas.length,
        totalRegistros: totalRegistros,
        analises: estatisticas
      }
    };
    
    // Salvar no Drive
    Logger.log('💾 Salvando no Drive...');
    const resultadoSalvar = salvarRelatorioNoDrive(relatorio);
    
    if (resultadoSalvar.sucesso) {
      Logger.log(`✅ Relatório salvo: ${resultadoSalvar.url}`);
      return {
        sucesso: true,
        relatorio: relatorio,
        arquivo: {
          nome: resultadoSalvar.nomeArquivo,
          url: resultadoSalvar.url,
          fileId: resultadoSalvar.fileId,
          downloadUrl: resultadoSalvar.downloadUrl
        },
        mensagem: `Relatório rápido gerado! Acesse: ${resultadoSalvar.url}`
      };
    } else {
      return {
        sucesso: true,
        relatorio: relatorio,
        aviso: 'Relatório gerado mas não foi salvo no Drive',
        erro: resultadoSalvar.erro
      };
    }
    
  } catch (error) {
    Logger.log(`❌ Erro: ${error.message}`);
    return {
      sucesso: false,
      erro: error.message
    };
  }
}
