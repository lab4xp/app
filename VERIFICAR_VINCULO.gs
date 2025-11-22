/**
 * 🔍 SCRIPT DE VERIFICAÇÃO DE VÍNCULO
 * 
 * Execute esta função para verificar se o Apps Script está vinculado à planilha
 */

function verificarVinculoPlanilha() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('🔍 VERIFICAÇÃO DE ACESSO - Apps Script ↔ Planilha');
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  const expectedId = '1DomMU7g6etRO9G2CbCHgIxCvaUW-QxbQYyIstWkDKVY';
  let ss = null;
  let tipoConexao = '';
  
  // Tentar método 1: Container (vinculado)
  try {
    ss = SpreadsheetApp.getActiveSpreadsheet();
    tipoConexao = 'CONTAINER (vinculado)';
    console.log('✅ Tipo: CONTAINER - Projeto vinculado à planilha');
  } catch (error) {
    // Método 2: Standalone (via ID)
    try {
      ss = SpreadsheetApp.openById(expectedId);
      tipoConexao = 'STANDALONE (via ID)';
      console.log('✅ Tipo: STANDALONE - Acesso via ID da planilha');
      console.log('   ℹ️  Isso é perfeitamente válido e funcional!');
    } catch (error2) {
      console.log('❌ ERRO: Não foi possível acessar a planilha');
      console.log('─────────────────────────────────────────────────────────────────');
      console.log('⚠️  Erro 1 (Container): ' + error.message);
      console.log('⚠️  Erro 2 (Standalone): ' + error2.message);
      console.log('\n🔧 Solução:');
      console.log('   1. Verifique se você tem acesso à planilha');
      console.log('   2. URL: https://docs.google.com/spreadsheets/d/' + expectedId + '/edit');
      console.log('   3. Verifique as permissões de compartilhamento');
      console.log('\n═══════════════════════════════════════════════════════════════════');
      console.log('❌ RESULTADO: Sem acesso à planilha!');
      console.log('═══════════════════════════════════════════════════════════════════');
      
      return {
        acessivel: false,
        erro: error2.message,
        tipo: 'sem_acesso'
      };
    }
  }
  
  // Se chegou aqui, temos acesso à planilha
  if (ss) {
    console.log('─────────────────────────────────────────────────────────────────');
    console.log('📊 Planilha: ' + ss.getName());
    console.log('🆔 ID: ' + ss.getId());
    console.log('🔗 URL: ' + ss.getUrl());
    console.log('📋 Abas: ' + ss.getSheets().length);
    
    console.log('\n📋 Lista de Abas:');
    ss.getSheets().forEach((sheet, index) => {
      console.log(`   ${index + 1}. ${sheet.getName()} (${sheet.getLastRow()} linhas)`);
    });
    
    // Verificar se é a planilha correta
    if (ss.getId() === expectedId) {
      console.log('\n✅ PLANILHA CORRETA: LAB4XP - Modelagem Cinética');
    } else {
      console.log('\n⚠️  ATENÇÃO: Esta não é a planilha esperada!');
      console.log('   Esperado: ' + expectedId);
      console.log('   Atual: ' + ss.getId());
    }
    
    // Verificar triggers (requer permissões especiais - desabilitado)
    console.log('\n🔔 Triggers: Use o menu Triggers no Apps Script para verificar');
    
    // Verificar propriedades
    console.log('\n⚙️  Propriedades do Script:');
    const scriptProps = PropertiesService.getScriptProperties().getProperties();
    const propCount = Object.keys(scriptProps).length;
    console.log(`   Total: ${propCount} propriedades`);
    if (propCount > 0) {
      Object.keys(scriptProps).slice(0, 5).forEach(key => {
        const value = scriptProps[key];
        const preview = value.length > 50 ? value.substring(0, 47) + '...' : value;
        console.log(`   - ${key}: ${preview}`);
      });
      if (propCount > 5) {
        console.log(`   ... e mais ${propCount - 5} propriedades`);
      }
    }
    
    console.log('\n═══════════════════════════════════════════════════════════════════');
    console.log('✅ RESULTADO: Acesso à planilha OK! (' + tipoConexao + ')');
    console.log('═══════════════════════════════════════════════════════════════════');
    
    return {
      acessivel: true,
      tipo: tipoConexao,
      planilha: ss.getName(),
      id: ss.getId(),
      url: ss.getUrl(),
      abas: ss.getSheets().length,
      propriedades: propCount
    };
  }
}

/**
 * 🔍 Verificação Rápida
 */
function verificacaoRapida() {
  const expectedId = '1DomMU7g6etRO9G2CbCHgIxCvaUW-QxbQYyIstWkDKVY';
  
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (ss) {
      Logger.log('✅ CONTAINER: ' + ss.getName());
      return true;
    }
  } catch (e) {
    try {
      const ss = SpreadsheetApp.openById(expectedId);
      Logger.log('✅ STANDALONE: ' + ss.getName() + ' (acesso via ID)');
      return true;
    } catch (e2) {
      Logger.log('❌ SEM ACESSO: ' + e2.message);
      return false;
    }
  }
}

/**
 * 📊 Informações do Projeto
 */
function informacoesProjeto() {
  console.log('📊 INFORMAÇÕES DO PROJETO APPS SCRIPT\n');
  
  // ID do Script
  const scriptId = ScriptApp.getScriptId();
  console.log('🆔 Script ID: ' + scriptId);
  console.log('🔗 URL: https://script.google.com/home/projects/' + scriptId + '/edit');
  
  // Timezone
  const timezone = Session.getScriptTimeZone();
  console.log('🌍 Timezone: ' + timezone);
  
  // Usuário
  const user = Session.getActiveUser().getEmail();
  console.log('👤 Usuário: ' + user);
  
  // Triggers (requer permissões especiais)
  console.log('🔔 Triggers: Use o menu Triggers no Apps Script');
  
  // Propriedades
  const props = PropertiesService.getScriptProperties().getProperties();
  console.log('⚙️  Propriedades: ' + Object.keys(props).length);
  
  // Verificar tipo de projeto
  const expectedId = '1DomMU7g6etRO9G2CbCHgIxCvaUW-QxbQYyIstWkDKVY';
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    console.log('\n✅ Tipo: CONTAINER (vinculado à planilha)');
    console.log('📊 Planilha: ' + ss.getName());
  } catch (e) {
    console.log('\n✅ Tipo: STANDALONE (independente)');
    try {
      const ss = SpreadsheetApp.openById(expectedId);
      console.log('📊 Acesso via ID: ' + ss.getName());
      console.log('   ℹ️  Funciona perfeitamente assim!');
    } catch (e2) {
      console.log('⚠️  Sem acesso à planilha alvo');
    }
  }
}

/**
 * 🔧 Criar Menu de Teste
 */
function onOpen() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const ui = SpreadsheetApp.getUi();
    
    ui.createMenu('🔍 Verificação')
      .addItem('Verificar Vínculo', 'verificarVinculoPlanilha')
      .addItem('Verificação Rápida', 'verificacaoRapida')
      .addItem('Informações do Projeto', 'informacoesProjeto')
      .addToUi();
      
    console.log('✅ Menu de verificação criado com sucesso!');
  } catch (e) {
    console.log('❌ Não foi possível criar menu: ' + e.message);
    console.log('   Isso confirma que o projeto NÃO está vinculado à planilha.');
  }
}
