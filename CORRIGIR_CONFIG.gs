/**
 * 🔧 CORREÇÃO TEMPORÁRIA - CONFIG
 * 
 * Define CONFIG globalmente para evitar erros
 */

// Definir CONFIG global se não existir
if (typeof CONFIG === 'undefined') {
  var CONFIG = {
    USE_COLAB: true,
    COLAB_NOTEBOOK_URL: 'https://colab.research.google.com',
    SPREADSHEET_ID: '1DomMU7g6etRO9G2CbCHgIxCvaUW-QxbQYyIstWkDKVY',
    DRIVE_FOLDER_ID: '1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx',
    PRIORITY_ANALYSES: [6, 11, 12, 14]
  };
}

/**
 * Inicializar CONFIG
 */
function initConfig() {
  if (typeof CONFIG === 'undefined') {
    global.CONFIG = {
      USE_COLAB: true,
      COLAB_NOTEBOOK_URL: 'https://colab.research.google.com',
      SPREADSHEET_ID: '1DomMU7g6etRO9G2CbCHgIxCvaUW-QxbQYyIstWkDKVY',
      DRIVE_FOLDER_ID: '1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx',
      PRIORITY_ANALYSES: [6, 11, 12, 14]
    };
  }
  return CONFIG;
}
