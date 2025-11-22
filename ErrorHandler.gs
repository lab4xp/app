/**
 * Sistema de Tratamento de Erros Centralizado
 */

class ErrorHandlerService {
  constructor() {
    this.errorTypes = {
      VALIDATION: 'ValidationError',
      NOT_FOUND: 'NotFoundError',
      PERMISSION: 'PermissionError',
      QUOTA: 'QuotaError',
      NETWORK: 'NetworkError',
      INTERNAL: 'InternalError'
    };
  }

  /**
   * Cria um erro customizado
   */
  createError(type, message, details = {}) {
    const error = new Error(message);
    error.name = type;
    error.details = details;
    error.timestamp = new Date().toISOString();
    return error;
  }

  /**
   * Trata um erro de forma centralizada
   */
  handleError(error, context = {}) {
    const errorInfo = {
      name: error.name || 'Error',
      message: error.message || 'Unknown error',
      stack: error.stack,
      details: error.details || {},
      context: context,
      timestamp: new Date().toISOString(),
      user: Session.getActiveUser().getEmail()
    };

    // Log do erro
    AppLogger.error(errorInfo.message, errorInfo);

    // Notifica admin em caso de erro crítico
    if (this.isCriticalError(error)) {
      this.notifyAdmin(errorInfo);
    }

    // Retorna resposta formatada
    return this.formatErrorResponse(errorInfo);
  }

  /**
   * Verifica se é um erro crítico
   */
  isCriticalError(error) {
    const criticalTypes = [
      this.errorTypes.INTERNAL,
      this.errorTypes.QUOTA,
      this.errorTypes.PERMISSION
    ];
    
    return criticalTypes.includes(error.name) || 
           error.message.toLowerCase().includes('critical');
  }

  /**
   * Notifica o administrador
   */
  notifyAdmin(errorInfo) {
    try {
      const config = Config.getEnvironmentConfig();
      const adminEmail = config.configs.ADMIN_EMAIL;
      
      if (!adminEmail || config.isDevelopment) {
        return; // Não envia em desenvolvimento
      }

      const subject = `🚨 Erro Crítico - ${config.environment.toUpperCase()}`;
      const body = `
        Erro Crítico Detectado
        =====================
        
        Tipo: ${errorInfo.name}
        Mensagem: ${errorInfo.message}
        Usuário: ${errorInfo.user}
        Timestamp: ${errorInfo.timestamp}
        
        Contexto:
        ${JSON.stringify(errorInfo.context, null, 2)}
        
        Detalhes:
        ${JSON.stringify(errorInfo.details, null, 2)}
        
        Stack Trace:
        ${errorInfo.stack}
      `;

      MailApp.sendEmail({
        to: adminEmail,
        subject: subject,
        body: body
      });

      AppLogger.info('📧 Notificação de erro enviada ao admin');
    } catch (error) {
      AppLogger.error('Falha ao notificar admin', { error: error.toString() });
    }
  }

  /**
   * Formata resposta de erro
   */
  formatErrorResponse(errorInfo) {
    const config = Config.getEnvironmentConfig();
    
    // Em produção, esconde detalhes sensíveis
    if (config.isProduction) {
      return {
        error: true,
        message: 'An error occurred. Please contact support.',
        errorId: errorInfo.timestamp,
        type: errorInfo.name
      };
    }

    // Em desenvolvimento, mostra tudo
    return {
      error: true,
      message: errorInfo.message,
      type: errorInfo.name,
      details: errorInfo.details,
      stack: errorInfo.stack,
      timestamp: errorInfo.timestamp
    };
  }

  /**
   * Wrapper para executar funções com tratamento de erro
   */
  tryExecute(fn, context = {}) {
    try {
      const result = fn();
      return {
        success: true,
        data: result
      };
    } catch (error) {
      return {
        success: false,
        error: this.handleError(error, context)
      };
    }
  }

  /**
   * Wrapper async
   */
  async tryExecuteAsync(fn, context = {}) {
    try {
      const result = await fn();
      return {
        success: true,
        data: result
      };
    } catch (error) {
      return {
        success: false,
        error: this.handleError(error, context)
      };
    }
  }
}

// Instância global
const ErrorHandler = new ErrorHandlerService();

/**
 * Funções helper globais
 */
function createValidationError(message, details) {
  return ErrorHandler.createError(ErrorHandler.errorTypes.VALIDATION, message, details);
}

function createNotFoundError(resource) {
  return ErrorHandler.createError(
    ErrorHandler.errorTypes.NOT_FOUND,
    `${resource} not found`
  );
}

function createPermissionError(action) {
  return ErrorHandler.createError(
    ErrorHandler.errorTypes.PERMISSION,
    `Permission denied for: ${action}`
  );
}

function handleError(error, context) {
  return ErrorHandler.handleError(error, context);
}

function safeExecute(fn, context) {
  return ErrorHandler.tryExecute(fn, context);
}
