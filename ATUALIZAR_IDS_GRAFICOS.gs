/**
 * 🔄 ATUALIZAR IDs DOS GRÁFICOS NO DRIVE
 * 
 * Este script busca os IDs corretos dos arquivos PNG no Google Drive
 * e gera o código JavaScript atualizado para o WEBAPP_INTERFACE.html
 */

function atualizarIDsGraficos() {
  Logger.log('═══════════════════════════════════════════════════════════════════');
  Logger.log('🔄 ATUALIZANDO IDs DOS GRÁFICOS');
  Logger.log('═══════════════════════════════════════════════════════════════════\n');
  
  const DRIVE_FOLDER_ID = '1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx';
  
  try {
    const folder = DriveApp.getFolderById(DRIVE_FOLDER_ID);
    Logger.log('✅ Pasta encontrada: ' + folder.getName());
    Logger.log('🔗 URL: ' + folder.getUrl());
    Logger.log('─────────────────────────────────────────────────────────────────\n');
    
    // Mapear arquivos esperados
    const arquivos = [
      { id: 1, nome: 'output_01_violino.png', titulo: '01. Conforto Sensorial' },
      { id: 2, nome: 'output_02_histograma.png', titulo: '02. Espessura e Clima' },
      { id: 3, nome: 'output_03_barras_100.png', titulo: '03. Fatores de Decisão' },
      { id: 4, nome: 'output_04_corte_ocasiao.png', titulo: '04. Preferência de Corte' },
      { id: 5, nome: 'output_05_preco_corte_kde.png', titulo: '05. Distribuição de Preço' },
      { id: 6, nome: 'output_06_devolucoes_corte.png', titulo: '06. Motivos de Devolução 🔥' },
      { id: 7, nome: 'output_07_perfil_ergonomico_radar.png', titulo: '07. Perfil Ergonômico Blusa' },
      { id: 8, nome: 'output_08_perfil_ergonomico_calca_radar.png', titulo: '08. Perfil Ergonômico Calça' },
      { id: 9, nome: 'output_09_amplitude_movimento_violino.png', titulo: '09. Amplitude de Movimento' },
      { id: 10, nome: 'output_10_conforto_movimento_kde_2d.png', titulo: '10. Conforto em Movimento' },
      { id: 11, nome: 'output_11_eficiencia_industrial.png', titulo: '11. Eficiência Industrial 🌱' },
      { id: 12, nome: 'output_12_nps_material_violino_split.png', titulo: '12. NPS por Material ⭐' },
      { id: 13, nome: 'output_13_tendencias_influencia_radar.png', titulo: '13. Tendências Geracionais' },
      { id: 14, nome: 'output_14_nicho_mercado_kde.png', titulo: '14. Nicho de Mercado 💎' },
      { id: 15, nome: 'output_15_adocao_inovacao_barras.png', titulo: '15. Adoção de Inovação' }
    ];
    
    const idsEncontrados = {};
    const arquivosNaoEncontrados = [];
    
    console.log('🔍 Buscando arquivos no Drive...\n');
    
    // Buscar cada arquivo
    arquivos.forEach(function(arquivo) {
      try {
        const files = folder.getFilesByName(arquivo.nome);
        
        if (files.hasNext()) {
          const file = files.next();
          const fileId = file.getId();
          idsEncontrados[arquivo.id] = fileId;
          
          console.log(`✅ ${arquivo.id}. ${arquivo.titulo}`);
          console.log(`   📄 ${arquivo.nome}`);
          console.log(`   🆔 ${fileId}`);
          console.log(`   🔗 https://drive.google.com/file/d/${fileId}/view`);
          console.log('');
        } else {
          arquivosNaoEncontrados.push(arquivo);
          console.log(`❌ ${arquivo.id}. ${arquivo.titulo}`);
          console.log(`   📄 ${arquivo.nome} - NÃO ENCONTRADO`);
          console.log('');
        }
      } catch (error) {
        console.log(`❌ Erro ao buscar ${arquivo.nome}: ${error.message}`);
        arquivosNaoEncontrados.push(arquivo);
      }
    });
    
    console.log('═══════════════════════════════════════════════════════════════════');
    console.log('📊 RESUMO');
    console.log('═══════════════════════════════════════════════════════════════════');
    console.log(`✅ Encontrados: ${Object.keys(idsEncontrados).length}/15`);
    console.log(`❌ Não encontrados: ${arquivosNaoEncontrados.length}/15`);
    
    if (arquivosNaoEncontrados.length > 0) {
      console.log('\n⚠️  Arquivos não encontrados:');
      arquivosNaoEncontrados.forEach(function(arquivo) {
        console.log(`   - ${arquivo.nome}`);
      });
      console.log('\n💡 Execute o script Python COLAB.py para gerar os gráficos faltantes.');
    }
    
    // Gerar código JavaScript atualizado
    console.log('\n═══════════════════════════════════════════════════════════════════');
    console.log('📝 CÓDIGO JAVASCRIPT ATUALIZADO');
    console.log('═══════════════════════════════════════════════════════════════════\n');
    console.log('Copie o código abaixo e substitua no WEBAPP_INTERFACE.html:\n');
    console.log('─────────────────────────────────────────────────────────────────');
    
    // Gerar array ANALYSES atualizado
    let codigoJS = 'const ANALYSES = [\n';
    
    arquivos.forEach(function(arquivo, index) {
      const fileId = idsEncontrados[arquivo.id] || 'ID_NAO_ENCONTRADO';
      const virgula = index < arquivos.length - 1 ? ',' : '';
      
      codigoJS += `    { id: ${arquivo.id}, graph: '${fileId}' }${virgula}\n`;
    });
    
    codigoJS += '];';
    
    console.log(codigoJS);
    console.log('─────────────────────────────────────────────────────────────────');
    
    // Salvar em propriedades do script para uso posterior
    const props = PropertiesService.getScriptProperties();
    props.setProperty('GRAPH_IDS', JSON.stringify(idsEncontrados));
    
    console.log('\n✅ IDs salvos nas propriedades do script!');
    console.log('═══════════════════════════════════════════════════════════════════');
    
    return {
      encontrados: Object.keys(idsEncontrados).length,
      total: arquivos.length,
      ids: idsEncontrados,
      naoEncontrados: arquivosNaoEncontrados.map(a => a.nome)
    };
    
  } catch (error) {
    console.log('❌ ERRO: ' + error.message);
    console.log('Stack: ' + error.stack);
    return { erro: error.message };
  }
}

/**
 * 🔗 Gerar URLs públicas dos gráficos
 */
function gerarURLsPublicas() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('🔗 GERANDO URLs PÚBLICAS');
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  const props = PropertiesService.getScriptProperties();
  const idsJSON = props.getProperty('GRAPH_IDS');
  
  if (!idsJSON) {
    console.log('❌ Execute primeiro: atualizarIDsGraficos()');
    return;
  }
  
  const ids = JSON.parse(idsJSON);
  
  console.log('📋 URLs dos gráficos:\n');
  
  for (let id in ids) {
    const fileId = ids[id];
    const url = `https://lh3.googleusercontent.com/d/${fileId}=w1000`;
    console.log(`${id}. ${url}`);
  }
  
  console.log('\n═══════════════════════════════════════════════════════════════════');
}

/**
 * 🧪 Testar acesso a um gráfico específico
 */
function testarGrafico(numero) {
  console.log(`🧪 Testando gráfico ${numero}...\n`);
  
  const props = PropertiesService.getScriptProperties();
  const idsJSON = props.getProperty('GRAPH_IDS');
  
  if (!idsJSON) {
    console.log('❌ Execute primeiro: atualizarIDsGraficos()');
    return;
  }
  
  const ids = JSON.parse(idsJSON);
  const fileId = ids[numero];
  
  if (!fileId) {
    console.log(`❌ Gráfico ${numero} não encontrado`);
    return;
  }
  
  try {
    const file = DriveApp.getFileById(fileId);
    console.log('✅ Arquivo encontrado!');
    console.log('📄 Nome: ' + file.getName());
    console.log('📊 Tamanho: ' + (file.getSize() / 1024).toFixed(2) + ' KB');
    console.log('📅 Modificado: ' + file.getLastUpdated());
    console.log('🔗 URL: ' + file.getUrl());
    console.log('\n🖼️  URL da imagem:');
    console.log(`https://lh3.googleusercontent.com/d/${fileId}=w1000`);
    
    return true;
  } catch (error) {
    console.log('❌ Erro ao acessar arquivo: ' + error.message);
    return false;
  }
}

/**
 * 📤 Atualizar permissões de todos os gráficos
 */
function tornarGraficosPublicos() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('📤 TORNANDO GRÁFICOS PÚBLICOS');
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  const props = PropertiesService.getScriptProperties();
  const idsJSON = props.getProperty('GRAPH_IDS');
  
  if (!idsJSON) {
    console.log('❌ Execute primeiro: atualizarIDsGraficos()');
    return;
  }
  
  const ids = JSON.parse(idsJSON);
  let sucessos = 0;
  let falhas = 0;
  
  for (let id in ids) {
    const fileId = ids[id];
    
    try {
      const file = DriveApp.getFileById(fileId);
      
      // Tornar público
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      
      console.log(`✅ ${id}. ${file.getName()} - Público`);
      sucessos++;
    } catch (error) {
      console.log(`❌ ${id}. Erro: ${error.message}`);
      falhas++;
    }
  }
  
  console.log('\n═══════════════════════════════════════════════════════════════════');
  console.log(`✅ Sucessos: ${sucessos}`);
  console.log(`❌ Falhas: ${falhas}`);
  console.log('═══════════════════════════════════════════════════════════════════');
}
