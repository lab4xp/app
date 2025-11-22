/**
 * ═══════════════════════════════════════════════════════════════════
 * SERVIÇO DE RELATÓRIOS - HISTÓRICO E VISUALIZAÇÃO
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Gerencia histórico, visualização e download de relatórios
 * 
 * @version 1.0.0
 * @date 22/11/2024
 */

/**
 * Salva relatório no histórico (Script Properties)
 * @param {Object} dadosRelatorio - Dados do relatório
 */
function salvarNoHistorico(dadosRelatorio) {
  try {
    const props = PropertiesService.getScriptProperties();
    const historicoKey = 'HISTORICO_RELATORIOS';
    
    // Obter histórico atual
    let historico = [];
    const historicoJSON = props.getProperty(historicoKey);
    if (historicoJSON) {
      historico = JSON.parse(historicoJSON);
    }
    
    // Adicionar novo relatório (sem o conteúdo completo para economizar espaço)
    historico.unshift({
      tipo: dadosRelatorio.tipo,
      timestamp: dadosRelatorio.timestamp,
      nomeArquivo: dadosRelatorio.nomeArquivo,
      fileId: dadosRelatorio.fileId,
      url: dadosRelatorio.url,
      downloadUrl: dadosRelatorio.downloadUrl,
      focoPersonalizado: dadosRelatorio.focoPersonalizado,
      preview: dadosRelatorio.conteudo ? dadosRelatorio.conteudo.substring(0, 500) + '...' : ''
    });
    
    // Manter apenas os últimos 50 relatórios
    if (historico.length > 50) {
      historico = historico.slice(0, 50);
    }
    
    // Salvar de volta
    props.setProperty(historicoKey, JSON.stringify(historico));
    Logger.log(`✅ Relatório salvo no histórico (total: ${historico.length})`);
    
  } catch (error) {
    Logger.log(`⚠️ Erro ao salvar no histórico: ${error.message}`);
  }
}

/**
 * Obtém histórico de relatórios
 * @param {string} tipo - Tipo de relatório ('rapido', 'completo', ou null para todos)
 * @param {number} limite - Número máximo de relatórios (padrão: 20)
 * @returns {Array} Lista de relatórios
 */
function obterHistoricoRelatorios(tipo, limite) {
  try {
    const props = PropertiesService.getScriptProperties();
    const historicoKey = 'HISTORICO_RELATORIOS';
    
    let historico = [];
    const historicoJSON = props.getProperty(historicoKey);
    if (historicoJSON) {
      historico = JSON.parse(historicoJSON);
    }
    
    // Filtrar por tipo se especificado
    if (tipo) {
      historico = historico.filter(r => r.tipo === tipo);
    }
    
    // Limitar quantidade
    limite = limite || 20;
    if (historico.length > limite) {
      historico = historico.slice(0, limite);
    }
    
    return historico;
    
  } catch (error) {
    Logger.log(`❌ Erro ao obter histórico: ${error.message}`);
    return [];
  }
}

/**
 * Obtém conteúdo completo de um relatório do histórico
 * @param {string} fileId - ID do arquivo no Drive
 * @returns {string} Conteúdo do relatório
 */
function obterConteudoRelatorio(fileId) {
  try {
    const file = DriveApp.getFileById(fileId);
    return file.getBlob().getDataAsString();
  } catch (error) {
    Logger.log(`❌ Erro ao obter conteúdo: ${error.message}`);
    return null;
  }
}

/**
 * Limpa histórico de relatórios
 * @param {number} manterUltimos - Quantos relatórios manter (padrão: 10)
 * @returns {Object} Resultado da operação
 */
function limparHistoricoRelatorios(manterUltimos) {
  try {
    manterUltimos = manterUltimos || 10;
    
    const props = PropertiesService.getScriptProperties();
    const historicoKey = 'HISTORICO_RELATORIOS';
    
    let historico = [];
    const historicoJSON = props.getProperty(historicoKey);
    if (historicoJSON) {
      historico = JSON.parse(historicoJSON);
    }
    
    const totalAntes = historico.length;
    
    if (historico.length > manterUltimos) {
      historico = historico.slice(0, manterUltimos);
      props.setProperty(historicoKey, JSON.stringify(historico));
    }
    
    return {
      sucesso: true,
      totalAntes: totalAntes,
      totalDepois: historico.length,
      removidos: totalAntes - historico.length
    };
    
  } catch (error) {
    Logger.log(`❌ Erro ao limpar histórico: ${error.message}`);
    return {
      sucesso: false,
      erro: error.message
    };
  }
}

/**
 * Gera prompt otimizado para relatórios com 3500+ palavras
 * @param {Object} grupo - Dados do grupo de análises
 * @param {string} customFocus - Foco personalizado
 * @returns {string} Prompt otimizado
 */
function gerarPromptRelatorioCompleto(grupo, customFocus) {
  const listaAbas = grupo.abas.map(aba => 
    `- ${aba.nomeFormatado} (${aba.registros} registros)`
  ).join('\n');
  
  let prompt = `Você é um especialista sênior em análise de dados de moda, modelagem de vestuário e estratégia de negócios.

Analise profundamente o seguinte grupo de análises sobre Modelagem Cinética do Vestuário:

GRUPO: ${grupo.nome}

ANÁLISES INCLUÍDAS:
${listaAbas}

Total de registros neste grupo: ${grupo.abas.reduce((sum, aba) => sum + aba.registros, 0)}`;

  if (customFocus) {
    prompt += `\n\n🎯 FOCO ESPECIAL SOLICITADO: ${customFocus}`;
  }

  prompt += `\n\n📝 INSTRUÇÕES PARA O RELATÓRIO:

Forneça uma análise EXTENSA e PROFUNDA em formato de texto corrido, com parágrafos longos e bem desenvolvidos. O texto deve ter NO MÍNIMO 1200 palavras para esta seção.

ESTRUTURA NARRATIVA (use parágrafos longos, NÃO use listas ou bullet points):

1. CONTEXTO E PANORAMA GERAL (3-4 parágrafos longos)
   Comece estabelecendo o contexto amplo deste grupo de análises. Explique a importância estratégica dessas dimensões para o negócio de moda e vestuário. Descreva como essas análises se conectam entre si e formam um quadro coeso sobre a modelagem cinética. Apresente os números gerais e o que eles representam no mercado atual.

2. DESCOBERTAS PRINCIPAIS E INSIGHTS PROFUNDOS (5-6 parágrafos longos)
   Mergulhe profundamente nos dados e padrões identificados. Para cada insight relevante, desenvolva uma explicação completa que inclua: o que foi observado, por que isso é significativo, quais são as implicações para o negócio, e como isso se relaciona com tendências de mercado. Use exemplos concretos e números quando possível. Explore as nuances e sutilezas dos dados, não apenas os pontos óbvios.

3. ANÁLISE DE IMPACTO NO NEGÓCIO (4-5 parágrafos longos)
   Analise detalhadamente como essas descobertas impactam diferentes aspectos do negócio: desenvolvimento de produto, experiência do cliente, operações, marketing, vendas e lucratividade. Quantifique impactos sempre que possível. Discuta tanto oportunidades quanto desafios. Considere diferentes cenários e suas probabilidades.

4. RECOMENDAÇÕES ESTRATÉGICAS E TÁTICAS (4-5 parágrafos longos)
   Apresente recomendações práticas e acionáveis, mas desenvolva cada uma completamente. Explique não apenas O QUE fazer, mas COMO fazer, POR QUE fazer, QUANDO fazer, e quais RESULTADOS esperar. Priorize as ações por impacto e viabilidade. Discuta possíveis obstáculos e como superá-los. Sugira métricas para acompanhar o sucesso.

5. VISÃO DE FUTURO E PRÓXIMOS PASSOS (2-3 parágrafos longos)
   Conclua com uma visão de como essas análises podem evoluir, quais novas perguntas surgem, e como a empresa pode se posicionar para o futuro. Conecte tudo de volta aos objetivos estratégicos maiores.

ESTILO DE ESCRITA:
- Use linguagem profissional mas acessível e envolvente
- Desenvolva ideias completamente - cada parágrafo deve ter 150-250 palavras
- Conecte ideias naturalmente entre parágrafos
- Use transições suaves entre tópicos
- Seja específico e concreto, evite generalidades
- Inclua números, percentuais e dados quantitativos quando relevante
- Mantenha tom analítico mas também estratégico e orientado a ação
- NUNCA use listas numeradas, bullet points, ou formatação markdown
- Escreva em português brasileiro formal mas fluente

IMPORTANTE: Este é um relatório executivo de alto nível. Seja abrangente, profundo e detalhado. Mínimo de 1200 palavras.`;

  return prompt;
}

/**
 * Gera prompt otimizado para relatório rápido com 3500+ palavras
 * @param {Array} estatisticas - Estatísticas das análises
 * @param {number} totalRegistros - Total de registros
 * @param {string} customFocus - Foco personalizado
 * @returns {string} Prompt otimizado
 */
function gerarPromptRelatorioRapido(estatisticas, totalRegistros, customFocus) {
  const listaAnalises = estatisticas.map(e => 
    `${e.numero}. ${e.nome} (${e.registros} registros)`
  ).join('\n');
  
  let prompt = `Você é um especialista sênior em análise de dados de moda, modelagem de vestuário e estratégia de negócios.

Analise profundamente o seguinte conjunto COMPLETO de dados sobre Modelagem Cinética do Vestuário:

ANÁLISES DISPONÍVEIS:
${listaAnalises}

TOTAL: ${estatisticas.length} análises distintas, ${totalRegistros} registros de dados reais`;

  if (customFocus) {
    prompt += `\n\n🎯 FOCO ESPECIAL SOLICITADO: ${customFocus}`;
  }

  prompt += `\n\n📝 INSTRUÇÕES PARA O RELATÓRIO EXECUTIVO:

Forneça um relatório executivo EXTENSO e ABRANGENTE em formato de texto corrido, com parágrafos longos e bem desenvolvidos. O texto deve ter NO MÍNIMO 3500 palavras.

ESTRUTURA NARRATIVA COMPLETA (use parágrafos longos, NÃO use listas ou bullet points):

1. INTRODUÇÃO E CONTEXTO DO ESTUDO (4-5 parágrafos longos)
   Comece estabelecendo o contexto completo deste estudo sobre modelagem cinética do vestuário. Explique o que é modelagem cinética, por que ela é revolucionária para a indústria da moda, e qual o escopo deste estudo específico. Apresente os números gerais (15 análises, total de registros) e explique a metodologia de coleta e análise. Discuta a relevância deste estudo no cenário atual do mercado de moda brasileiro e global.

2. VISÃO PANORÂMICA DAS 15 DIMENSÕES ANALISADAS (6-8 parágrafos longos)
   Apresente uma visão geral abrangente de todas as 15 análises realizadas. Agrupe-as tematicamente (conforto e preferências, ergonomia e movimento, mercado e inovação) e explique como cada grupo contribui para o entendimento completo da modelagem cinética. Descreva os principais achados de cada dimensão de forma integrada, mostrando como elas se conectam e se complementam. Use números e dados específicos para ilustrar pontos importantes.

3. DESCOBERTAS TRANSFORMADORAS E INSIGHTS ESTRATÉGICOS (8-10 parágrafos longos)
   Mergulhe profundamente nos insights mais significativos que emergem da análise integrada de todas as dimensões. Para cada insight principal, desenvolva uma análise completa que inclua: evidências dos dados, significado para o negócio, comparação com práticas tradicionais, impacto potencial, e implicações estratégicas. Explore padrões que só se tornam visíveis quando se olha para o conjunto completo de dados. Discuta descobertas surpreendentes ou contra-intuitivas.

4. IMPACTO FINANCEIRO E RETORNO SOBRE INVESTIMENTO (5-6 parágrafos longos)
   Analise detalhadamente os impactos financeiros da adoção da modelagem cinética. Quantifique reduções de custo (devoluções, retrabalho, desperdício), aumentos de receita (satisfação, recompra, premium pricing), e ganhos de eficiência (produção, logística). Apresente cálculos de ROI em diferentes cenários. Discuta o payback period e os benefícios de longo prazo. Compare com investimentos alternativos na indústria.

5. EXPERIÊNCIA DO CLIENTE E SATISFAÇÃO (4-5 parágrafos longos)
   Explore profundamente como a modelagem cinética transforma a experiência do cliente. Analise dados de satisfação, NPS, feedback qualitativo, e comportamento de recompra. Discuta diferentes perfis de cliente e como cada um se beneficia. Apresente casos e depoimentos que ilustram o impacto real. Conecte satisfação do cliente com métricas de negócio.

6. INOVAÇÃO DE PRODUTO E DIFERENCIAÇÃO COMPETITIVA (4-5 parágrafos longos)
   Analise como a modelagem cinética permite inovação em design, materiais, e funcionalidade. Discuta oportunidades de diferenciação no mercado. Explore nichos e segmentos específicos onde o impacto é maior. Apresente possibilidades de desenvolvimento de novas linhas de produto. Discuta propriedade intelectual e vantagens competitivas sustentáveis.

7. OPERAÇÕES E EFICIÊNCIA PRODUTIVA (3-4 parágrafos longos)
   Examine os impactos operacionais da modelagem cinética. Analise mudanças necessárias em processos, equipamentos, e habilidades. Discuta curva de aprendizado e período de transição. Apresente ganhos de eficiência e qualidade. Explore implicações para a cadeia de suprimentos.

8. ESTRATÉGIA DE MERCADO E POSICIONAMENTO (4-5 parágrafos longos)
   Desenvolva recomendações estratégicas para posicionamento de mercado. Analise diferentes segmentos-alvo e suas características. Discuta estratégias de precificação. Explore canais de distribuição e comunicação. Apresente roadmap de entrada no mercado ou expansão.

9. RECOMENDAÇÕES PRÁTICAS E PLANO DE AÇÃO (5-6 parágrafos longos)
   Apresente um conjunto abrangente de recomendações práticas e acionáveis. Para cada recomendação principal, desenvolva completamente: objetivos, ações específicas, recursos necessários, timeline, responsáveis, métricas de sucesso, e riscos. Priorize ações por impacto e viabilidade. Sugira quick wins e iniciativas de longo prazo. Discuta como superar obstáculos previsíveis.

10. CONCLUSÃO E VISÃO DE FUTURO (3-4 parágrafos longos)
    Conclua sintetizando os pontos principais e reforçando o valor estratégico da modelagem cinética. Apresente uma visão de futuro para a empresa e para a indústria. Discuta tendências emergentes e como se preparar para elas. Inspire ação com uma mensagem final forte sobre o potencial transformador desta abordagem.

ESTILO DE ESCRITA:
- Use linguagem profissional, sofisticada mas acessível
- Desenvolva ideias completamente - cada parágrafo deve ter 200-300 palavras
- Conecte ideias naturalmente com transições suaves
- Seja específico, concreto e baseado em dados
- Inclua números, percentuais e quantificações sempre que possível
- Mantenha tom analítico, estratégico e inspirador
- NUNCA use listas numeradas, bullet points, tabelas ou formatação markdown
- Escreva em português brasileiro formal mas fluente e envolvente
- Varie o comprimento e estrutura das frases para manter interesse

IMPORTANTE: Este é um relatório executivo de altíssimo nível para tomadores de decisão. Seja abrangente, profundo, estratégico e inspirador. MÍNIMO de 3500 palavras. Não economize em detalhes e análises.`;

  return prompt;
}
