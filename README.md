# 🚀 Lab4XP v3.0 - Sistema de Modelagem Cinética

[![Versão](https://img.shields.io/badge/versão-3.0.0-blue.svg)](CHANGELOG.md)
[![Status](https://img.shields.io/badge/status-estável-green.svg)]()
[![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-V8-yellow.svg)]()
[![Licença](https://img.shields.io/badge/licença-MIT-blue.svg)](LICENSE)

Sistema otimizado de análise de modelagem cinética para indústria têxtil, com controle de tempo de execução e criação modular de abas.

---

## ✨ Novidades v3.0

### 🎯 Principais Recursos

- ⏱️ **Controle de Tempo**: Margem de segurança de 5 minutos
- 🔄 **Retomada Automática**: Continua de onde parou
- 📦 **Criação Modular**: Por lotes ou completa
- 🧪 **Testes Integrados**: Validação automática
- 🚀 **Inicialização Automática**: Configura sozinho
- 📊 **Menu Otimizado**: Interface intuitiva

### 📈 Performance

| Operação | Tempo | Confiabilidade |
|----------|-------|----------------|
| Abas Prioritárias | 30s | 99% |
| Lote (5 abas) | 1 min | 99% |
| Completa (15 abas) | 2-3 min | 95% |

---

## 🚀 Início Rápido

### 1. Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/lab4xp.git
cd lab4xp

# Instale clasp
npm install -g @google/clasp

# Login no Google
clasp login

# Push para Apps Script
clasp push
```

### 2. Primeira Execução

1. Abra a planilha no Google Sheets
2. Menu aparece automaticamente: **🚀 Lab4XP v3.0**
3. Sistema se configura sozinho
4. Mensagem de boas-vindas é exibida

### 3. Criar Abas

**Opção 1 - Rápida (30s):**
```
Menu > ⭐ Criar Abas Prioritárias
```

**Opção 2 - Por Lotes (1 min cada):**
```
Menu > 📦 Criar por Lotes > Lote 1
Menu > 📦 Criar por Lotes > Lote 2
Menu > 📦 Criar por Lotes > Lote 3
```

**Opção 3 - Completa (2-3 min):**
```
Menu > 📊 Criar Estrutura Completa
```

---

## 📚 Documentação

### Guias Principais

- 📖 [Guia de Uso Rápido](GUIA_USO_RAPIDO.md) - Comece em 30 segundos
- ⚡ [Otimização de Tempo](OTIMIZACAO_TEMPO_EXECUCAO.md) - Detalhes técnicos
- 🔧 [Instruções de Deploy](INSTRUCOES_DEPLOY.md) - Passo a passo
- 📋 [Resumo de Correções](RESUMO_CORRECOES_FINAL.md) - O que foi corrigido
- 📝 [Changelog](CHANGELOG.md) - Histórico de versões

### Documentação Técnica

- [Frontend Guide](FRONTEND_COMPLETE_GUIDE.md)
- [Ativação Produção](ATIVACAO_PRODUCAO.md)
- [Resumo Ativação](RESUMO_ATIVACAO.md)

---

## 🎯 Estrutura do Projeto

```
lab4xp/
├── 📁 Core (Essencial)
│   ├── Config.gs                    # Configurações
│   ├── Logger.gs                    # Sistema de logs
│   ├── Utils.gs                     # Utilitários
│   ├── ExecutionManager.gs          # Controle de tempo ⭐ NOVO
│   └── Inicializacao.gs             # Auto-configuração ⭐ NOVO
│
├── 📁 Services (Serviços)
│   ├── SheetsService.gs             # Serviço de planilhas
│   ├── SheetsService_Optimized.gs   # Versão otimizada ⭐ NOVO
│   ├── GeminiService.gs             # Integração Gemini
│   └── MonitorService.gs            # Monitoramento
│
├── 📁 Tests (Testes)
│   ├── Testes.gs                    # Testes gerais
│   ├── ExecutionManager_Tests.gs    # Testes ExecutionManager ⭐ NOVO
│   └── TESTS.gs                     # Suite de testes
│
├── 📁 UI (Interface)
│   ├── UI_MAIN.html                 # Interface principal
│   ├── dashboard.html               # Dashboard
│   └── WEBAPP_*.html                # Web app
│
├── 📁 Docs (Documentação)
│   ├── README_v3.md                 # Este arquivo ⭐ NOVO
│   ├── GUIA_USO_RAPIDO.md          # Guia rápido ⭐ NOVO
│   ├── OTIMIZACAO_TEMPO_EXECUCAO.md # Otimização ⭐ NOVO
│   ├── INSTRUCOES_DEPLOY.md        # Deploy ⭐ NOVO
│   ├── RESUMO_CORRECOES_FINAL.md   # Correções ⭐ NOVO
│   └── CHANGELOG.md                 # Histórico ⭐ NOVO
│
└── 📁 Config
    ├── appsscript.json              # Configuração Apps Script
    ├── .clasp.json                  # Configuração Clasp
    └── .claspignore                 # Arquivos ignorados
```

---

## 🧪 Testes

### Executar Testes

**Via Menu:**
```
Menu > 🧪 Testes > Testar ExecutionManager
```

**Via Script Editor:**
```javascript
// Teste completo (8 testes)
testarExecutionManager()

// Demonstração interativa
demonstrarExecutionManager()

// Teste de performance
testarPerformance()

// Validação do sistema
validarSistemaCompleto()
```

### Resultados Esperados

```
✅ Teste 1: Start/Finish OK
✅ Teste 2: hasTime OK
✅ Teste 3: getElapsedTime OK
✅ Teste 4: execute OK
✅ Teste 5: Validação de função OK
✅ Teste 6: processBatch OK
✅ Teste 7: checkpoint OK
✅ Teste 8: saveState/loadState OK

📊 Taxa de sucesso: 100%
```

---

## ⚙️ Configuração

### Propriedades do Script

O sistema configura automaticamente, mas você pode ajustar:

```javascript
// Script Properties
SPREADSHEET_ID: "ID da planilha"
DRIVE_FOLDER_ID: "ID da pasta Drive"
LOG_LEVEL: "INFO"
MAX_EXECUTION_TIME: "300000" // 5 minutos
SISTEMA_INICIALIZADO: "true"
VERSAO: "3.0.0"
```

### Ajustar Margem de Tempo

```javascript
// Em ExecutionManager.gs, linha 23:
MAX_EXECUTION_TIME: 300000  // 5 minutos (padrão)

// Opções:
// 270000 = 4.5 minutos (mais seguro)
// 300000 = 5 minutos (recomendado)
// 330000 = 5.5 minutos (arriscado)
```

---

## 🎯 Casos de Uso

### 1. Demonstração Rápida
```javascript
criarAbasPrioritarias()  // 30 segundos
```
**Resultado:** 4 análises de alto impacto

### 2. Desenvolvimento
```javascript
criarAbasLote1()  // Testa abas 01-05
```
**Resultado:** 5 abas em 1 minuto

### 3. Produção
```javascript
criarEstruturaCompletaOtimizada()
```
**Resultado:** 15 abas em 2-3 minutos

### 4. Recuperação
```javascript
retomarCriacaoEstrutura()
```
**Resultado:** Continua de onde parou

---

## 🔧 Manutenção

### Validar Sistema
```javascript
validarSistemaCompleto()
```

### Reinstalar
```javascript
reinstalarSistema()
```

### Ver Informações
```javascript
mostrarInfoSistema()
```

### Limpar Estado
```javascript
ExecutionManager.clearState()
```

---

## 📊 Análises Disponíveis

### Prioritárias (Alto Impacto)

1. **06 - Motivos de Devolução** 
   - Impacto: R$ 700.000/ano
   - Problema: 18% de devoluções por fit

2. **11 - Eficiência Industrial**
   - Impacto: R$ 120.000/ano
   - Problema: 15% de desperdício no corte

3. **12 - NPS por Material**
   - Impacto: R$ 500.000/ano
   - Problema: NPS médio de 45

4. **14 - Nicho de Mercado**
   - Impacto: R$ 1.200.000/ano
   - Oportunidade: Moda Plus Size

### Completas (15 Análises)

1. Conforto Sensorial
2. Espessura por Clima
3. Fatores de Decisão
4. Preferência de Corte
5. Distribuição de Preço
6. Motivos de Devolução ⭐
7. Perfil Ergonômico - Blusa
8. Perfil Ergonômico - Calça
9. Amplitude de Movimento
10. Conforto vs Movimento
11. Eficiência Industrial ⭐
12. NPS por Material ⭐
13. Tendências Geracionais
14. Nicho de Mercado ⭐
15. Adoção de Inovação

---

## 🐛 Troubleshooting

### Problema: Timeout
**Solução:** Use criação por lotes
```javascript
criarAbasLote1()
criarAbasLote2()
criarAbasLote3()
```

### Problema: Menu não aparece
**Solução:** Recarregue (F5) ou execute
```javascript
criarMenuOtimizado()
```

### Problema: Criação interrompida
**Solução:** Retome a execução
```javascript
retomarCriacaoEstrutura()
```

### Problema: Erros de validação
**Solução:** Reinstale o sistema
```javascript
reinstalarSistema()
```

---

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

---

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👥 Equipe

- **Lab4XP Team** - Desenvolvimento e Manutenção
- **Comunidade** - Testes e Feedback

---

## 📞 Suporte

- 📧 Email: lab4xp@gmail.com
- 📚 Documentação: [Guias](GUIA_USO_RAPIDO.md)
- 🐛 Issues: [GitHub Issues](https://github.com/seu-usuario/lab4xp/issues)

---

## 🎓 Recursos Adicionais

- [Google Apps Script Docs](https://developers.google.com/apps-script)
- [Google Sheets API](https://developers.google.com/sheets/api)
- [Clasp Documentation](https://github.com/google/clasp)

---

## ⭐ Agradecimentos

Obrigado a todos que contribuíram para este projeto!

---

**Versão:** 3.0.0  
**Status:** 🟢 Estável  
**Última Atualização:** 20/11/2024  
**Compatibilidade:** Google Apps Script Gratuito (6 min)
