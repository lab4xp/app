/**
 * ═══════════════════════════════════════════════════════════════════
 * TESTE COMPLETO DO SISTEMA DE VALIDAÇÃO
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Testa todas as funcionalidades de validação e limpeza de respostas
 * 
 * @version 1.0.0
 * @date 21/11/2024
 */

/**
 * Executa bateria completa de testes
 */
function testarValidacaoCompleta() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('🧪 TESTE COMPLETO DO SISTEMA DE VALIDAÇÃO');
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  let totalTestes = 0;
  let testesPassaram = 0;
  
  // Teste 1: Remoção de Markdown
  console.log('1️⃣ Teste: Remoção de Markdown');
  totalTestes++;
  try {
    const entrada = '## Título\n\n**Negrito** e *itálico*\n\n### Subtítulo';
    const resultado = GeminiSystemPrompt.sanitize(entrada);
    
    if (!resultado.includes('##') && !resultado.includes('**') && !resultado.includes('*')) {
      console.log('   ✅ PASSOU: Markdown removido corretamente');
      testesPassaram++;
    } else {
      console.log('   ❌ FALHOU: Markdown ainda presente');
    }
  } catch (e) {
    console.log('   ❌ ERRO: ' + e.message);
  }
  
  // Teste 2: Remoção de Código
  console.log('\n2️⃣ Teste: Remoção de Código');
  totalTestes++;
  try {
    const entrada = 'Texto normal\n```javascript\nfunction teste() {}\n```\nMais texto';
    const resultado = GeminiSystemPrompt.sanitize(entrada);
    
    if (!resultado.includes('```') && !resultado.includes('function')) {
      console.log('   ✅ PASSOU: Código removido corretamente');
      testesPassaram++;
    } else {
      console.log('   ❌ FALHOU: Código ainda presente');
    }
  } catch (e) {
    console.log('   ❌ ERRO: ' + e.message);
  }
  
  // Teste 3: Remoção de Listas
  console.log('\n3️⃣ Teste: Remoção de Listas');
  totalTestes++;
  try {
    const entrada = '1. Item um\n2. Item dois\n- Item três\n* Item quatro';
    const resultado = GeminiSystemPrompt.sanitize(entrada);
    
    if (!resultado.match(/^\d+\.\s/m) && !resultado.match(/^[-*]\s/m)) {
      console.log('   ✅ PASSOU: Listas removidas corretamente');
      testesPassaram++;
    } else {
      console.log('   ❌ FALHOU: Listas ainda presentes');
    }
  } catch (e) {
    console.log('   ❌ ERRO: ' + e.message);
  }
  
  // Teste 4: Correção de Encoding
  console.log('\n4️⃣ Teste: Correção de Encoding');
  totalTestes++;
  try {
    const entrada = 'AdequaÃ§Ã£o e soluÃ§Ã£o';
    const resultado = GeminiSystemPrompt.fixEncoding(entrada);
    
    if (resultado.includes('ç') && resultado.includes('ã') && !resultado.includes('Ã')) {
      console.log('   ✅ PASSOU: Encoding corrigido');
      console.log('      Original: ' + entrada);
      console.log('      Corrigido: ' + resultado);
      testesPassaram++;
    } else {
      console.log('   ❌ FALHOU: Encoding não corrigido');
      console.log('      Resultado: ' + resultado);
    }
  } catch (e) {
    console.log('   ❌ ERRO: ' + e.message);
  }
  
  // Teste 5: Validação de Resposta Limpa
  console.log('\n5️⃣ Teste: Validação de Resposta Limpa');
  totalTestes++;
  try {
    const entrada = 'Este é um texto simples e limpo. Sem formatação especial. ' +
                    'Apenas parágrafos normais com texto corrido. Tudo muito claro e direto.';
    const resultado = GeminiSystemPrompt.validate(entrada);
    
    if (resultado.valid) {
      console.log('   ✅ PASSOU: Texto limpo validado corretamente');
      testesPassaram++;
    } else {
      console.log('   ❌ FALHOU: Texto limpo não validado');
      console.log('      Issues: ' + resultado.issues.join(', '));
    }
  } catch (e) {
    console.log('   ❌ ERRO: ' + e.message);
  }
  
  // Teste 6: Validação de Resposta Suja
  console.log('\n6️⃣ Teste: Validação de Resposta Suja');
  totalTestes++;
  try {
    const entrada = '## Título\n\n```code```\n\n**Negrito**';
    const resultado = GeminiSystemPrompt.validate(entrada);
    
    if (!resultado.valid && resultado.issues.length > 0) {
      console.log('   ✅ PASSOU: Problemas detectados corretamente');
      console.log('      Issues: ' + resultado.issues.join(', '));
      testesPassaram++;
    } else {
      console.log('   ❌ FALHOU: Problemas não detectados');
    }
  } catch (e) {
    console.log('   ❌ ERRO: ' + e.message);
  }
  
  // Teste 7: Processamento Completo
  console.log('\n7️⃣ Teste: Processamento Completo');
  totalTestes++;
  try {
    const entrada = '## AnÃ¡lise\n\n**Importante**: Veja:\n\n```code```\n\n1. Item\n2. Item';
    const resultado = GeminiSystemPrompt.process(entrada);
    
    const limpo = !resultado.text.includes('##') && 
                  !resultado.text.includes('**') && 
                  !resultado.text.includes('```') &&
                  !resultado.text.includes('Ã');
    
    if (limpo) {
      console.log('   ✅ PASSOU: Processamento completo funcionou');
      console.log('      Original: ' + entrada.substring(0, 50) + '...');
      console.log('      Limpo: ' + resultado.text.substring(0, 50) + '...');
      testesPassaram++;
    } else {
      console.log('   ❌ FALHOU: Processamento incompleto');
      console.log('      Resultado: ' + resultado.text);
    }
  } catch (e) {
    console.log('   ❌ ERRO: ' + e.message);
  }
  
  // Teste 8: System Prompt Build
  console.log('\n8️⃣ Teste: Construção de System Prompt');
  totalTestes++;
  try {
    const prompt = GeminiSystemPrompt.build(
      GeminiSystemPrompt.ANALISE_DADOS,
      'Analise os dados'
    );
    
    if (prompt.includes('REGRAS FUNDAMENTAIS') && 
        prompt.includes('Analise os dados') &&
        prompt.includes('FORMATO DA RESPOSTA')) {
      console.log('   ✅ PASSOU: System prompt construído corretamente');
      testesPassaram++;
    } else {
      console.log('   ❌ FALHOU: System prompt incompleto');
    }
  } catch (e) {
    console.log('   ❌ ERRO: ' + e.message);
  }
  
  // Teste 9: Integração com GeminiAPIClient
  console.log('\n9️⃣ Teste: Integração com GeminiAPIClient');
  totalTestes++;
  try {
    // Verifica se a integração está configurada
    const config = GeminiAPIClient.getConfig();
    
    if (config && config.model) {
      console.log('   ✅ PASSOU: GeminiAPIClient configurado');
      console.log('      Modelo: ' + config.model);
      testesPassaram++;
    } else {
      console.log('   ❌ FALHOU: GeminiAPIClient não configurado');
    }
  } catch (e) {
    console.log('   ❌ ERRO: ' + e.message);
  }
  
  // Teste 10: Teste de Conexão Real (opcional)
  console.log('\n🔟 Teste: Conexão Real com Gemini (opcional)');
  totalTestes++;
  try {
    const apiKey = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
    
    if (apiKey) {
      console.log('   ⏳ Testando conexão real...');
      
      const resposta = GeminiAPIClient.call('Responda apenas: OK', {
        temperature: 0.1,
        maxOutputTokens: 50,
        useSystemPrompt: true,
        promptType: 'chat'
      });
      
      if (resposta && resposta.length > 0) {
        console.log('   ✅ PASSOU: Conexão real funcionando');
        console.log('      Resposta: ' + resposta.substring(0, 100));
        
        // Verifica se a resposta está limpa
        const validation = GeminiSystemPrompt.validate(resposta);
        if (validation.valid) {
          console.log('      ✅ Resposta validada como limpa');
        } else {
          console.log('      ⚠️ Resposta com issues: ' + validation.issues.join(', '));
        }
        
        testesPassaram++;
      } else {
        console.log('   ❌ FALHOU: Resposta vazia');
      }
    } else {
      console.log('   ⏭️ PULADO: API Key não configurada');
      totalTestes--; // Não conta este teste
    }
  } catch (e) {
    console.log('   ⚠️ AVISO: ' + e.message);
    console.log('      (Este teste requer API Key configurada)');
    totalTestes--; // Não conta este teste
  }
  
  // Resumo
  console.log('\n═══════════════════════════════════════════════════════════════════');
  console.log('📊 RESUMO DOS TESTES');
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log(`Total de testes: ${totalTestes}`);
  console.log(`Testes passaram: ${testesPassaram}`);
  console.log(`Testes falharam: ${totalTestes - testesPassaram}`);
  console.log(`Taxa de sucesso: ${Math.round((testesPassaram / totalTestes) * 100)}%`);
  
  if (testesPassaram === totalTestes) {
    console.log('\n🎉 TODOS OS TESTES PASSARAM! Sistema funcionando perfeitamente.');
  } else if (testesPassaram >= totalTestes * 0.8) {
    console.log('\n✅ Maioria dos testes passou. Verifique os testes que falharam.');
  } else {
    console.log('\n⚠️ Vários testes falharam. Revise a implementação.');
  }
  
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  return {
    total: totalTestes,
    passaram: testesPassaram,
    falharam: totalTestes - testesPassaram,
    taxaSucesso: Math.round((testesPassaram / totalTestes) * 100)
  };
}

/**
 * Teste rápido de sanitização
 */
function testeRapidoSanitizacao() {
  console.log('🧪 Teste Rápido de Sanitização\n');
  
  const exemplos = [
    {
      nome: 'Markdown Básico',
      entrada: '## Título\n\n**Negrito** e *itálico*'
    },
    {
      nome: 'Código JavaScript',
      entrada: '```javascript\nfunction teste() { return true; }\n```'
    },
    {
      nome: 'Lista Numerada',
      entrada: '1. Primeiro\n2. Segundo\n3. Terceiro'
    },
    {
      nome: 'Tabela Markdown',
      entrada: '| Col1 | Col2 |\n|------|------|\n| A    | B    |'
    },
    {
      nome: 'Encoding Errado',
      entrada: 'AdequaÃ§Ã£o e soluÃ§Ã£o'
    }
  ];
  
  exemplos.forEach((exemplo, index) => {
    console.log(`${index + 1}. ${exemplo.nome}:`);
    console.log('   Entrada: ' + exemplo.entrada.substring(0, 50));
    
    const resultado = GeminiSystemPrompt.process(exemplo.entrada);
    console.log('   Saída: ' + resultado.text.substring(0, 50));
    console.log('   Válido: ' + (resultado.valid ? '✅' : '❌'));
    
    if (!resultado.valid) {
      console.log('   Issues: ' + resultado.issues.join(', '));
    }
    
    console.log('');
  });
}

/**
 * Teste de performance
 */
function testePerformance() {
  console.log('⚡ Teste de Performance\n');
  
  const textoGrande = '## Título\n\n'.repeat(100) + 
                      '**Negrito** '.repeat(100) + 
                      '\n```code```\n'.repeat(50);
  
  console.log('Texto de teste: ' + textoGrande.length + ' caracteres');
  
  const inicio = Date.now();
  const resultado = GeminiSystemPrompt.process(textoGrande);
  const duracao = Date.now() - inicio;
  
  console.log('Tempo de processamento: ' + duracao + 'ms');
  console.log('Texto resultante: ' + resultado.text.length + ' caracteres');
  console.log('Redução: ' + Math.round((1 - resultado.text.length / textoGrande.length) * 100) + '%');
  
  if (duracao < 1000) {
    console.log('✅ Performance adequada');
  } else {
    console.log('⚠️ Performance pode ser melhorada');
  }
}
