/**
 * Sistema de Health Check e Monitoramento
 */

class HealthCheckService {
  constructor() {
    this.checks = [];
  }

  /**
   * Executa todos os health checks
   */
  runHealthCheck() {
    const startTime = new Date();
    const results = {
      status: 'healthy',
      timestamp: startTime.toISOString(),
      checks: {},
      summary: {
        total: 0,
        passed: 0,
        failed: 0
      }
    };

    // Check 1: Configuração
    results.checks.configuration = this.checkConfiguration();

    // Check 2: Planilha/Database
    results.checks.database = this.checkDatabase();

    // Check 3: Quotas do Google
    results.checks.quotas = this.checkQuotas();

    // Check 4: Permissões
    results.checks.permissions = this.checkPermissions();

    // Check 5: Logs
    results.checks.logging = this.checkLogging();

    // Calcula resumo
    Object.values(results.checks).forEach(check => {
      results.summary.total++;
      if (check.status === 'ok') {
        results.summary.passed++;
      } else {
        results.summary.failed++;
      }
    });

    // Define status geral
    if (results.summary.failed > 0) {
      results.status = 'unhealthy';
    }

    results.duration = new Date() - startTime;

    AppLogger.info('🏥 Health check executado', results.summary);

    return results;
  }

  /**
   * Verifica configuração
   */
  checkConfiguration() {
    try {
      const props = PropertiesService.getScriptProperties();
      const spreadsheetId = props.getProperty('SPREADSHEET_ID');
      const driveFolderId = props.getProperty('DRIVE_FOLDER_ID');
      const geminiApiKey = props.getProperty('GEMINI_API_KEY');
      
      const missing = [];
      if (!spreadsheetId) missing.push('SPREADSHEET_ID');
      if (!driveFolderId) missing.push('DRIVE_FOLDER_ID');
      if (!geminiApiKey) missing.push('GEMINI_API_KEY');
      
      if (missing.length > 0) {
        return {
          status: 'error',
          message: 'Configurações faltando: ' + missing.join(', ')
        };
      }
      
      return {
        status: 'ok',
        message: 'Configuração válida',
        configured: ['SPREADSHEET_ID', 'DRIVE_FOLDER_ID', 'GEMINI_API_KEY']
      };
    } catch (error) {
      return {
        status: 'error',
        message: 'Configuração inválida',
        error: error.message
      };
    }
  }

  /**
   * Verifica acesso ao banco de dados (planilha)
   */
  checkDatabase() {
    try {
      const props = PropertiesService.getScriptProperties();
      const spreadsheetId = props.getProperty('SPREADSHEET_ID');
      
      if (!spreadsheetId) {
        return {
          status: 'warn',
          message: 'SPREADSHEET_ID não configurado'
        };
      }

      const ss = SpreadsheetApp.openById(spreadsheetId);
      const name = ss.getName();
      const numSheets = ss.getSheets().length;
      
      return {
        status: 'ok',
        message: 'Conexão com planilha OK',
        spreadsheet: name,
        sheets: numSheets,
        responseTime: '< 100ms'
      };
    } catch (error) {
      return {
        status: 'error',
        message: 'Erro ao acessar planilha',
        error: error.message
      };
    }
  }

  /**
   * Verifica quotas do Google Apps Script
   */
  checkQuotas() {
    try {
      const quotaRemaining = {
        emailQuota: MailApp.getRemainingDailyQuota(),
        urlFetchQuota: 'N/A', // Não há API direta
        driveQuota: 'N/A'
      };

      const emailStatus = quotaRemaining.emailQuota > 50 ? 'ok' : 'warn';

      return {
        status: emailStatus,
        message: 'Quotas verificadas',
        quotas: quotaRemaining
      };
    } catch (error) {
      return {
        status: 'error',
        message: 'Erro ao verificar quotas',
        error: error.message
      };
    }
  }

  /**
   * Verifica permissões
   */
  checkPermissions() {
    try {
      const user = Session.getActiveUser().getEmail();
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const canEdit = ss.getEditors().some(editor => editor.getEmail() === user);

      return {
        status: 'ok',
        message: 'Permissões verificadas',
        user: user,
        canEdit: canEdit
      };
    } catch (error) {
      return {
        status: 'error',
        message: 'Erro ao verificar permissões',
        error: error.message
      };
    }
  }

  /**
   * Verifica sistema de logging
   */
  checkLogging() {
    try {
      const sheet = AppLogger.getLogSheet();
      const lastRow = sheet.getLastRow();

      return {
        status: 'ok',
        message: 'Sistema de log funcionando',
        totalLogs: lastRow - 1
      };
    } catch (error) {
      return {
        status: 'error',
        message: 'Erro no sistema de log',
        error: error.message
      };
    }
  }

  /**
   * Liveness check simples
   */
  livenessCheck() {
    return {
      status: 'alive',
      timestamp: new Date().toISOString(),
      uptime: Session.getTemporaryActiveUserKey() ? 'active' : 'inactive'
    };
  }

  /**
   * Readiness check
   */
  readinessCheck() {
    try {
      const props = PropertiesService.getScriptProperties();
      const required = ['SPREADSHEET_ID', 'DRIVE_FOLDER_ID', 'GEMINI_API_KEY'];
      const missing = required.filter(key => !props.getProperty(key));
      
      if (missing.length > 0) {
        return {
          status: 'not_ready',
          timestamp: new Date().toISOString(),
          reason: 'Configurações faltando: ' + missing.join(', ')
        };
      }
      
      return {
        status: 'ready',
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        status: 'not_ready',
        timestamp: new Date().toISOString(),
        reason: error.message
      };
    }
  }
}

// Instância global
const HealthCheck = new HealthCheckService();

/**
 * Funções de API
 */
function doHealthCheck() {
  return HealthCheck.runHealthCheck();
}

function doLivenessCheck() {
  return HealthCheck.livenessCheck();
}

function doReadinessCheck() {
  return HealthCheck.readinessCheck();
}

/**
 * Endpoint HTTP para health check
 * ⚠️ DESABILITADO - Usando WEBAPP_MAIN_UNIFIED.gs
 */
// function doGet(e) {
//   const path = e.parameter.path || 'health';
//   
//   let response;
//   switch (path) {
//     case 'liveness':
//       response = HealthCheck.livenessCheck();
//       break;
//     case 'readiness':
//       response = HealthCheck.readinessCheck();
//       break;
//     default:
//       response = HealthCheck.runHealthCheck();
//   }
// 
//   return ContentService
//     .createTextOutput(JSON.stringify(response, null, 2))
//     .setMimeType(ContentService.MimeType.JSON);
// }
