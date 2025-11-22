/**
 * ═══════════════════════════════════════════════════════════════════
 * TESTES DO EXECUTION MANAGER
 * ═══════════════════════════════════════════════════════════════════
 */

/**
 * Teste básico do ExecutionManager
 */
function testarExecutionManager() {
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('🧪 TESTANDO EXECUTION MANAGER');
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  let passed = 0;
  let failed = 0;
  
  // Teste 1: Start e Finish
  try {
    ExecutionManager.start('Teste 1');
    Utilities.sleep(100);
    ExecutionManager.finish();
    console.log('✅ Teste 1: Start/Finish OK');
    passed++;
  } catch (e) {
    console.log('❌ Teste 1 falhou:', e.message);
    failed++;
  }
  
  // Teste 2: hasTime
  try {
    ExecutionManager.start('Teste 2');
    const hasTime = ExecutionManager.hasTime(1000);
    ExecutionManager.finish();
    
    if (hasTime === true) {
      console.log('✅ Teste 2: hasTime OK');
      passed++;
    } else {
      console.log('❌ Teste 2: hasTime retornou false');
      failed++;
    }
  } catch (e) {
    console.log('❌ Teste 2 falhou:', e.message);
    failed++;
  }
  
  // Teste 3: getElapsedTime
  try {
    ExecutionManager.start('Teste 3');
    Utilities.sleep(1000);
    const elapsed = ExecutionManager.getElapsedTime();
    ExecutionManager.finish();
    
    if (elapsed >= 1 && elapsed <= 2) {
      console.log('✅ Teste 3: getElapsedTime OK (' + elapsed + 's)');
      passed++;
    } else {
      console.log('❌ Teste 3: Tempo incorreto (' + elapsed + 's)');
      failed++;
    }
  } catch (e) {
    console.log('❌ Teste 3 falhou:', e.message);
    failed++;
  }
  
  // Teste 4: execute com função válida
  try {
    ExecutionManager.start('Teste 4');
    const result = ExecutionManager.execute(
      function() { return 'OK'; },
      'Operação Teste',
      1000
    );
    ExecutionManager.finish();
    
    if (result.success && result.result === 'OK') {
      console.log('✅ Teste 4: execute OK');
      passed++;
    } else {
      console.log('❌ Teste 4: execute falhou');
      failed++;
    }
  } catch (e) {
    console.log('❌ Teste 4 falhou:', e.message);
    failed++;
  }
  
  // Teste 5: execute com função inválida
  try {
    ExecutionManager.start('Teste 5');
    const result = ExecutionManager.execute(null, 'Teste Inválido');
    ExecutionManager.finish();
    
    if (!result.success && result.reason === 'invalid_function') {
      console.log('✅ Teste 5: Validação de função OK');
      passed++;
    } else {
      console.log('❌ Teste 5: Validação falhou');
      failed++;
    }
  } catch (e) {
    console.log('❌ Teste 5 falhou:', e.message);
    failed++;
  }
  
  // Teste 6: processBatch
  try {
    ExecutionManager.start('Teste 6');
    const items = [1, 2, 3, 4, 5];
    const result = ExecutionManager.processBatch(
      items,
      function(item) { return item * 2; },
      2
    );
    ExecutionManager.finish();
    
    if (result.processed === 5 && result.completed) {
      console.log('✅ Teste 6: processBatch OK');
      passed++;
    } else {
      console.log('❌ Teste 6: processBatch falhou');
      failed++;
    }
  } catch (e) {
    console.log('❌ Teste 6 falhou:', e.message);
    failed++;
  }
  
  // Teste 7: checkpoint
  try {
    ExecutionManager.start('Teste 7');
    ExecutionManager.checkpoint('Teste de checkpoint');
    ExecutionManager.finish();
    console.log('✅ Teste 7: checkpoint OK');
    passed++;
  } catch (e) {
    console.log('❌ Teste 7 falhou:', e.message);
    failed++;
  }
  
  // Teste 8: saveState e loadState
  try {
    ExecutionManager.start('Teste 8');
    ExecutionManager.saveState({ test: 'data' });
    const state = ExecutionManager.loadState();
    ExecutionManager.clearState();
    ExecutionManager.finish();
    
    if (state && state.data && state.data.test === 'data') {
      console.log('✅ Teste 8: saveState/loadState OK');
      passed++;
    } else {
      console.log('❌ Teste 8: Estado incorreto');
      failed++;
    }
  } catch (e) {
    console.log('❌ Teste 8 falhou:', e.message);
    failed++;
  }
  
  // Relatório
  console.log('\n═══════════════════════════════════════════════════════════════════');
  console.log('📊 RELATÓRIO DE TESTES');
  console.log('═══════════════════════════════════════════════════════════════════');
  console.log('Total: ' + (passed + failed));
  console.log('✅ Passou: ' + passed);
  console.log('❌ Falhou: ' + failed);
  console.log('📈 Taxa de sucesso: ' + ((passed / (passed + failed)) * 100).toFixed(1) + '%');
  console.log('═══════════════════════════════════════════════════════════════════');
  
  const ui = getUiSafe();
  if (ui) {
    ui.alert(
      'Testes Concluídos',
      'Total: ' + (passed + failed) + '\n' +
      '✅ Passou: ' + passed + '\n' +
      '❌ Falhou: ' + failed + '\n\n' +
      'Taxa de sucesso: ' + ((passed / (passed + failed)) * 100).toFixed(1) + '%',
      ui.ButtonSet.OK
    );
  }
}

/**
 * Teste de executeWithTimeout
 */
function testarExecuteWithTimeout() {
  console.log('🧪 Testando executeWithTimeout...\n');
  
  // Teste com função válida
  const result1 = executeWithTimeout(
    function() {
      console.log('Executando operação...');
      Utilities.sleep(500);
      return 'Sucesso!';
    },
    'Operação de Teste'
  );
  
  console.log('Resultado:', result1);
  
  // Teste com função inválida
  const result2 = executeWithTimeout(null, 'Teste Inválido');
  console.log('Resultado (esperado null):', result2);
  
  console.log('\n✅ Testes de executeWithTimeout concluídos');
}

/**
 * Teste de splitLargeOperation
 */
function testarSplitLargeOperation() {
  console.log('🧪 Testando splitLargeOperation...\n');
  
  const items = [];
  for (let i = 1; i <= 20; i++) {
    items.push(i);
  }
  
  const result = splitLargeOperation(
    items,
    function(item, index) {
      console.log('Processando item ' + index + ': ' + item);
    },
    5
  );
  
  console.log('\nResultado:');
  console.log('Processados: ' + result.processed);
  console.log('Falhas: ' + result.failed);
  console.log('Completo: ' + result.completed);
  
  console.log('\n✅ Teste de splitLargeOperation concluído');
}

/**
 * Teste de performance
 */
function testarPerformance() {
  console.log('🧪 Testando Performance...\n');
  
  ExecutionManager.start('Teste de Performance');
  
  // Simula operações
  for (let i = 0; i < 10; i++) {
    ExecutionManager.execute(
      function() {
        Utilities.sleep(100);
        return 'OK';
      },
      'Operação ' + (i + 1),
      500
    );
  }
  
  const elapsed = ExecutionManager.getElapsedTime();
  const remaining = ExecutionManager.getRemainingTime();
  
  console.log('Tempo decorrido: ' + elapsed + 's');
  console.log('Tempo restante: ' + remaining + 's');
  console.log('Operações: ' + ExecutionManager.state.operationsCompleted);
  
  ExecutionManager.finish();
  
  console.log('\n✅ Teste de performance concluído');
}

/**
 * Demonstração completa
 */
function demonstrarExecutionManager() {
  const ui = getUiSafe();
  
  if (ui) {
    ui.alert(
      'Demonstração ExecutionManager',
      'Esta demonstração vai:\n\n' +
      '1. Processar 50 items em lotes\n' +
      '2. Mostrar checkpoints\n' +
      '3. Exibir estatísticas\n\n' +
      'Tempo estimado: 10 segundos',
      ui.ButtonSet.OK
    );
  }
  
  ExecutionManager.start('Demonstração Completa');
  
  const items = [];
  for (let i = 1; i <= 50; i++) {
    items.push(i);
  }
  
  console.log('📦 Processando 50 items em lotes de 10...\n');
  
  const result = ExecutionManager.processBatch(
    items,
    function(item, index) {
      // Simula processamento
      Utilities.sleep(50);
    },
    10
  );
  
  const elapsed = ExecutionManager.getElapsedTime();
  
  ExecutionManager.finish();
  
  const message = '✅ Demonstração Concluída!\n\n' +
    'Items processados: ' + result.processed + '\n' +
    'Falhas: ' + result.failed + '\n' +
    'Tempo total: ' + elapsed + 's\n' +
    'Operações: ' + ExecutionManager.state.operationsCompleted;
  
  console.log('\n' + message);
  
  if (ui) {
    ui.alert('Demonstração Concluída', message, ui.ButtonSet.OK);
  }
}
