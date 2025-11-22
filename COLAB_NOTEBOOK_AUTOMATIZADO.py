"""
═══════════════════════════════════════════════════════════════════
🚀 NOTEBOOK COLAB - TOTALMENTE AUTOMATIZADO
Sistema que lê configurações diretamente do Google Sheets
Sem copiar/colar código!
═══════════════════════════════════════════════════════════════════

ORDEM DAS CÉLULAS:
1. CÉLULA 1: Este arquivo (configuração automática)
2. CÉLULA 2: COLAB.py (análises principais)
3. CÉLULA 3: COLAB_CELULAS_INTERATIVAS.py (células opcionais)
4. CÉLULA 4: COLAB_SINCRONIZACAO.py (sincronização final)

═══════════════════════════════════════════════════════════════════
"""

# ═══════════════════════════════════════════════════════════════════
# CÉLULA 1: CONFIGURAÇÃO AUTOMÁTICA
# ═══════════════════════════════════════════════════════════════════

print("═"*80)
print("🚀 SISTEMA AUTOMATIZADO - MODELAGEM CINÉTICA")
print("═"*80)

import sys
import os
from datetime import datetime

# Detectar ambiente Colab
try:
    from google.colab import auth, drive
    import gspread
    from google.auth import default
    IN_COLAB = True
    print("✅ Ambiente: Google Colab")
except ImportError:
    IN_COLAB = False
    print("❌ Este notebook deve ser executado no Google Colab")
    sys.exit(1)

# ═══════════════════════════════════════════════════════════════════
# AUTENTICAÇÃO AUTOMÁTICA
# ═══════════════════════════════════════════════════════════════════

print("\n🔐 Autenticando...")
auth.authenticate_user()
print("✅ Autenticação concluída")

# Montar Google Drive
print("\n📁 Montando Google Drive...")
drive.mount('/content/drive', force_remount=True)
print("✅ Drive montado")

# ═══════════════════════════════════════════════════════════════════
# CONFIGURAÇÃO DO PROJETO
# ═══════════════════════════════════════════════════════════════════

# IDs do projeto (CONFIGURE AQUI UMA VEZ)
SPREADSHEET_ID = '1DomMU7g6etRO9G2CbCHgIxCvaUW-QxbQYyIstWkDKVY'
DRIVE_FOLDER_ID = '1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx'

# Diretórios
PROJECT_DIR = '/content/drive/MyDrive/ModelagemCinetica'
OUTPUT_DIR = os.path.join(PROJECT_DIR, 'outputs')
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.chdir(PROJECT_DIR)

print(f"\n📂 Diretório: {PROJECT_DIR}")
print(f"📊 Planilha: {SPREADSHEET_ID}")

# ═══════════════════════════════════════════════════════════════════
# CONECTAR AO GOOGLE SHEETS
# ═══════════════════════════════════════════════════════════════════

print("\n🔗 Conectando ao Google Sheets...")
creds, _ = default()

# Conectar com retry (mais robusto)
max_tentativas = 3
for tentativa in range(1, max_tentativas + 1):
    try:
        print(f"   Tentativa {tentativa}/{max_tentativas}...")
        gc = gspread.authorize(creds)
        sh = gc.open_by_key(SPREADSHEET_ID)
        print("   ✅ Conectado ao Sheets!")
        break
    except Exception as e:
        if tentativa == max_tentativas:
            print(f"   ❌ Erro após {max_tentativas} tentativas: {e}")
            print("   💡 Dica: Verifique se o SPREADSHEET_ID está correto")
            print("   💡 Dica: Verifique sua conexão com a internet")
            print("   💡 Continuando sem configuração do Sheets...")
            sh = None
            gc = None
            break
        else:
            print(f"   ⚠️  Falha, tentando novamente em 2s...")
            import time
            time.sleep(2)

# ═══════════════════════════════════════════════════════════════════
# LER CONFIGURAÇÃO AUTOMÁTICA DO SHEETS
# ═══════════════════════════════════════════════════════════════════

def carregar_configuracao_sheets():
    """
    Lê configuração diretamente da aba Controle_Celulas no Sheets
    """
    print("\n📋 Carregando configuração do Sheets...")
    
    # Se não conectou ao Sheets, usar padrão
    if sh is None:
        print("⚠️  Sheets não conectado, usando configuração padrão")
        return {
            'celula1': False,
            'celula2': False,
            'celula3': False,
            'celula4': False
        }
    
    try:
        # Tentar ler aba Controle_Celulas
        ws = sh.worksheet('Controle_Celulas')
        
        # Ler dados (linha 4 em diante, coluna C = checkboxes)
        dados = ws.get('A4:C7')
        
        if not dados or len(dados) < 4:
            print("⚠️  Aba Controle_Celulas não encontrada ou vazia")
            print("   Usando configuração padrão (todas desativadas)")
            return {
                'celula1': False,
                'celula2': False,
                'celula3': False,
                'celula4': False
            }
        
        # Extrair valores dos checkboxes
        config = {
            'celula1': dados[0][2] if len(dados[0]) > 2 else False,  # Interface Gradio
            'celula2': dados[1][2] if len(dados[1]) > 2 else False,  # Análise IA
            'celula3': dados[2][2] if len(dados[2]) > 2 else False,  # Relatório
            'celula4': dados[3][2] if len(dados[3]) > 2 else False   # Comparação
        }
        
        print("✅ Configuração carregada do Sheets:")
        print(f"   • Interface Gradio:    {'✅ ATIVA' if config['celula1'] else '❌ INATIVA'}")
        print(f"   • Análise com IA:      {'✅ ATIVA' if config['celula2'] else '❌ INATIVA'}")
        print(f"   • Relatório Executivo: {'✅ ATIVA' if config['celula3'] else '❌ INATIVA'}")
        print(f"   • Comparação:          {'✅ ATIVA' if config['celula4'] else '❌ INATIVA'}")
        
        return config
        
    except Exception as e:
        print(f"⚠️  Erro ao ler configuração: {e}")
        print("   Usando configuração padrão (todas desativadas)")
        return {
            'celula1': False,
            'celula2': False,
            'celula3': False,
            'celula4': False
        }

# Carregar configuração
CONFIG = carregar_configuracao_sheets()

# ═══════════════════════════════════════════════════════════════════
# DEFINIR FLAGS GLOBAIS
# ═══════════════════════════════════════════════════════════════════

# Estas variáveis serão usadas pelas células seguintes
EXECUTAR_INTERFACE_GRADIO = CONFIG['celula1']
EXECUTAR_ANALISE_IA = CONFIG['celula2']
EXECUTAR_RELATORIO_EXECUTIVO = CONFIG['celula3']
EXECUTAR_COMPARACAO = CONFIG['celula4']

# ═══════════════════════════════════════════════════════════════════
# INSTALAR DEPENDÊNCIAS (se necessário)
# ═══════════════════════════════════════════════════════════════════

if any([EXECUTAR_INTERFACE_GRADIO, EXECUTAR_ANALISE_IA, EXECUTAR_RELATORIO_EXECUTIVO, EXECUTAR_COMPARACAO]):
    print("\n📦 Instalando dependências para células opcionais...")
    os.system('pip install -q gradio google-generativeai pillow')
    print("✅ Dependências instaladas")

# ═══════════════════════════════════════════════════════════════════
# RESUMO DA CONFIGURAÇÃO
# ═══════════════════════════════════════════════════════════════════

celulas_ativas = sum([
    EXECUTAR_INTERFACE_GRADIO,
    EXECUTAR_ANALISE_IA,
    EXECUTAR_RELATORIO_EXECUTIVO,
    EXECUTAR_COMPARACAO
])

print("\n" + "═"*80)
print("📊 RESUMO DA CONFIGURAÇÃO")
print("═"*80)
print(f"✅ Células opcionais ativas: {celulas_ativas}/4")
print(f"📁 Outputs: {OUTPUT_DIR}")
print(f"☁️  Drive Folder: {DRIVE_FOLDER_ID}")
print("═"*80)

if celulas_ativas == 0:
    print("\n💡 DICA: Nenhuma célula opcional ativa")
    print("   Para ativar células:")
    print("   1. Abra o Google Sheets")
    print("   2. Menu → Controle Colab → Criar Aba de Controle")
    print("   3. Marque os checkboxes desejados")
    print("   4. Execute este notebook novamente")

print("\n🚀 Configuração completa! Continue para a próxima célula...")
print("═"*80)

# ═══════════════════════════════════════════════════════════════════
# VARIÁVEIS GLOBAIS DISPONÍVEIS PARA PRÓXIMAS CÉLULAS
# ═══════════════════════════════════════════════════════════════════

# Estas variáveis estarão disponíveis:
# - SPREADSHEET_ID
# - DRIVE_FOLDER_ID
# - PROJECT_DIR
# - OUTPUT_DIR
# - sh (objeto spreadsheet)
# - gc (cliente gspread)
# - creds (credenciais)
# - EXECUTAR_INTERFACE_GRADIO
# - EXECUTAR_ANALISE_IA
# - EXECUTAR_RELATORIO_EXECUTIVO
# - EXECUTAR_COMPARACAO

"""
═══════════════════════════════════════════════════════════════════
📝 PRÓXIMOS PASSOS:

1. Execute esta célula (CÉLULA 1) ✅
2. Execute CÉLULA 2: COLAB.py (análises principais)
3. Execute CÉLULA 3: COLAB_CELULAS_INTERATIVAS.py (células opcionais)
4. Execute CÉLULA 4: COLAB_SINCRONIZACAO.py (sincronização final)

═══════════════════════════════════════════════════════════════════
"""
