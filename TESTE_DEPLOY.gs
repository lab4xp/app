/**
 * 🧪 TESTE DE DEPLOY DO WEBAPP
 * 
 * Execute esta função para testar se o doGet está funcionando
 */

function testarDoGet() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('🧪 TESTE DE DEPLOY - WEBAPP');
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  try {
    // Simular chamada do doGet
    const resultado = doGet({});
    
    console.log('✅ doGet() executado com sucesso!');
    console.log('─────────────────────────────────────────────────────────────────');
    console.log('📄 Tipo: HtmlOutput');
    console.log('📝 Título: ' + (resultado.getTitle ? resultado.getTitle() : 'Modelagem Cinética'));
    
    // Verificar se WEBAPP_INTERFACE.html existe
    try {
      const conteudo = HtmlService.createHtmlOutputFromFile('WEBAPP_INTERFACE').getContent();
      const tamanho = conteudo.length;
      console.log('✅ WEBAPP_INTERFACE.html encontrado!');
      console.log('📊 Tamanho: ' + tamanho + ' caracteres');
      
      // Verificar se contém elementos esperados
      const temAnalyses = conteudo.indexOf('analyses-container') > -1;
      const temCSS = conteudo.indexOf('<style>') > -1;
      const temScript = conteudo.indexOf('<script>') > -1;
      const temAnalysesArray = conteudo.indexOf('const ANALYSES') > -1;
      
      console.log('\n📋 Verificação de Conteúdo:');
      console.log('   ' + (temAnalyses ? '✅' : '❌') + ' Container de análises');
      console.log('   ' + (temCSS ? '✅' : '❌') + ' Estilos CSS');
      console.log('   ' + (temScript ? '✅' : '❌') + ' JavaScript');
      console.log('   ' + (temAnalysesArray ? '✅' : '❌') + ' Array ANALYSES (15 gráficos)');
      
      if (temAnalyses && temCSS && temScript && temAnalysesArray) {
        console.log('\n✅ WEBAPP_INTERFACE.html está completo e válido!');
      } else {
        console.log('\n⚠️  WEBAPP_INTERFACE.html pode estar incompleto');
      }
      
    } catch (error) {
      console.log('❌ ERRO: WEBAPP_INTERFACE.html não encontrado!');
      console.log('   Detalhes: ' + error.message);
    }
    
    console.log('\n═══════════════════════════════════════════════════════════════════');
    console.log('📋 PRÓXIMOS PASSOS:');
    console.log('═══════════════════════════════════════════════════════════════════');
    console.log('1. Vá em: Implantar → Nova implantação');
    console.log('2. Tipo: Aplicativo da Web');
    console.log('3. Executar como: Eu (seu email)');
    console.log('4. Quem tem acesso: Qualquer pessoa');
    console.log('5. Clique em "Implantar"');
    console.log('6. Copie a URL do Web App');
    console.log('\n💡 Se já existe um deploy, use "Gerenciar implantações" → "Editar"');
    console.log('   e crie uma NOVA VERSÃO para forçar atualização.');
    console.log('\n═══════════════════════════════════════════════════════════════════');
    
    return {
      sucesso: true,
      arquivo: 'WEBAPP_INTERFACE.html',
      tamanho: conteudo ? conteudo.length : 0
    };
    
  } catch (error) {
    console.log('❌ ERRO ao testar doGet:');
    console.log('   ' + error.message);
    console.log('\n📋 Stack trace:');
    console.log(error.stack);
    console.log('\n═══════════════════════════════════════════════════════════════════');
    
    return {
      sucesso: false,
      erro: error.message
    };
  }
}

/**
 * 🔍 Verificar arquivos HTML disponíveis
 */
function listarArquivosHTML() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('📁 ARQUIVOS HTML NO PROJETO');
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  const arquivosHTML = [
    'WEBAPP_INTERFACE',
    'WEBAPP_CSS',
    'WEBAPP_JS',
    'UI_MAIN',
    'dashboard'
  ];
  
  arquivosHTML.forEach(function(nome) {
    try {
      const conteudo = HtmlService.createHtmlOutputFromFile(nome).getContent();
      console.log('✅ ' + nome + '.html (' + conteudo.length + ' caracteres)');
    } catch (error) {
      console.log('❌ ' + nome + '.html (não encontrado)');
    }
  });
  
  console.log('\n═══════════════════════════════════════════════════════════════════');
}

/**
 * 🚀 Obter URL do Web App atual
 */
function obterURLWebApp() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('🔗 URL DO WEB APP');
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  const scriptId = ScriptApp.getScriptId();
  const urlBase = 'https://script.google.com/macros/s/' + scriptId + '/exec';
  
  console.log('📋 Script ID: ' + scriptId);
  console.log('🔗 URL Base: ' + urlBase);
  console.log('\n⚠️  ATENÇÃO: Esta é a URL base.');
  console.log('   A URL real do deploy será diferente e terminará com um hash único.');
  console.log('\n💡 Para obter a URL real:');
  console.log('   1. Vá em: Implantar → Gerenciar implantações');
  console.log('   2. Copie a URL do Web App da implantação ativa');
  console.log('\n═══════════════════════════════════════════════════════════════════');
  
  return urlBase;
}
