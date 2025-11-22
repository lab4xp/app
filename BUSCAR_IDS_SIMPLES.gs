/**
 * 🔍 BUSCAR IDs DOS GRÁFICOS - VERSÃO SIMPLES
 * 
 * Sem permissões especiais necessárias
 */

function buscarIDsGraficos() {
  Logger.log('═══════════════════════════════════════════════════════════════════');
  Logger.log('🔍 BUSCANDO IDs DOS GRÁFICOS NO DRIVE');
  Logger.log('═══════════════════════════════════════════════════════════════════\n');
  
  const DRIVE_FOLDER_ID = '1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx';
  
  try {
    const folder = DriveApp.getFolderById(DRIVE_FOLDER_ID);
    Logger.log('✅ Pasta: ' + folder.getName());
    Logger.log('🔗 ' + folder.getUrl() + '\n');
    
    // Lista de arquivos esperados
    const arquivos = [
      'output_01_violino.png',
      'output_02_histograma.png',
      'output_03_barras_100.png',
      'output_04_corte_ocasiao.png',
      'output_05_preco_corte_kde.png',
      'output_06_devolucoes_corte.png',
      'output_07_perfil_ergonomico_radar.png',
      'output_08_perfil_ergonomico_calca_radar.png',
      'output_09_amplitude_movimento_violino.png',
      'output_10_conforto_movimento_kde_2d.png',
      'output_11_eficiencia_industrial.png',
      'output_12_nps_material_violino_split.png',
      'output_13_tendencias_influencia_radar.png',
      'output_14_nicho_mercado_kde.png',
      'output_15_adocao_inovacao_barras.png'
    ];
    
    const ids = {};
    let encontrados = 0;
    let naoEncontrados = [];
    
    Logger.log('🔍 Buscando arquivos...\n');
    
    for (let i = 0; i < arquivos.length; i++) {
      const nomeArquivo = arquivos[i];
      const numero = i + 1;
      
      try {
        const files = folder.getFilesByName(nomeArquivo);
        
        if (files.hasNext()) {
          const file = files.next();
          const fileId = file.getId();
          ids[numero] = fileId;
          encontrados++;
          
          Logger.log('✅ ' + numero + '. ' + nomeArquivo);
          Logger.log('   ID: ' + fileId);
          Logger.log('   URL: https://lh3.googleusercontent.com/d/' + fileId + '=w1000\n');
        } else {
          naoEncontrados.push(nomeArquivo);
          Logger.log('❌ ' + numero + '. ' + nomeArquivo + ' - NÃO ENCONTRADO\n');
        }
      } catch (e) {
        naoEncontrados.push(nomeArquivo);
        Logger.log('❌ ' + numero + '. Erro: ' + e.message + '\n');
      }
    }
    
    Logger.log('═══════════════════════════════════════════════════════════════════');
    Logger.log('📊 RESUMO: ' + encontrados + '/15 encontrados');
    Logger.log('═══════════════════════════════════════════════════════════════════\n');
    
    if (naoEncontrados.length > 0) {
      Logger.log('⚠️  Não encontrados:');
      naoEncontrados.forEach(function(nome) {
        Logger.log('   - ' + nome);
      });
      Logger.log('\n💡 Execute COLAB.py para gerar os gráficos faltantes\n');
    }
    
    // Gerar código JavaScript
    Logger.log('═══════════════════════════════════════════════════════════════════');
    Logger.log('📝 COPIE E COLE NO WEBAPP_INTERFACE.html');
    Logger.log('═══════════════════════════════════════════════════════════════════\n');
    Logger.log('Substitua apenas os valores do campo "graph":\n');
    
    for (let num in ids) {
      Logger.log("    { id: " + num + ", graph: '" + ids[num] + "' },");
    }
    
    Logger.log('\n═══════════════════════════════════════════════════════════════════');
    
    return {
      encontrados: encontrados,
      total: 15,
      ids: ids,
      naoEncontrados: naoEncontrados
    };
    
  } catch (error) {
    Logger.log('❌ ERRO: ' + error.message);
    Logger.log('Stack: ' + error.stack);
    return { erro: error.message };
  }
}

/**
 * 🔗 Tornar todos os gráficos públicos
 */
function tornarPublicos() {
  Logger.log('═══════════════════════════════════════════════════════════════════');
  Logger.log('📤 TORNANDO GRÁFICOS PÚBLICOS');
  Logger.log('═══════════════════════════════════════════════════════════════════\n');
  
  const DRIVE_FOLDER_ID = '1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx';
  
  try {
    const folder = DriveApp.getFolderById(DRIVE_FOLDER_ID);
    const files = folder.getFiles();
    
    let count = 0;
    
    while (files.hasNext()) {
      const file = files.next();
      const nome = file.getName();
      
      // Apenas arquivos PNG
      if (nome.endsWith('.png')) {
        try {
          file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
          Logger.log('✅ ' + nome + ' - Público');
          count++;
        } catch (e) {
          Logger.log('⚠️  ' + nome + ' - Erro: ' + e.message);
        }
      }
    }
    
    Logger.log('\n═══════════════════════════════════════════════════════════════════');
    Logger.log('✅ ' + count + ' arquivos tornados públicos');
    Logger.log('═══════════════════════════════════════════════════════════════════');
    
    return count;
    
  } catch (error) {
    Logger.log('❌ ERRO: ' + error.message);
    return 0;
  }
}

/**
 * 🧪 Testar um gráfico específico
 */
function testarGrafico(numero) {
  Logger.log('🧪 Testando gráfico ' + numero + '...\n');
  
  const DRIVE_FOLDER_ID = '1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx';
  const nomes = [
    '', // índice 0 vazio
    'output_01_violino.png',
    'output_02_histograma.png',
    'output_03_barras_100.png',
    'output_04_corte_ocasiao.png',
    'output_05_preco_corte_kde.png',
    'output_06_devolucoes_corte.png',
    'output_07_perfil_ergonomico_radar.png',
    'output_08_perfil_ergonomico_calca_radar.png',
    'output_09_amplitude_movimento_violino.png',
    'output_10_conforto_movimento_kde_2d.png',
    'output_11_eficiencia_industrial.png',
    'output_12_nps_material_violino_split.png',
    'output_13_tendencias_influencia_radar.png',
    'output_14_nicho_mercado_kde.png',
    'output_15_adocao_inovacao_barras.png'
  ];
  
  if (numero < 1 || numero > 15) {
    Logger.log('❌ Número inválido. Use 1-15');
    return false;
  }
  
  try {
    const folder = DriveApp.getFolderById(DRIVE_FOLDER_ID);
    const files = folder.getFilesByName(nomes[numero]);
    
    if (files.hasNext()) {
      const file = files.next();
      const fileId = file.getId();
      
      Logger.log('✅ Arquivo encontrado!');
      Logger.log('📄 Nome: ' + file.getName());
      Logger.log('📊 Tamanho: ' + (file.getSize() / 1024).toFixed(2) + ' KB');
      Logger.log('📅 Modificado: ' + file.getLastUpdated());
      Logger.log('🆔 ID: ' + fileId);
      Logger.log('🔗 Drive: ' + file.getUrl());
      Logger.log('🖼️  Imagem: https://lh3.googleusercontent.com/d/' + fileId + '=w1000');
      
      return true;
    } else {
      Logger.log('❌ Arquivo não encontrado: ' + nomes[numero]);
      return false;
    }
  } catch (error) {
    Logger.log('❌ Erro: ' + error.message);
    return false;
  }
}

/**
 * 🚀 Executar tudo de uma vez
 */
function atualizarTudo() {
  Logger.log('🚀 ATUALIZAÇÃO COMPLETA\n');
  
  // 1. Buscar IDs
  Logger.log('1️⃣ Buscando IDs...\n');
  const resultado = buscarIDsGraficos();
  
  // 2. Tornar públicos
  Logger.log('\n2️⃣ Tornando públicos...\n');
  tornarPublicos();
  
  Logger.log('\n═══════════════════════════════════════════════════════════════════');
  Logger.log('✅ ATUALIZAÇÃO COMPLETA!');
  Logger.log('═══════════════════════════════════════════════════════════════════');
  Logger.log('📊 ' + resultado.encontrados + '/15 gráficos prontos');
  Logger.log('\n💡 Próximo passo:');
  Logger.log('   1. Copie os IDs do log acima');
  Logger.log('   2. Atualize WEBAPP_INTERFACE.html');
  Logger.log('   3. Crie NOVO deploy');
  Logger.log('═══════════════════════════════════════════════════════════════════');
  
  return resultado;
}
