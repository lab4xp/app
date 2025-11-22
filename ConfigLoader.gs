/**
 * ═══════════════════════════════════════════════════════════════════
 * CONFIG LOADER - Garantia de Carregamento
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Garante que CONFIG esteja sempre disponível, mesmo em ordem de
 * carregamento diferente.
 */

/**
 * Obtém CONFIG de forma segura
 * @return {Object} CONFIG ou objeto vazio
 */
function getCONFIG() {
  try {
    if (typeof CONFIG !== 'undefined') {
      return CONFIG;
    }
  } catch (e) {
    // CONFIG ainda não carregado
  }
  
  // Retorna objeto mínimo funcional
  return {
    SPREADSHEET_ID: getSpreadsheetIdFromProperties() || '1DomMU7g6etRO9G2CbCHgIxCvaUW-QxbQYyIstWkDKVY',
    DRIVE_FOLDER_ID: getDriveFolderIdFromProperties() || '1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx',
    VERSION: '3.0.0',
    APP_NAME: 'Lab4XP',
    LOG_LEVEL: 'INFO',
    USE_COLAB: true,
    COLAB_NOTEBOOK_URL: 'https://colab.research.google.com/drive/14BuPbr3W91ME0UzcNE7iUiNIwb74It4y'
  };
}

/**
 * Verifica se CONFIG está disponível
 * @return {boolean}
 */
function isCONFIGAvailable() {
  try {
    return typeof CONFIG !== 'undefined' && CONFIG !== null;
  } catch (e) {
    return false;
  }
}

/**
 * Aguarda CONFIG estar disponível (com timeout)
 * @param {number} maxWaitMs Tempo máximo de espera
 * @return {boolean} True se CONFIG ficou disponível
 */
function waitForCONFIG(maxWaitMs = 1000) {
  const startTime = Date.now();
  
  while (Date.now() - startTime < maxWaitMs) {
    if (isCONFIGAvailable()) {
      return true;
    }
    Utilities.sleep(50);
  }
  
  return false;
}
