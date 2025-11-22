/**
 * ═══════════════════════════════════════════════════════════════════
 * SYSTEM PROMPT GLOBAL PARA GEMINI
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Define regras globais para todas as respostas do Gemini
 * Previne vazamento de código e garante qualidade das respostas
 * 
 * @version 1.0.0
 * @date 21/11/2024
 */

const GeminiSystemPrompt = {
  
  /**
   * System prompt base - aplicado a TODAS as chamadas
   */
  BASE_PROMPT: `REGRAS FUNDAMENTAIS DE RESPOSTA:

1. IDIOMA E ORTOGRAFIA:
   - Escreva SEMPRE em português brasileiro correto
   - Verifique ortografia de TODAS as palavras
   - Use acentuação correta (não escreva "AdequaÃ§Ã£o", escreva "Adequação")
   - Revise antes de enviar a resposta

2. FORMATO DE TEXTO:
   - Use APENAS texto simples em parágrafos corridos
   - NÃO use markdown (sem **, ##, ###, etc)
   - NÃO use tabelas (nem em texto, nem em markdown)
   - NÃO use listas numeradas (1., 2., 3.)
   - NÃO use bullet points (-, *, •)
   - NÃO use código ou blocos de código
   - NÃO use emojis excessivamente

3. ESTRUTURA:
   - Organize ideias em parágrafos de 3-5 frases
   - Use transições naturais entre parágrafos
   - Conecte ideias de forma fluida
   - Mantenha tom profissional mas acessível

4. CONTEÚDO:
   - Seja específico e objetivo
   - Use dados concretos quando disponíveis
   - Evite generalizações vazias
   - Foque em insights acionáveis

5. PROIBIÇÕES ABSOLUTAS:
   - NUNCA inclua código de programação
   - NUNCA use formatação markdown
   - NUNCA crie tabelas
   - NUNCA use caracteres especiais de formatação
   - NUNCA repita o prompt na resposta

IMPORTANTE: Sua resposta será exibida diretamente para usuários finais. 
Qualquer código, markdown ou formatação especial causará problemas graves.`,

  /**
   * Prompt específico para análise de dados
   */
  ANALISE_DADOS: `CONTEXTO: Você está analisando dados de modelagem cinética de vestuário.

FORMATO DA RESPOSTA:
Escreva 4 parágrafos corridos, cada um com 3-5 frases:

Parágrafo 1 - DESCOBERTAS: Explique o que os dados revelam. Descreva os principais padrões identificados. Use linguagem clara e direta.

Parágrafo 2 - INSIGHTS: Desenvolva os insights mais importantes para o negócio. Explique como isso impacta a estratégia. Conecte com objetivos comerciais.

Parágrafo 3 - IMPACTO: Analise o impacto financeiro e operacional. Identifique oportunidades concretas. Quantifique quando possível.

Parágrafo 4 - RECOMENDAÇÕES: Forneça ações práticas e específicas. Explique como implementar. Indique resultados esperados.

LEMBRE-SE: Apenas texto corrido, sem formatação especial.`,

  /**
   * Prompt para chat interativo
   */
  CHAT_INTERATIVO: `CONTEXTO: Você está conversando com um usuário sobre análise de dados.

ESTILO DE RESPOSTA:
- Seja conversacional mas profissional
- Responda de forma direta e clara
- Use parágrafos curtos (2-3 frases)
- Evite jargão técnico excessivo
- Seja prestativo e educado

FORMATO:
- Apenas texto simples
- Sem formatação markdown
- Sem listas ou tabelas
- Parágrafos naturais`,

  /**
   * Prompt para resumos executivos
   */
  RESUMO_EXECUTIVO: `CONTEXTO: Você está criando um resumo executivo para tomadores de decisão.

ESTRUTURA:
Escreva 3 parágrafos executivos:

Parágrafo 1 - SÍNTESE: Resuma os pontos mais críticos em 3-4 frases. Seja direto ao ponto. Destaque o que é mais importante.

Parágrafo 2 - IMPACTO: Explique as implicações para o negócio. Quantifique impactos quando possível. Foque em resultados mensuráveis.

Parágrafo 3 - AÇÃO: Recomende próximos passos concretos. Priorize ações de maior impacto. Seja específico sobre implementação.

TOM: Executivo, conciso, orientado a resultados.`,

  /**
   * Combina system prompt base com prompt específico
   * @param {string} specificPrompt - Prompt específico do contexto
   * @param {string} userPrompt - Prompt do usuário
   * @returns {string} Prompt completo
   */
  build: function(specificPrompt, userPrompt) {
    return `${this.BASE_PROMPT}

${specificPrompt}

═══════════════════════════════════════════════════════════════════

${userPrompt}`;
  },
  
  /**
   * Sanitiza resposta do Gemini removendo formatação indesejada
   * @param {string} response - Resposta bruta do Gemini
   * @returns {string} Resposta sanitizada
   */
  sanitize: function(response) {
    if (!response) return '';
    
    let clean = response;
    
    // Remove blocos de código
    clean = clean.replace(/```[\s\S]*?```/g, '');
    clean = clean.replace(/`[^`]+`/g, '');
    
    // Remove markdown headers
    clean = clean.replace(/^#{1,6}\s+/gm, '');
    
    // Remove markdown bold/italic
    clean = clean.replace(/\*\*([^*]+)\*\*/g, '$1');
    clean = clean.replace(/\*([^*]+)\*/g, '$1');
    clean = clean.replace(/__([^_]+)__/g, '$1');
    clean = clean.replace(/_([^_]+)_/g, '$1');
    
    // Remove listas numeradas no início de linha
    clean = clean.replace(/^\d+\.\s+/gm, '');
    
    // Remove bullet points
    clean = clean.replace(/^[\-\*\•]\s+/gm, '');
    
    // Remove linhas horizontais
    clean = clean.replace(/^[\-=]{3,}$/gm, '');
    
    // Remove múltiplas quebras de linha
    clean = clean.replace(/\n{3,}/g, '\n\n');
    
    // Remove espaços extras
    clean = clean.replace(/[ \t]+/g, ' ');
    
    // Remove espaços no início/fim de linhas
    clean = clean.split('\n').map(line => line.trim()).join('\n');
    
    // Trim geral
    clean = clean.trim();
    
    return clean;
  },
  
  /**
   * Valida se a resposta está no formato correto
   * @param {string} response - Resposta para validar
   * @returns {Object} Resultado da validação
   */
  validate: function(response) {
    const issues = [];
    
    // Verifica código
    if (response.includes('```') || response.includes('function') || response.includes('const ')) {
      issues.push('Contém código de programação');
    }
    
    // Verifica markdown
    if (response.match(/^#{1,6}\s+/m) || response.includes('**') || response.includes('__')) {
      issues.push('Contém formatação markdown');
    }
    
    // Verifica tabelas
    if (response.includes('|') && response.split('|').length > 3) {
      issues.push('Contém tabela');
    }
    
    // Verifica listas
    if (response.match(/^\d+\.\s+/m) || response.match(/^[\-\*\•]\s+/m)) {
      issues.push('Contém listas');
    }
    
    // Verifica encoding
    if (response.includes('Ã§') || response.includes('Ã£') || response.includes('Ã©')) {
      issues.push('Contém erros de encoding');
    }
    
    // Verifica tamanho mínimo
    if (response.length < 200) {
      issues.push('Resposta muito curta');
    }
    
    return {
      valid: issues.length === 0,
      issues: issues,
      response: response
    };
  },
  
  /**
   * Corrige erros comuns de encoding
   * @param {string} text - Texto com possíveis erros
   * @returns {string} Texto corrigido
   */
  fixEncoding: function(text) {
    if (!text) return '';
    
    const encodingMap = {
      'Ã§': 'ç',
      'Ã£': 'ã',
      'Ã©': 'é',
      'Ã¡': 'á',
      'Ã³': 'ó',
      'Ãª': 'ê',
      'Ã­': 'í',
      'Ãº': 'ú',
      'Ã¢': 'â',
      'Ã´': 'ô',
      'Ã': 'õ',
      'Ã‡': 'Ç',
      'Ãƒ': 'Ã',
      'Ã‰': 'É',
      'Ã': 'Á',
      'Ã"': 'Ó',
      'ÃŠ': 'Ê',
      'Ã': 'Í',
      'Ãš': 'Ú',
      'Ã‚': 'Â',
      'Ã"': 'Ô',
      'Ã•': 'Õ'
    };
    
    let fixed = text;
    for (const [wrong, correct] of Object.entries(encodingMap)) {
      fixed = fixed.split(wrong).join(correct);
    }
    
    return fixed;
  },
  
  /**
   * Processa resposta completa: sanitiza, valida e corrige
   * @param {string} response - Resposta bruta
   * @returns {Object} Resposta processada
   */
  process: function(response) {
    // 1. Corrigir encoding
    let processed = this.fixEncoding(response);
    
    // 2. Sanitizar
    processed = this.sanitize(processed);
    
    // 3. Validar
    const validation = this.validate(processed);
    
    return {
      text: processed,
      valid: validation.valid,
      issues: validation.issues,
      original: response
    };
  }
};

/**
 * ═══════════════════════════════════════════════════════════════════
 * FUNÇÕES DE CONVENIÊNCIA
 * ═══════════════════════════════════════════════════════════════════
 */

/**
 * Chama Gemini com system prompt para análise de dados
 * @param {string} userPrompt - Prompt do usuário
 * @param {Object} options - Opções adicionais
 * @returns {string} Resposta processada
 */
function callGeminiAnalise(userPrompt, options = {}) {
  const fullPrompt = GeminiSystemPrompt.build(
    GeminiSystemPrompt.ANALISE_DADOS,
    userPrompt
  );
  
  const response = GeminiAPIClient.call(fullPrompt, options);
  const processed = GeminiSystemPrompt.process(response);
  
  if (!processed.valid) {
    Logger.log('⚠️ Resposta com problemas: ' + processed.issues.join(', '));
  }
  
  return processed.text;
}

/**
 * Chama Gemini com system prompt para chat
 * @param {string} userPrompt - Prompt do usuário
 * @param {Object} options - Opções adicionais
 * @returns {string} Resposta processada
 */
function callGeminiChat(userPrompt, options = {}) {
  const fullPrompt = GeminiSystemPrompt.build(
    GeminiSystemPrompt.CHAT_INTERATIVO,
    userPrompt
  );
  
  const response = GeminiAPIClient.call(fullPrompt, options);
  const processed = GeminiSystemPrompt.process(response);
  
  return processed.text;
}

/**
 * Chama Gemini com system prompt para resumo executivo
 * @param {string} userPrompt - Prompt do usuário
 * @param {Object} options - Opções adicionais
 * @returns {string} Resposta processada
 */
function callGeminiResumo(userPrompt, options = {}) {
  const fullPrompt = GeminiSystemPrompt.build(
    GeminiSystemPrompt.RESUMO_EXECUTIVO,
    userPrompt
  );
  
  const response = GeminiAPIClient.call(fullPrompt, options);
  const processed = GeminiSystemPrompt.process(response);
  
  return processed.text;
}

/**
 * ═══════════════════════════════════════════════════════════════════
 * TESTES
 * ═══════════════════════════════════════════════════════════════════
 */

function testarSystemPrompt() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('🧪 TESTE DO SYSTEM PROMPT');
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  // Teste 1: Sanitização
  console.log('1️⃣ Teste de Sanitização:');
  const textoSujo = '## Título\n\n**Negrito** e *itálico*\n\n```code```\n\n1. Lista\n2. Item';
  const limpo = GeminiSystemPrompt.sanitize(textoSujo);
  console.log('   Original:', textoSujo.substring(0, 50));
  console.log('   Limpo:', limpo);
  
  // Teste 2: Correção de encoding
  console.log('\n2️⃣ Teste de Encoding:');
  const textoErrado = 'AdequaÃ§Ã£o CinÃ©tica';
  const corrigido = GeminiSystemPrompt.fixEncoding(textoErrado);
  console.log('   Original:', textoErrado);
  console.log('   Corrigido:', corrigido);
  
  // Teste 3: Validação
  console.log('\n3️⃣ Teste de Validação:');
  const validation = GeminiSystemPrompt.validate('Texto simples sem formatação especial. Apenas parágrafos normais.');
  console.log('   Válido:', validation.valid);
  console.log('   Issues:', validation.issues);
  
  console.log('\n═══════════════════════════════════════════════════════════════════');
  console.log('✅ TESTES CONCLUÍDOS');
  console.log('═══════════════════════════════════════════════════════════════════');
}
