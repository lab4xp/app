/**
 * ═══════════════════════════════════════════════════════════════════
 * UTILITÁRIOS UNIFICADOS - Lab4XP
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Sistema completo de funções utilitárias com:
 * - Funções seguras (getUiSafe, alertSafe, etc.)
 * - Validadores (email, CPF, URL, números)
 * - Formatadores (moeda, data, percentual)
 * - Estatísticas (média, mediana, desvio padrão)
 * - Cache e performance
 * - Manipulação de arrays e objetos
 * 
 * @version 3.0.0
 * @author Lab4XP Team
 */

// ═══════════════════════════════════════════════════════════════════
// FUNÇÕES SEGURAS (Safe Functions)
// ═══════════════════════════════════════════════════════════════════

/**
 * Obtém a interface de usuário de forma segura
 * @return {GoogleAppsScript.Base.Ui|null} A instância da UI ou null
 */
function getUiSafe() {
  try {
    return SpreadsheetApp.getUi();
  } catch (e) {
    console.warn('UI não disponível neste contexto (possível execução automática/backend).');
    return null;
  }
}

/**
 * Exibe um alerta na UI ou loga no console
 * @param {string} title Título do alerta
 * @param {string} message Mensagem do alerta
 */
function alertSafe(title, message) {
  // Valida parâmetros
  if (!title) title = 'Alerta';
  if (!message) message = '';
  
  const ui = getUiSafe();
  if (ui) {
    ui.alert(title, message, ui.ButtonSet.OK);
  } else {
    console.log(`[ALERTA: ${title}] ${message}`);
  }
}

/**
 * Obtém a planilha ativa de forma segura
 * @return {GoogleAppsScript.Spreadsheet.Spreadsheet|null} A planilha ativa ou null
 */
function getActiveSpreadsheetSafe() {
  try {
    return SpreadsheetApp.getActiveSpreadsheet();
  } catch (e) {
    console.error('Erro crítico ao obter planilha ativa: ' + e.message);
    return null;
  }
}

// ═══════════════════════════════════════════════════════════════════
// OBJETO UTILS PRINCIPAL
// ═══════════════════════════════════════════════════════════════════

const Utils = {
  
  // ═══════════════════════════════════════════════════════════════════
  // VALIDAÇÃO
  // ═══════════════════════════════════════════════════════════════════
  
  /**
   * Valida se um valor é numérico e finito
   */
  isNumeric: function(n) {
    return !isNaN(parseFloat(n)) && isFinite(n);
  },
  
  /**
   * Valida email
   */
  validarEmail: function(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  },
  
  /**
   * Valida URL
   */
  validarURL: function(str) {
    return str && (str.startsWith('http://') || str.startsWith('https://'));
  },
  
  /**
   * Valida CPF (brasileiro)
   */
  validarCPF: function(cpf) {
    cpf = cpf.replace(/[^\d]/g, '');
    
    if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) {
      return false;
    }
    
    let soma = 0;
    for (let i = 0; i < 9; i++) {
      soma += parseInt(cpf.charAt(i)) * (10 - i);
    }
    let resto = 11 - (soma % 11);
    let digito1 = resto >= 10 ? 0 : resto;
    
    soma = 0;
    for (let i = 0; i < 10; i++) {
      soma += parseInt(cpf.charAt(i)) * (11 - i);
    }
    resto = 11 - (soma % 11);
    let digito2 = resto >= 10 ? 0 : resto;
    
    return parseInt(cpf.charAt(9)) === digito1 && parseInt(cpf.charAt(10)) === digito2;
  },
  
  // ═══════════════════════════════════════════════════════════════════
  // FORMATAÇÃO
  // ═══════════════════════════════════════════════════════════════════
  
  /**
   * Formata moeda em Real brasileiro
   */
  formatarMoeda: function(valor) {
    if (!this.isNumeric(valor)) return 'R$ 0,00';
    return Number(valor).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  },
  
  /**
   * Formata número com separadores
   */
  formatarNumero: function(numero, decimais = 2) {
    return Number(numero).toLocaleString('pt-BR', {
      minimumFractionDigits: decimais,
      maximumFractionDigits: decimais
    });
  },
  
  /**
   * Formata percentual
   */
  formatarPercentual: function(valor) {
    if (!this.isNumeric(valor)) return '0%';
    return parseFloat(valor).toFixed(1).replace('.', ',') + '%';
  },
  
  /**
   * Formata data em português
   */
  formatarData: function(data, formato = 'curto') {
    if (!data) return '';
    const d = data instanceof Date ? data : new Date(data);
    
    const opcoes = {
      'completo': { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      },
      'curto': { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit' 
      },
      'hora': { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
      }
    };
    
    return d.toLocaleString('pt-BR', opcoes[formato] || opcoes.curto);
  },
  
  /**
   * Formata data para padrão ISO 8601
   */
  formatDateISO: function(date = new Date()) {
    return date.toISOString();
  },
  
  /**
   * Formata JSON de forma legível
   */
  formatJSON: function(obj, indent = 2) {
    return JSON.stringify(obj, null, indent);
  },
  
  // ═══════════════════════════════════════════════════════════════════
  // ESTATÍSTICAS E CÁLCULOS
  // ═══════════════════════════════════════════════════════════════════
  
  /**
   * Calcula a média de um array de números
   */
  calculateMean: function(arr) {
    if (!arr || arr.length === 0) return 0;
    const sum = arr.reduce((a, b) => a + b, 0);
    return sum / arr.length;
  },
  
  /**
   * Calcula estatísticas completas de um array
   */
  calcularEstatisticas: function(numeros) {
    if (!Array.isArray(numeros) || numeros.length === 0) {
      return null;
    }
    
    const ordenados = [...numeros].sort((a, b) => a - b);
    const soma = numeros.reduce((a, b) => a + b, 0);
    const media = soma / numeros.length;
    
    // Mediana
    const meio = Math.floor(ordenados.length / 2);
    const mediana = ordenados.length % 2 === 0
      ? (ordenados[meio - 1] + ordenados[meio]) / 2
      : ordenados[meio];
    
    // Desvio padrão
    const variancia = numeros.reduce((acc, val) => acc + Math.pow(val - media, 2), 0) / numeros.length;
    const desvioPadrao = Math.sqrt(variancia);
    
    return {
      min: ordenados[0],
      max: ordenados[ordenados.length - 1],
      media: media,
      mediana: mediana,
      desvioPadrao: desvioPadrao,
      variancia: variancia,
      soma: soma,
      count: numeros.length
    };
  },
  
  /**
   * Calcula porcentagem
   */
  calcularPorcentagem: function(parte, total) {
    if (total === 0) return 0;
    return (parte / total) * 100;
  },
  
  // ═══════════════════════════════════════════════════════════════════
  // MANIPULAÇÃO DE STRINGS
  // ═══════════════════════════════════════════════════════════════════
  
  /**
   * Trunca texto com reticências
   */
  truncar: function(texto, tamanho = 100, sufixo = '...') {
    if (!texto || texto.length <= tamanho) return texto;
    if (tamanho <= sufixo.length) return texto.slice(0, tamanho);
    return texto.substring(0, tamanho - sufixo.length) + sufixo;
  },
  
  /**
   * Remove acentos de uma string
   */
  removerAcentos: function(str) {
    if (!str) return '';
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  },
  
  /**
   * Gera hash simples de uma string
   */
  generateHash: function(str) {
    let hash = 0;
    if (str.length === 0) return hash;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash).toString(36);
  },
  
  /**
   * Gera ID único
   */
  gerarID: function(prefixo = '') {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 9);
    return `${prefixo}${timestamp}${random}`;
  },
  
  // ═══════════════════════════════════════════════════════════════════
  // MANIPULAÇÃO DE ARRAYS
  // ═══════════════════════════════════════════════════════════════════
  
  /**
   * Remove duplicatas de um array
   */
  removerDuplicatas: function(arr) {
    return [...new Set(arr)];
  },
  
  /**
   * Agrupa array por propriedade
   */
  agruparPor: function(array, propriedade) {
    return array.reduce((grupos, item) => {
      const chave = item[propriedade];
      if (!grupos[chave]) {
        grupos[chave] = [];
      }
      grupos[chave].push(item);
      return grupos;
    }, {});
  },
  
  // ═══════════════════════════════════════════════════════════════════
  // MANIPULAÇÃO DE OBJETOS
  // ═══════════════════════════════════════════════════════════════════
  
  /**
   * Busca profunda em objeto
   */
  buscarProfundo: function(obj, caminho) {
    return caminho.split('.').reduce((atual, prop) => atual?.[prop], obj);
  },
  
  /**
   * Remove valores nulos/undefined de objeto
   */
  limparObjeto: function(obj) {
    return Object.entries(obj).reduce((limpo, [chave, valor]) => {
      if (valor !== null && valor !== undefined && valor !== '') {
        limpo[chave] = valor;
      }
      return limpo;
    }, {});
  },
  
  /**
   * Converte objeto para query string
   */
  objetoParaQuery: function(obj) {
    return Object.entries(obj)
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
      .join('&');
  },
  
  // ═══════════════════════════════════════════════════════════════════
  // PERFORMANCE E CACHE
  // ═══════════════════════════════════════════════════════════════════
  
  /**
   * Mede tempo de execução de uma função
   */
  medirTempo: function(fn, nome = 'Função') {
    const inicio = Date.now();
    const resultado = fn();
    const duracao = Date.now() - inicio;
    
    console.log(`⏱️ ${nome}: ${duracao}ms`);
    
    return {
      resultado: resultado,
      duracao: duracao
    };
  },
  
  /**
   * Retry com backoff exponencial
   */
  retryComBackoff: function(fn, maxTentativas = 3, delayInicial = 1000) {
    let tentativa = 0;
    let ultimoErro;
    
    while (tentativa < maxTentativas) {
      try {
        return fn();
      } catch (error) {
        tentativa++;
        ultimoErro = error;
        
        if (tentativa < maxTentativas) {
          const delay = delayInicial * Math.pow(2, tentativa - 1);
          console.log(`⚠️ Tentativa ${tentativa}/${maxTentativas} falhou. Aguardando ${delay}ms...`);
          Utilities.sleep(delay);
        }
      }
    }
    
    throw new Error(`Falha após ${maxTentativas} tentativas: ${ultimoErro.message}`);
  },
  
  /**
   * Pausa a execução (Sleep)
   */
  sleep: function(ms) {
    Utilities.sleep(ms);
  },
  
  /**
   * Salva dados em cache
   */
  salvarCache: function(chave, valor, ttlSegundos = 3600) {
    const cache = CacheService.getScriptCache();
    const dados = {
      valor: valor,
      expira: Date.now() + (ttlSegundos * 1000)
    };
    cache.put(chave, JSON.stringify(dados), ttlSegundos);
  },
  
  /**
   * Recupera dados do cache
   */
  recuperarCache: function(chave) {
    const cache = CacheService.getScriptCache();
    const dados = cache.get(chave);
    
    if (!dados) return null;
    
    try {
      const parsed = JSON.parse(dados);
      if (parsed.expira && parsed.expira < Date.now()) {
        cache.remove(chave);
        return null;
      }
      return parsed.valor;
    } catch (e) {
      return null;
    }
  },
  
  /**
   * Debounce (evita execuções múltiplas)
   */
  debounce: function(fn, delay = 1000) {
    let timeoutId;
    return function(...args) {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
  },
  
  // ═══════════════════════════════════════════════════════════════════
  // UTILITÁRIOS DE CONSOLE
  // ═══════════════════════════════════════════════════════════════════
  
  /**
   * Cria tabela ASCII para console
   */
  criarTabela: function(dados, colunas) {
    if (!Array.isArray(dados) || dados.length === 0) {
      return 'Sem dados';
    }
    
    const larguras = {};
    colunas.forEach(col => {
      larguras[col] = Math.max(
        col.length,
        ...dados.map(d => String(d[col] || '').length)
      );
    });
    
    // Cabeçalho
    let tabela = '\n';
    tabela += colunas.map(col => col.padEnd(larguras[col])).join(' | ') + '\n';
    tabela += colunas.map(col => '-'.repeat(larguras[col])).join('-+-') + '\n';
    
    // Linhas
    dados.forEach(linha => {
      tabela += colunas.map(col => 
        String(linha[col] || '').padEnd(larguras[col])
      ).join(' | ') + '\n';
    });
    
    return tabela;
  }
};


// ═══════════════════════════════════════════════════════════════════
// DATA VALIDATOR (Validação de Dados Científicos)
// ═══════════════════════════════════════════════════════════════════

const DataValidator = {
  /**
   * Valida estrutura de uma matriz de dados
   */
  validateMatrix: function(data, expectedCols) {
    if (!Array.isArray(data) || data.length === 0) {
      return { valid: false, error: 'Dados vazios ou inválidos' };
    }
    const invalidRows = data.filter(row => row.length !== expectedCols);
    if (invalidRows.length > 0) {
      return { 
        valid: false, 
        error: `Inconsistência dimensional: ${invalidRows.length} linhas possuem número incorreto de colunas.` 
      };
    }
    return { valid: true };
  },
  
  /**
   * Retorna o schema de validação para uma análise
   */
  getSchema: function(id) {
    const baseSchema = {
      minRows: 1,
      minCols: 2,
      requiredHeaders: true
    };
    
    const schemas = {
      '01': { ...baseSchema, minCols: 3, name: 'Conforto Sensorial' },
      '02': { ...baseSchema, minCols: 3, name: 'Espessura Clima' },
      '03': { ...baseSchema, minCols: 2, name: 'Fatores Decisão' },
      '04': { ...baseSchema, minCols: 3, name: 'Preferência Corte' },
      '05': { ...baseSchema, minCols: 3, name: 'Distribuição Preço' },
      '06': { ...baseSchema, minCols: 3, name: 'Motivos Devolução' },
      '07': { ...baseSchema, minCols: 3, name: 'Perfil Ergonômico Blusa' },
      '08': { ...baseSchema, minCols: 3, name: 'Perfil Ergonômico Calça' },
      '09': { ...baseSchema, minCols: 3, name: 'Amplitude Movimento' },
      '10': { ...baseSchema, minCols: 3, name: 'Conforto Movimento' },
      '11': { ...baseSchema, minCols: 4, name: 'Eficiência Industrial' },
      '12': { ...baseSchema, minCols: 3, name: 'NPS Material' },
      '13': { ...baseSchema, minCols: 4, name: 'Tendências Geracionais' },
      '14': { ...baseSchema, minCols: 3, name: 'Nicho Mercado' },
      '15': { ...baseSchema, minCols: 3, name: 'Adoção Inovação' }
    };
    
    return schemas[id] || baseSchema;
  },
  
  /**
   * Valida uma planilha completa
   */
  validateSheet: function(sheetName, schema) {
    try {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const sheet = ss.getSheetByName(sheetName);
      
      if (!sheet) {
        return {
          valid: false,
          errors: ['Aba não encontrada'],
          rowCount: 0
        };
      }
      
      const lastRow = sheet.getLastRow();
      const lastCol = sheet.getLastColumn();
      const errors = [];
      
      if (lastRow < schema.minRows + 1) {
        errors.push(`Mínimo de ${schema.minRows} linha(s) de dados necessária(s)`);
      }
      
      if (lastCol < schema.minCols) {
        errors.push(`Mínimo de ${schema.minCols} coluna(s) necessária(s)`);
      }
      
      if (lastRow <= 1) {
        errors.push('Nenhum dado encontrado (apenas cabeçalho)');
      }
      
      if (lastRow > 1 && lastCol > 0) {
        const dataRange = sheet.getRange(2, 1, Math.min(lastRow - 1, 100), lastCol);
        const values = dataRange.getValues();
        let emptyCount = 0;
        
        values.forEach((row, i) => {
          row.forEach((cell, j) => {
            if (cell === '' || cell === null || cell === undefined) {
              emptyCount++;
            }
          });
        });
        
        const totalCells = values.length * values[0].length;
        const emptyPercent = (emptyCount / totalCells) * 100;
        
        if (emptyPercent > 50) {
          errors.push(`${emptyPercent.toFixed(1)}% de células vazias (crítico)`);
        }
      }
      
      return {
        valid: errors.length === 0,
        errors: errors,
        rowCount: Math.max(0, lastRow - 1)
      };
      
    } catch (error) {
      return {
        valid: false,
        errors: ['Erro ao validar: ' + error.message],
        rowCount: 0
      };
    }
  }
};

// ═══════════════════════════════════════════════════════════════════
// ALIASES E COMPATIBILIDADE
// ═══════════════════════════════════════════════════════════════════

// Alias para compatibilidade com código antigo
const UtilsAvancado = Utils;

// Funções globais para compatibilidade
function validarEmail(email) {
  return Utils.validarEmail(email);
}

function validarURL(str) {
  return Utils.validarURL(str);
}

function validarNumero(n) {
  return Utils.isNumeric(n);
}

function formatarMoeda(valor) {
  return Utils.formatarMoeda(valor);
}

function formatarPercentual(valor) {
  return Utils.formatarPercentual(valor);
}

function formatarData(data) {
  return Utils.formatarData(data);
}

function removerDuplicatas(arr) {
  return Utils.removerDuplicatas(arr);
}

function truncarString(str, num) {
  return Utils.truncar(str, num);
}

function removerAcentos(str) {
  return Utils.removerAcentos(str);
}

function medirTempo(fn, nome) {
  return Utils.medirTempo(fn, nome);
}

function formatJSON(obj) {
  return Utils.formatJSON(obj);
}

function gerarID(prefixo) {
  return Utils.gerarID(prefixo);
}
