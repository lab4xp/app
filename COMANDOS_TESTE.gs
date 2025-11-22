/**
 * ═══════════════════════════════════════════════════════════════════
 * 🧪 COMANDOS DE TESTE - COPIE E COLE NO APPS SCRIPT EDITOR
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Instruções:
 * 1. Abra o Apps Script Editor
 * 2. Copie uma das funções abaixo
 * 3. Cole no editor
 * 4. Clique em "Run" (▶️)
 * 5. Veja os logs em "View → Logs" ou "View → Executions"
 */

// ═══════════════════════════════════════════════════════════════════
// TESTE 1: RELATÓRIO RÁPIDO (RECOMENDADO COMEÇAR POR AQUI)
// ═══════════════════════════════════════════════════════════════════

/**
 * Testa o Relatório Rápido (30-60 segundos)
 * ⚡ Apenas 1 chamada ao Gemini
 */
function TESTE_1_RelatorioRapido() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('🧪 TESTE 1: RELATÓRIO RÁPIDO');
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  const inicio = new Date();
  console.log('⏱️ Início: ' + inicio.toLocaleTimeString('pt-BR'));
  console.log('⏳ Tempo estimado: 30-60 segundos\n');
  
  try {
    const resultado = generateQuickReport('');
    
    const fim = new Date();
    const duracao = Math.round((fim - inicio) / 1000);
    
    console.log('\n═══════════════════════════════════════════════════════════════════');
    console.log('⏱️ Tempo total: ' + duracao + ' segundos');
    console.log('═══════════════════════════════════════════════════════════════════\n');
    
    if (resultado.sucesso) {
      console.log('✅ SUCESSO! Relatório gerado com sucesso!\n');
      
      if (resultado.arquivo) {
        console.log('📄 ARQUIVO GERADO:');
        console.log('   Nome: ' + resultado.arquivo.nome);
        console.log('   URL: ' + resultado.arquivo.url);
        console.log('   File ID: ' + resultado.arquivo.fileId);
        console.log('\n📥 BAIXAR PDF:');
        console.log('   ' + getPDFDownloadUrl(resultado.arquivo.fileId));
      }
      
      if (resultado.relatorio && resultado.relatorio.estatisticas) {
        console.log('\n📊 ESTATÍSTICAS:');
        console.log('   Total de análises: ' + resultado.relatorio.estatisticas.total);
        console.log('   Total de registros: ' + resultado.relatorio.estatisticas.totalRegistros);
      }
      
      console.log('\n🎉 TESTE CONCLUÍDO COM SUCESSO!');
      
    } else {
      console.log('❌ ERRO: ' + resultado.erro);
      console.log('\n🔍 VERIFIQUE:');
      console.log('   • GEMINI_API_KEY está configurada?');
      console.log('   • Planilha tem dados nas abas?');
      console.log('   • Conexão com internet está OK?');
    }
    
    return resultado;
    
  } catch (error) {
    console.log('\n❌ ERRO INESPERADO: ' + error.message);
    console.log('Stack: ' + error.stack);
    return { sucesso: false, erro: error.message };
  }
}

// ═══════════════════════════════════════════════════════════════════
// TESTE 2: RELATÓRIO COMPLETO (1-2 minutos)
// ═══════════════════════════════════════════════════════════════════

/**
 * Testa o Relatório Completo Simplificado (1-2 minutos)
 * 📄 3 chamadas ao Gemini (3 grupos)
 */
function TESTE_2_RelatorioCompleto() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('🧪 TESTE 2: RELATÓRIO COMPLETO SIMPLIFICADO');
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  const inicio = new Date();
  console.log('⏱️ Início: ' + inicio.toLocaleTimeString('pt-BR'));
  console.log('⏳ Tempo estimado: 1-2 minutos\n');
  
  try {
    const resultado = generateFullReportWithGemini('');
    
    const fim = new Date();
    const duracao = Math.round((fim - inicio) / 1000);
    
    console.log('\n═══════════════════════════════════════════════════════════════════');
    console.log('⏱️ Tempo total: ' + duracao + ' segundos (' + Math.round(duracao/60) + ' minutos)');
    console.log('═══════════════════════════════════════════════════════════════════\n');
    
    if (resultado.sucesso) {
      console.log('✅ SUCESSO! Relatório gerado com sucesso!\n');
      
      if (resultado.arquivo) {
        console.log('📄 ARQUIVO GERADO:');
        console.log('   Nome: ' + resultado.arquivo.nome);
        console.log('   URL: ' + resultado.arquivo.url);
        console.log('   File ID: ' + resultado.arquivo.fileId);
        console.log('\n📥 BAIXAR PDF:');
        console.log('   ' + getPDFDownloadUrl(resultado.arquivo.fileId));
      }
      
      if (resultado.relatorio) {
        console.log('\n📊 ESTRUTURA DO RELATÓRIO:');
        console.log('   Título: ' + resultado.relatorio.titulo);
        console.log('   Seções: ' + resultado.relatorio.secoes.length);
        
        if (resultado.relatorio.estatisticas) {
          console.log('   Sucessos: ' + resultado.relatorio.estatisticas.sucessos);
          console.log('   Falhas: ' + resultado.relatorio.estatisticas.falhas);
        }
        
        console.log('\n📋 SEÇÕES GERADAS:');
        resultado.relatorio.secoes.forEach(function(secao, index) {
          console.log('   ' + (index + 1) + '. ' + secao.titulo);
          if (secao.abasIncluidas) {
            console.log('      Abas: ' + secao.abasIncluidas.length);
          }
        });
      }
      
      console.log('\n🎉 TESTE CONCLUÍDO COM SUCESSO!');
      
    } else {
      console.log('❌ ERRO: ' + resultado.erro);
      console.log('\n🔍 VERIFIQUE:');
      console.log('   • GEMINI_API_KEY está configurada?');
      console.log('   • Planilha tem dados nas abas?');
      console.log('   • Conexão com internet está OK?');
      console.log('   • Quota da API Gemini não foi excedida?');
    }
    
    return resultado;
    
  } catch (error) {
    console.log('\n❌ ERRO INESPERADO: ' + error.message);
    console.log('Stack: ' + error.stack);
    return { sucesso: false, erro: error.message };
  }
}

// ═══════════════════════════════════════════════════════════════════
// TESTE 3: RELATÓRIO COMPLETO COM FOCO PERSONALIZADO
// ═══════════════════════════════════════════════════════════════════

/**
 * Testa Relatório Completo com foco em FINANÇAS
 */
function TESTE_3_RelatorioFinanceiro() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('🧪 TESTE 3: RELATÓRIO COMPLETO - FOCO FINANCEIRO');
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  const foco = 'Foque em impactos financeiros, ROI, redução de custos, aumento de receita e retorno sobre investimento. Quantifique valores sempre que possível.';
  
  console.log('🎯 Foco personalizado:');
  console.log('   ' + foco + '\n');
  
  const inicio = new Date();
  
  try {
    const resultado = generateFullReportWithGemini(foco);
    
    const duracao = Math.round((new Date() - inicio) / 1000);
    console.log('\n⏱️ Tempo total: ' + duracao + ' segundos\n');
    
    if (resultado.sucesso) {
      console.log('✅ SUCESSO! Relatório personalizado gerado!\n');
      
      if (resultado.arquivo) {
        console.log('📄 Arquivo: ' + resultado.arquivo.nome);
        console.log('🔗 URL: ' + resultado.arquivo.url);
      }
      
      console.log('\n💡 O relatório deve ter ênfase em aspectos financeiros!');
    } else {
      console.log('❌ ERRO: ' + resultado.erro);
    }
    
    return resultado;
    
  } catch (error) {
    console.log('❌ ERRO: ' + error.message);
    return { sucesso: false, erro: error.message };
  }
}

/**
 * Testa Relatório Completo com foco em SUSTENTABILIDADE
 */
function TESTE_4_RelatorioSustentabilidade() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('🧪 TESTE 4: RELATÓRIO COMPLETO - FOCO SUSTENTABILIDADE');
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  const foco = 'Analise sob a perspectiva de sustentabilidade, impacto ambiental, economia circular e responsabilidade social. Destaque práticas sustentáveis e oportunidades de melhoria ambiental.';
  
  console.log('🎯 Foco personalizado:');
  console.log('   ' + foco + '\n');
  
  const inicio = new Date();
  
  try {
    const resultado = generateFullReportWithGemini(foco);
    
    const duracao = Math.round((new Date() - inicio) / 1000);
    console.log('\n⏱️ Tempo total: ' + duracao + ' segundos\n');
    
    if (resultado.sucesso) {
      console.log('✅ SUCESSO! Relatório personalizado gerado!\n');
      
      if (resultado.arquivo) {
        console.log('📄 Arquivo: ' + resultado.arquivo.nome);
        console.log('🔗 URL: ' + resultado.arquivo.url);
      }
      
      console.log('\n💡 O relatório deve ter ênfase em sustentabilidade!');
    } else {
      console.log('❌ ERRO: ' + resultado.erro);
    }
    
    return resultado;
    
  } catch (error) {
    console.log('❌ ERRO: ' + error.message);
    return { sucesso: false, erro: error.message };
  }
}

// ═══════════════════════════════════════════════════════════════════
// TESTE 5: VERIFICAR CONFIGURAÇÃO
// ═══════════════════════════════════════════════════════════════════

/**
 * Verifica se tudo está configurado corretamente
 */
function TESTE_5_VerificarConfiguracao() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('🧪 TESTE 5: VERIFICAR CONFIGURAÇÃO');
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  let tudoOK = true;
  
  // 1. Verificar API Key
  console.log('1️⃣ Verificando GEMINI_API_KEY...');
  try {
    const props = PropertiesService.getScriptProperties();
    const apiKey = props.getProperty('GEMINI_API_KEY');
    
    if (apiKey) {
      console.log('   ✅ API Key configurada: ' + apiKey.substring(0, 20) + '...');
    } else {
      console.log('   ❌ API Key NÃO configurada!');
      console.log('   Configure com:');
      console.log('   PropertiesService.getScriptProperties().setProperty("GEMINI_API_KEY", "sua_chave_aqui")');
      tudoOK = false;
    }
  } catch (error) {
    console.log('   ❌ Erro ao verificar API Key: ' + error.message);
    tudoOK = false;
  }
  
  // 2. Verificar Planilha
  console.log('\n2️⃣ Verificando acesso à planilha...');
  try {
    const spreadsheetId = '1DomMU7g6etRO9G2CbCHgIxCvaUW-QxbQYyIstWkDKVY';
    const ss = SpreadsheetApp.openById(spreadsheetId);
    console.log('   ✅ Planilha acessível: ' + ss.getName());
  } catch (error) {
    console.log('   ❌ Erro ao acessar planilha: ' + error.message);
    tudoOK = false;
  }
  
  // 3. Verificar Abas
  console.log('\n3️⃣ Verificando abas de dados...');
  try {
    const spreadsheetId = '1DomMU7g6etRO9G2CbCHgIxCvaUW-QxbQYyIstWkDKVY';
    const ss = SpreadsheetApp.openById(spreadsheetId);
    
    const abasEsperadas = [
      '01_Conforto_Sensorial', '02_Espessura_Clima', '03_Fatores_Decisao',
      '04_Preferencia_Corte', '05_Distribuicao_Preco', '06_Motivos_Devolucao',
      '07_Perfil_Ergonomico_Blusa', '08_Perfil_Ergonomico_Calca', '09_Amplitude_Movimento',
      '10_Conforto_Movimento', '11_Eficiencia_Industrial', '12_NPS_Material',
      '13_Tendencias_Geracionais', '14_Nicho_Mercado', '15_Adocao_Inovacao'
    ];
    
    let abasEncontradas = 0;
    let abasComDados = 0;
    
    abasEsperadas.forEach(function(nomeAba) {
      const sheet = ss.getSheetByName(nomeAba);
      if (sheet) {
        abasEncontradas++;
        if (sheet.getLastRow() > 1) {
          abasComDados++;
        }
      }
    });
    
    console.log('   ✅ Abas encontradas: ' + abasEncontradas + '/15');
    console.log('   ✅ Abas com dados: ' + abasComDados + '/15');
    
    if (abasEncontradas < 15) {
      console.log('   ⚠️ Algumas abas estão faltando!');
      tudoOK = false;
    }
    
    if (abasComDados < 15) {
      console.log('   ⚠️ Algumas abas não têm dados!');
    }
    
  } catch (error) {
    console.log('   ❌ Erro ao verificar abas: ' + error.message);
    tudoOK = false;
  }
  
  // 4. Verificar Pasta do Drive
  console.log('\n4️⃣ Verificando pasta do Google Drive...');
  try {
    const folderId = '1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx';
    const folder = DriveApp.getFolderById(folderId);
    console.log('   ✅ Pasta acessível: ' + folder.getName());
  } catch (error) {
    console.log('   ❌ Erro ao acessar pasta: ' + error.message);
    tudoOK = false;
  }
  
  // 5. Testar Gemini
  console.log('\n5️⃣ Testando conexão com Gemini...');
  try {
    const resposta = callGeminiDeepResearch('Responda apenas: OK');
    console.log('   ✅ Gemini respondeu: ' + resposta.substring(0, 50));
  } catch (error) {
    console.log('   ❌ Erro ao conectar com Gemini: ' + error.message);
    tudoOK = false;
  }
  
  // Resultado final
  console.log('\n═══════════════════════════════════════════════════════════════════');
  if (tudoOK) {
    console.log('✅ TUDO OK! Sistema pronto para gerar relatórios!');
    console.log('\n🚀 PRÓXIMO PASSO:');
    console.log('   Execute: TESTE_1_RelatorioRapido()');
  } else {
    console.log('❌ PROBLEMAS ENCONTRADOS! Corrija os erros acima antes de continuar.');
  }
  console.log('═══════════════════════════════════════════════════════════════════');
  
  return tudoOK;
}

// ═══════════════════════════════════════════════════════════════════
// FUNÇÃO AUXILIAR
// ═══════════════════════════════════════════════════════════════════

function getPDFDownloadUrl(fileId) {
  return 'https://docs.google.com/document/d/' + fileId + '/export?format=pdf';
}

// ═══════════════════════════════════════════════════════════════════
// INSTRUÇÕES DE USO
// ═══════════════════════════════════════════════════════════════════

/**
 * 📋 ORDEM RECOMENDADA DE TESTES:
 * 
 * 1. TESTE_5_VerificarConfiguracao()  ← Comece por aqui!
 *    Verifica se tudo está configurado
 * 
 * 2. TESTE_1_RelatorioRapido()
 *    Teste mais rápido (30-60 seg)
 * 
 * 3. TESTE_2_RelatorioCompleto()
 *    Teste completo (1-2 min)
 * 
 * 4. TESTE_3_RelatorioFinanceiro()
 *    Teste com foco personalizado
 * 
 * 5. TESTE_4_RelatorioSustentabilidade()
 *    Outro exemplo de foco personalizado
 * 
 * ═══════════════════════════════════════════════════════════════════
 * 
 * 💡 DICAS:
 * 
 * • Veja os logs em: View → Logs (Ctrl+Enter)
 * • Veja execuções em: View → Executions
 * • Se der erro, leia a mensagem com atenção
 * • Aguarde o tempo estimado antes de cancelar
 * • Teste primeiro o Relatório Rápido
 * 
 * ═══════════════════════════════════════════════════════════════════
 */
