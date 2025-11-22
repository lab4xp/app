/**
 * ═══════════════════════════════════════════════════════════════════
 * 🎛️ CONTROLE DE CÉLULAS DO COLAB
 * Sistema automatizado para ativar/desativar células do notebook
 * ═══════════════════════════════════════════════════════════════════
 */

/**
 * Cria aba de controle de células
 */
function criarAbaControleCelulas() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  try {
    // Verificar se aba já existe
    let ws = ss.getSheetByName('Controle_Celulas');
    
    if (!ws) {
      ws = ss.insertSheet('Controle_Celulas');
      Logger.log('✅ Aba Controle_Celulas criada');
    } else {
      ws.clear();
      Logger.log('🔄 Aba Controle_Celulas limpa');
    }
    
    // Configurar estrutura
    configurarEstruturaControleCelulas(ws);
    
    // Dados iniciais
    const dados = [
      ['CÉLULA 1', 'Interface Gradio', false, 'Interface visual interativa com análises', 'Requer: gradio, google-generativeai'],
      ['CÉLULA 2', 'Análise com IA', false, 'Análise rápida de gráficos com Gemini', 'Requer: GEMINI_API_KEY configurado'],
      ['CÉLULA 3', 'Relatório Executivo', false, 'Gera relatório executivo completo', 'Requer: GEMINI_API_KEY configurado'],
      ['CÉLULA 4', 'Comparação de Análises', false, 'Compara duas análises lado a lado', 'Requer: GEMINI_API_KEY configurado']
    ];
    
    ws.getRange(4, 1, dados.length, dados[0].length).setValues(dados);
    
    // Formatar checkboxes
    ws.getRange(4, 3, dados.length, 1).insertCheckboxes();
    
    // Aplicar formatação
    aplicarFormatacaoControleCelulas(ws);
    
    SpreadsheetApp.getUi().alert(
      '✅ Aba de Controle Criada!',
      'Use os checkboxes para ativar/desativar células.\n\n' +
      'Depois clique em:\n' +
      '📤 Exportar Configuração → Gerar Código Python\n\n' +
      'Cole o código no início do seu notebook Colab.',
      SpreadsheetApp.getUi().ButtonSet.OK
    );
    
    return true;
    
  } catch (erro) {
    Logger.log('❌ Erro ao criar aba: ' + erro);
    SpreadsheetApp.getUi().alert('❌ Erro: ' + erro.message);
    return false;
  }
}

/**
 * Configura estrutura da aba
 */
function configurarEstruturaControleCelulas(ws) {
  // Cabeçalho principal
  ws.getRange('A1:E1').merge();
  ws.getRange('A1').setValue('🎛️ CONTROLE DE CÉLULAS DO COLAB');
  
  // Instruções
  ws.getRange('A2:E2').merge();
  ws.getRange('A2').setValue('✅ Marque as células que deseja executar no Colab');
  
  // Cabeçalhos das colunas
  const headers = ['ID', 'Nome', 'Ativar', 'Descrição', 'Requisitos'];
  ws.getRange(3, 1, 1, headers.length).setValues([headers]);
  
  // Ajustar larguras
  ws.setColumnWidth(1, 100);  // ID
  ws.setColumnWidth(2, 200);  // Nome
  ws.setColumnWidth(3, 80);   // Ativar
  ws.setColumnWidth(4, 300);  // Descrição
  ws.setColumnWidth(5, 250);  // Requisitos
}

/**
 * Aplica formatação visual
 */
function aplicarFormatacaoControleCelulas(ws) {
  // Cabeçalho principal
  ws.getRange('A1').setBackground('#4A148C')
    .setFontColor('#FFFFFF')
    .setFontSize(16)
    .setFontWeight('bold')
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle');
  
  // Instruções
  ws.getRange('A2').setBackground('#7B1FA2')
    .setFontColor('#FFFFFF')
    .setFontSize(12)
    .setHorizontalAlignment('center');
  
  // Cabeçalhos das colunas
  ws.getRange(3, 1, 1, 5)
    .setBackground('#9C27B0')
    .setFontColor('#FFFFFF')
    .setFontWeight('bold')
    .setHorizontalAlignment('center');
  
  // Dados
  ws.getRange(4, 1, 4, 5)
    .setBackground('#F3E5F5')
    .setBorder(true, true, true, true, true, true);
  
  // Coluna de checkboxes
  ws.getRange(4, 3, 4, 1)
    .setBackground('#FFFFFF')
    .setHorizontalAlignment('center');
  
  // Altura das linhas
  ws.setRowHeight(1, 40);
  ws.setRowHeight(2, 30);
  ws.setRowHeight(3, 30);
  ws.setRowHeights(4, 4, 35);
}

/**
 * Gera código Python com configurações
 */
function gerarCodigoPython() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ws = ss.getSheetByName('Controle_Celulas');
  
  if (!ws) {
    SpreadsheetApp.getUi().alert('❌ Erro', 'Aba Controle_Celulas não encontrada!', SpreadsheetApp.getUi().ButtonSet.OK);
    return;
  }
  
  try {
    // Ler configurações
    const dados = ws.getRange(4, 1, 4, 3).getValues();
    
    const config = {
      celula1: dados[0][2],
      celula2: dados[1][2],
      celula3: dados[2][2],
      celula4: dados[3][2]
    };
    
    // Gerar código Python
    const codigo = gerarCodigoPythonSimplificado(config);
    
    // Criar/atualizar aba com código
    let wsCode = ss.getSheetByName('Codigo_Python');
    if (!wsCode) {
      wsCode = ss.insertSheet('Codigo_Python');
    } else {
      wsCode.clear();
    }
    
    // Cabeçalho
    wsCode.getRange('A1').setValue('📋 CÓDIGO PYTHON - COPIE E COLE NO COLAB');
    wsCode.getRange('A1').setBackground('#1A237E').setFontColor('#FFFFFF').setFontSize(14).setFontWeight('bold');
    wsCode.getRange('A1:A1').setHorizontalAlignment('center');
    
    // Instruções
    wsCode.getRange('A2').setValue('✅ Copie todo o código abaixo e cole no início do seu notebook Colab');
    wsCode.getRange('A2').setBackground('#4CAF50').setFontColor('#FFFFFF').setFontSize(11);
    wsCode.getRange('A2:A2').setHorizontalAlignment('center');
    
    // Código
    wsCode.getRange('A4').setValue(codigo);
    wsCode.getRange('A4').setWrap(true).setFontFamily('Courier New').setFontSize(10);
    
    // Ajustar dimensões
    wsCode.setColumnWidth(1, 1200);
    wsCode.setRowHeight(1, 40);
    wsCode.setRowHeight(2, 30);
    wsCode.setRowHeight(4, 800);
    
    // Mostrar resumo
    const ativas = [config.celula1, config.celula2, config.celula3, config.celula4].filter(Boolean).length;
    
    SpreadsheetApp.getUi().alert(
      '✅ Código Python Gerado!',
      `Células ativas: ${ativas}/4\n\n` +
      `✅ Célula 1 (Interface Gradio): ${config.celula1 ? 'SIM' : 'NÃO'}\n` +
      `✅ Célula 2 (Análise IA): ${config.celula2 ? 'SIM' : 'NÃO'}\n` +
      `✅ Célula 3 (Relatório): ${config.celula3 ? 'SIM' : 'NÃO'}\n` +
      `✅ Célula 4 (Comparação): ${config.celula4 ? 'SIM' : 'NÃO'}\n\n` +
      'Vá para a aba "Codigo_Python" e copie o código.\n' +
      'Cole no início do seu notebook Colab (antes das análises).',
      SpreadsheetApp.getUi().ButtonSet.OK
    );
    
    // Ir para aba do código
    ss.setActiveSheet(wsCode);
    
  } catch (erro) {
    Logger.log('❌ Erro ao gerar código: ' + erro);
    SpreadsheetApp.getUi().alert('❌ Erro: ' + erro.message);
  }
}

/**
 * Gera código Python simplificado (sem dependências de permissões)
 */
function gerarCodigoPythonSimplificado(config) {
  const timestamp = new Date().toLocaleString('pt-BR');
  
  return `# ═══════════════════════════════════════════════════════════════════
# 🎛️ CONFIGURAÇÃO DE CÉLULAS - GERADO AUTOMATICAMENTE
# Gerado em: ${timestamp}
# Via: Google Sheets → Controle_Celulas
# ═══════════════════════════════════════════════════════════════════

# 🎯 FLAGS DE CONTROLE - Geradas automaticamente do Sheets
EXECUTAR_INTERFACE_GRADIO = ${config.celula1}      # Célula 1: Interface visual
EXECUTAR_ANALISE_IA = ${config.celula2}            # Célula 2: Análise com IA
EXECUTAR_RELATORIO_EXECUTIVO = ${config.celula3}   # Célula 3: Relatório executivo
EXECUTAR_COMPARACAO = ${config.celula4}            # Célula 4: Comparação de análises

# ═══════════════════════════════════════════════════════════════════
# 📊 RESUMO DA CONFIGURAÇÃO
# ═══════════════════════════════════════════════════════════════════

print("═"*80)
print("🎛️ CONFIGURAÇÃO DE CÉLULAS CARREGADA")
print("═"*80)
print(f"✅ Interface Gradio:      {'ATIVADA' if EXECUTAR_INTERFACE_GRADIO else 'DESATIVADA'}")
print(f"✅ Análise com IA:        {'ATIVADA' if EXECUTAR_ANALISE_IA else 'DESATIVADA'}")
print(f"✅ Relatório Executivo:   {'ATIVADA' if EXECUTAR_RELATORIO_EXECUTIVO else 'DESATIVADA'}")
print(f"✅ Comparação:            {'ATIVADA' if EXECUTAR_COMPARACAO else 'DESATIVADA'}")
print("═"*80)

# Contar células ativas
celulas_ativas = sum([
    EXECUTAR_INTERFACE_GRADIO,
    EXECUTAR_ANALISE_IA,
    EXECUTAR_RELATORIO_EXECUTIVO,
    EXECUTAR_COMPARACAO
])

if celulas_ativas == 0:
    print("\\n⚠️  Nenhuma célula ativa!")
    print("   Volte ao Sheets para marcar células ou altere as flags acima")
else:
    print(f"\\n🚀 {celulas_ativas} célula(s) serão executadas")

print("\\n" + "═"*80)

# ═══════════════════════════════════════════════════════════════════
# 📦 INSTALAÇÃO DE DEPENDÊNCIAS (se necessário)
# ═══════════════════════════════════════════════════════════════════

if any([EXECUTAR_INTERFACE_GRADIO, EXECUTAR_ANALISE_IA, EXECUTAR_RELATORIO_EXECUTIVO, EXECUTAR_COMPARACAO]):
    print("\\n📦 Instalando dependências...")
    import os
    os.system('pip install -q gradio google-generativeai pillow')
    print("✅ Dependências instaladas!\\n")

# ═══════════════════════════════════════════════════════════════════
# 💡 INSTRUÇÕES
# ═══════════════════════════════════════════════════════════════════

print("""
💡 PRÓXIMOS PASSOS:

1. Execute esta célula (já feito ✅)
2. Continue executando o notebook normalmente
3. As células marcadas serão executadas automaticamente

📋 CÉLULAS DISPONÍVEIS:
   • Célula 1: Interface Gradio (2 min)
   • Célula 2: Análise com IA (30s) - Requer GEMINI_API_KEY
   • Célula 3: Relatório Executivo (1 min) - Requer GEMINI_API_KEY
   • Célula 4: Comparação (45s) - Requer GEMINI_API_KEY

🔑 CONFIGURAR GEMINI_API_KEY:
   1. Clique no ícone 🔑 na barra lateral
   2. Adicione: Nome='GEMINI_API_KEY', Valor=sua_chave
   3. Obtenha em: https://makersuite.google.com/app/apikey

═══════════════════════════════════════════════════════════════════
""")

print("🚀 Configuração carregada! Continue executando o notebook...\\n")

# 📊 Resumo da configuração
print("═"*80)
print("🎛️ CONFIGURAÇÃO DE CÉLULAS CARREGADA")
print("═"*80)
print(f"✅ Interface Gradio:      {'ATIVADA' if EXECUTAR_INTERFACE_GRADIO else 'DESATIVADA'}")
print(f"✅ Análise com IA:        {'ATIVADA' if EXECUTAR_ANALISE_IA else 'DESATIVADA'}")
print(f"✅ Relatório Executivo:   {'ATIVADA' if EXECUTAR_RELATORIO_EXECUTIVO else 'DESATIVADA'}")
print(f"✅ Comparação:            {'ATIVADA' if EXECUTAR_COMPARACAO else 'DESATIVADA'}")
print("═"*80)

# 📦 Instalação de dependências (se necessário)
if any([EXECUTAR_INTERFACE_GRADIO, EXECUTAR_ANALISE_IA, EXECUTAR_RELATORIO_EXECUTIVO, EXECUTAR_COMPARACAO]):
    print("\\n📦 Instalando dependências...")
    import os
    os.system('pip install -q gradio google-generativeai pillow')
    print("✅ Dependências instaladas!\\n")

# ═══════════════════════════════════════════════════════════════════
# 🔄 SINCRONIZAÇÃO COM SHEETS
# ═══════════════════════════════════════════════════════════════════

def atualizar_status_execucao(celula_id, status, mensagem=""):
    """Atualiza status de execução no Sheets"""
    try:
        # Conectar ao Sheets
        import gspread
        from google.auth import default
        
        creds, _ = default()
        gc = gspread.authorize(creds)
        sh = gc.open_by_key('${SpreadsheetApp.getActiveSpreadsheet().getId()}')
        
        # Atualizar aba Status_Execucao
        try:
            ws = sh.worksheet('Status_Execucao')
        except:
            ws = sh.add_worksheet('Status_Execucao', rows=10, cols=5)
            ws.update('A1:E1', [['Célula', 'Status', 'Mensagem', 'Timestamp', 'Duração']])
        
        # Encontrar linha da célula
        linha = celula_id + 1
        timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        
        ws.update(f'A{linha}:D{linha}', [[
            f'Célula {celula_id}',
            '✅ Sucesso' if status else '❌ Erro',
            mensagem,
            timestamp
        ]])
        
        print(f"   📤 Status atualizado no Sheets")
        
    except Exception as e:
        print(f"   ⚠️ Não foi possível atualizar Sheets: {e}")

# ═══════════════════════════════════════════════════════════════════
# 💡 INSTRUÇÕES DE USO
# ═══════════════════════════════════════════════════════════════════

print("""
💡 COMO USAR:

1. Este código foi gerado automaticamente do Google Sheets
2. As células marcadas serão executadas automaticamente
3. Para alterar, volte ao Sheets → Controle_Celulas → Marque/desmarque
4. Gere novo código e substitua este bloco

🔧 CONFIGURAÇÃO MANUAL (opcional):
   Você pode alterar as flags acima diretamente:
   - True = executar célula
   - False = pular célula

📚 DOCUMENTAÇÃO:
   Veja COLAB_CELULAS_INTERATIVAS.py para detalhes de cada célula
""")

print("\\n🚀 Continuando execução do notebook...\\n")
`;
}

/**
 * Salva configuração atual
 */
function salvarConfiguracao() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ws = ss.getSheetByName('Controle_Celulas');
  
  if (!ws) {
    SpreadsheetApp.getUi().alert('❌ Erro', 'Aba Controle_Celulas não encontrada!', SpreadsheetApp.getUi().ButtonSet.OK);
    return;
  }
  
  try {
    const dados = ws.getRange(4, 1, 4, 3).getValues();
    
    const config = {
      timestamp: new Date().toISOString(),
      celulas: dados.map(row => ({
        id: row[0],
        nome: row[1],
        ativa: row[2]
      }))
    };
    
    // Salvar em propriedades do script
    PropertiesService.getScriptProperties().setProperty(
      'CONFIG_CELULAS_COLAB',
      JSON.stringify(config)
    );
    
    SpreadsheetApp.getUi().alert(
      '✅ Configuração Salva!',
      'Configuração salva com sucesso.\n\n' +
      'Timestamp: ' + new Date().toLocaleString('pt-BR'),
      SpreadsheetApp.getUi().ButtonSet.OK
    );
    
  } catch (erro) {
    Logger.log('❌ Erro ao salvar: ' + erro);
    SpreadsheetApp.getUi().alert('❌ Erro: ' + erro.message);
  }
}

/**
 * Carrega configuração salva
 */
function carregarConfiguracao() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ws = ss.getSheetByName('Controle_Celulas');
  
  if (!ws) {
    SpreadsheetApp.getUi().alert('❌ Erro', 'Aba Controle_Celulas não encontrada!', SpreadsheetApp.getUi().ButtonSet.OK);
    return;
  }
  
  try {
    const configStr = PropertiesService.getScriptProperties().getProperty('CONFIG_CELULAS_COLAB');
    
    if (!configStr) {
      SpreadsheetApp.getUi().alert('ℹ️ Info', 'Nenhuma configuração salva encontrada.', SpreadsheetApp.getUi().ButtonSet.OK);
      return;
    }
    
    const config = JSON.parse(configStr);
    
    // Aplicar configuração
    config.celulas.forEach((celula, index) => {
      ws.getRange(4 + index, 3).setValue(celula.ativa);
    });
    
    SpreadsheetApp.getUi().alert(
      '✅ Configuração Carregada!',
      'Configuração restaurada.\n\n' +
      'Salva em: ' + new Date(config.timestamp).toLocaleString('pt-BR'),
      SpreadsheetApp.getUi().ButtonSet.OK
    );
    
  } catch (erro) {
    Logger.log('❌ Erro ao carregar: ' + erro);
    SpreadsheetApp.getUi().alert('❌ Erro: ' + erro.message);
  }
}

/**
 * Ativa todas as células
 */
function ativarTodasCelulas() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ws = ss.getSheetByName('Controle_Celulas');
  
  if (!ws) {
    SpreadsheetApp.getUi().alert('❌ Erro', 'Aba Controle_Celulas não encontrada!', SpreadsheetApp.getUi().ButtonSet.OK);
    return;
  }
  
  ws.getRange(4, 3, 4, 1).setValue(true);
  SpreadsheetApp.getUi().alert('✅ Todas as células foram ativadas!');
}

/**
 * Desativa todas as células
 */
function desativarTodasCelulas() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ws = ss.getSheetByName('Controle_Celulas');
  
  if (!ws) {
    SpreadsheetApp.getUi().alert('❌ Erro', 'Aba Controle_Celulas não encontrada!', SpreadsheetApp.getUi().ButtonSet.OK);
    return;
  }
  
  ws.getRange(4, 3, 4, 1).setValue(false);
  SpreadsheetApp.getUi().alert('✅ Todas as células foram desativadas!');
}

/**
 * Mostra ajuda sobre o sistema
 */
function mostrarAjudaCelulas() {
  const html = HtmlService.createHtmlOutput(`
    <style>
      body { font-family: Arial, sans-serif; padding: 20px; }
      h2 { color: #4A148C; }
      .step { margin: 15px 0; padding: 10px; background: #F3E5F5; border-radius: 5px; }
      .emoji { font-size: 20px; }
    </style>
    
    <h2>🎛️ Sistema de Controle de Células do Colab</h2>
    
    <div class="step">
      <span class="emoji">1️⃣</span> <strong>Criar Aba de Controle</strong><br>
      Menu → Controle Colab → Criar Aba de Controle
    </div>
    
    <div class="step">
      <span class="emoji">2️⃣</span> <strong>Marcar Células Desejadas</strong><br>
      Use os checkboxes para ativar/desativar células
    </div>
    
    <div class="step">
      <span class="emoji">3️⃣</span> <strong>Gerar Código Python</strong><br>
      Menu → Controle Colab → Gerar Código Python
    </div>
    
    <div class="step">
      <span class="emoji">4️⃣</span> <strong>Copiar e Colar no Colab</strong><br>
      Copie o código da aba "Codigo_Python" e cole no início do notebook
    </div>
    
    <h3>📋 Células Disponíveis:</h3>
    <ul>
      <li><strong>Célula 1:</strong> Interface Gradio - Interface visual interativa</li>
      <li><strong>Célula 2:</strong> Análise com IA - Análise rápida de gráficos</li>
      <li><strong>Célula 3:</strong> Relatório Executivo - Relatório completo com IA</li>
      <li><strong>Célula 4:</strong> Comparação - Compara duas análises</li>
    </ul>
    
    <h3>💡 Dicas:</h3>
    <ul>
      <li>Configure GEMINI_API_KEY nos secrets do Colab para usar IA</li>
      <li>Salve configurações frequentes para reutilizar</li>
      <li>Use "Ativar Todas" para execução completa</li>
    </ul>
  `).setWidth(600).setHeight(500);
  
  SpreadsheetApp.getUi().showModalDialog(html, '📚 Ajuda - Controle de Células');
}