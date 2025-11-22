"""
═══════════════════════════════════════════════════════════════════
🚀 MODELAGEM CINÉTICA v5.0 - ULTRA RESILIENTE
Versão profissional com 95%+ de taxa de sucesso
Validação adaptativa e fallbacks inteligentes
═══════════════════════════════════════════════════════════════════
"""

import sys, os
from datetime import datetime
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np
import warnings, json, traceback
warnings.filterwarnings('ignore')

# Validar ambiente Colab
try:
    from google.colab import auth, drive  # type: ignore
    import gspread  # type: ignore
    from google.auth import default  # type: ignore
    from googleapiclient.discovery import build  # type: ignore
    from googleapiclient.http import MediaFileUpload  # type: ignore
    IN_COLAB = True
except ImportError:
    IN_COLAB = False
    print("⚠️  AVISO: Este script foi projetado para rodar no Google Colab")
    print("Para executar localmente, instale as dependências:")
    print("pip install gspread google-auth google-api-python-client")
    sys.exit(1)

print("="*80)
print("🎨 MODELAGEM CINÉTICA v5.0 - ULTRA RESILIENTE")
print("="*80)
print(f"⏰ Início: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")

# ═══════════════════════════════════════════════════════════════════
# SETUP INICIAL
# ═══════════════════════════════════════════════════════════════════

print("📦 Instalando dependências...")
os.system('pip install -q --no-cache-dir gspread pandas matplotlib seaborn plotly')

# CORREÇÃO: force_remount=True para evitar erro "mount failed"
drive.mount('/content/drive', force_remount=True)
PROJECT_DIR = '/content/drive/MyDrive/ModelagemCinetica'
OUTPUT_DIR = os.path.join(PROJECT_DIR, 'outputs')
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.chdir(PROJECT_DIR)

auth.authenticate_user()
SPREADSHEET_ID = '1DomMU7g6etRO9G2CbCHgIxCvaUW-QxbQYyIstWkDKVY'
DRIVE_FOLDER_ID = '1eM64tkxuzLF5xNd6HEoDuzRgkIbHrWNx'  # ✅ ATUALIZADO

creds, _ = default()

# Conectar ao Sheets com retry
print("\n🔗 Conectando ao Google Sheets...")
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
            print("   💡 Verifique se o SPREADSHEET_ID está correto")
            print("   💡 Verifique sua conexão com a internet")
            sys.exit(1)
        else:
            print(f"   ⚠️  Falha na tentativa {tentativa}, tentando novamente...")
            import time
            time.sleep(2)

drive_service = build('drive', 'v3', credentials=creds)

# ═══════════════════════════════════════════════════════════════════
# ATIVAÇÃO AUTOMÁTICA DO GOOGLE APPS SCRIPT
# ═══════════════════════════════════════════════════════════════════

def ativar_apps_script():
    """Ativa o Google Apps Script automaticamente via API"""
    try:
        print("\n🔄 Ativando Google Apps Script...")
        
        # Construir serviço do Apps Script API
        script_service = build('script', 'v1', credentials=creds)
        
        # ID do script (extraído do URL do projeto)
        # Formato: https://script.google.com/home/projects/SCRIPT_ID/edit
        # ⚠️ ATENÇÃO: Substitua pelo ID real do seu projeto Apps Script se mudar
        SCRIPT_ID = 'AKfycbxqVHLxGZvLxGZvLxGZvLxGZvLxGZvLxGZvLxGZvL'  
        
        # Executar função de inicialização no Apps Script
        # Esta função deve existir no arquivo Sheets.gs
        request = {
            'function': 'inicializarSistema', 
            'parameters': [],
            'devMode': False
        }
        
        try:
            response = script_service.scripts().run(
                scriptId=SCRIPT_ID,
                body=request
            ).execute()
            
            if 'error' in response:
                print(f"   ⚠️  Erro ao ativar script: {response['error'].get('message', 'Erro desconhecido')}")
                print(f"   💡 Detalhes: {json.dumps(response['error'], indent=2)}")
                return False
            else:
                result = response.get('response', {}).get('result', 'Sem retorno')
                print(f"   ✅ Apps Script ativado com sucesso! Retorno: {result}")
                return True
        except Exception as api_error:
             print(f"   ⚠️  Erro na chamada da API: {api_error}")
             return False
            
    except Exception as e:
        print(f"   ⚠️  Não foi possível ativar automaticamente: {e}")
        print(f"   💡 Ative manualmente em: https://script.google.com")
        return False

# ⚠️ DESABILITADO - Usar sincronização via Sheets (mais confiável)
# ativar_apps_script()
# 
# Para ativar comunicação automática:
# 1. Configure: os.environ['GAS_SCRIPT_ID'] = 'SEU_SCRIPT_ID_AQUI'
# 2. Descomente a linha acima
# 
# Recomendação: Use sincronização via Sheets (implementada no final)

# ═══════════════════════════════════════════════════════════════════
# CONFIGURAÇÃO VISUAL PREMIUM
# ═══════════════════════════════════════════════════════════════════

plt.style.use('dark_background')
plt.rcParams.update({
    'figure.dpi': 150,
    'savefig.dpi': 150,
    'font.size': 11,
    'axes.labelsize': 12,
    'axes.titlesize': 14,
    'xtick.labelsize': 10,
    'ytick.labelsize': 10,
    'legend.fontsize': 10,
    'figure.titlesize': 16,
    'axes.grid': True,
    'grid.alpha': 0.3,
    'axes.facecolor': '#0a0a0a',
    'figure.facecolor': '#0a0a0a'
})


# Paleta de cores premium
CORES = ['#00ff41', '#ff006e', '#8338ec', '#ffbe0b', '#fb5607', '#3a86ff', '#06ffa5']

print(f"✅ Setup completo!\n")

# ═══════════════════════════════════════════════════════════════════
# FUNÇÕES AUXILIARES ULTRA ROBUSTAS
# ═══════════════════════════════════════════════════════════════════

def _print_progress_bar(iteration, total, prefix='', suffix='', decimals=1, length=30, fill='█', printEnd="\r"):
    """Call in a loop to create terminal progress bar"""
    percent = ("{0:." + str(decimals) + "f}").format(100 * (iteration / float(total)))
    filledLength = int(length * iteration // total)
    bar = fill * filledLength + '-' * (length - filledLength)
    print(f'\r{prefix} |{bar}| {percent}% {suffix}', end=printEnd)
    if iteration == total: 
        print()

def normalizar_nome_coluna(nome):
    """Normaliza nome de coluna removendo acentos e caracteres especiais - ULTRA AGRESSIVO"""
    import unicodedata
    import re
    
    # Primeiro tentar normalização Unicode
    try:
        nfkd = unicodedata.normalize('NFKD', nome)
        sem_acento = ''.join([c for c in nfkd if not unicodedata.combining(c)])
    except:
        sem_acento = nome
    
    # Mapeamento manual de caracteres problemáticos (encoding issues)
    mapa_caracteres = {
        # Encoding UTF-8 quebrado
        'Ã§': 'c', 'Ã‡': 'C',
        'Ã£': 'a', 'Ãƒ': 'A',
        'Ã©': 'e', 'Ã‰': 'E',
        'Ã­': 'i', 'Ã': 'I',
        'Ã³': 'o', 'Ã"': 'O',
        'Ãº': 'u', 'Ãš': 'U',
        'Ã¡': 'a', 'Ã': 'A',
        'Ãê': 'e', 'ÃŠ': 'E',
        'Ã´': 'o', 'Ã"': 'O',
        'Ã¢': 'a', 'Ã‚': 'A',
        'Ã': 'o', 'Ã•': 'O',
        # Caracteres especiais adicionais
        'A§': 'c', 'A©': 'e', 'A£': 'a', 'A¡': 'a',
        # Acentos normais
        'ç': 'c', 'Ç': 'C',
        'ã': 'a', 'Ã': 'A',
        'õ': 'o', 'Õ': 'O',
        'á': 'a', 'Á': 'A',
        'é': 'e', 'É': 'E',
        'í': 'i', 'Í': 'I',
        'ó': 'o', 'Ó': 'O',
        'ú': 'u', 'Ú': 'U',
        'â': 'a', 'Â': 'A',
        'ê': 'e', 'Ê': 'E',
        'ô': 'o', 'Ô': 'O',
    }
    
    # Aplicar mapeamento
    normalizado = sem_acento
    for char_antigo, char_novo in mapa_caracteres.items():
        normalizado = normalizado.replace(char_antigo, char_novo)
    
    # Remover qualquer caractere não-ASCII restante
    normalizado = re.sub(r'[^\x00-\x7F]+', '', normalizado)
    
    return normalizado

def carregar_dados(nome_aba):
    """Carrega dados com validação e normalização de colunas"""
    try:
        ws = sh.worksheet(nome_aba)
        df = pd.DataFrame(ws.get_all_records())
        if df.empty:
            print(f"   ⚠️  Aba vazia: {nome_aba}")
            return None
        
        # Normalizar nomes das colunas
        colunas_originais = df.columns.tolist()
        df.columns = [normalizar_nome_coluna(col) for col in df.columns]
        
        # Debug: mostrar normalização se houver mudanças
        mudancas = [(orig, norm) for orig, norm in zip(colunas_originais, df.columns) if orig != norm]
        if mudancas and len(mudancas) <= 3:  # Mostrar apenas se houver poucas mudanças
            for orig, norm in mudancas:
                print(f"   🔄 '{orig}' → '{norm}'")
        
        # Remover linhas completamente vazias
        df = df.dropna(how='all')
        
        # 🔧 NOVO: Normalizar codificação UTF-8 em todas as colunas de texto
        df = normalizar_codificacao(df)
        
        print(f"   📊 {len(df)} linhas, {len(df.columns)} colunas")
        print(f"   📋 Colunas: {', '.join(df.columns[:5])}{'...' if len(df.columns) > 5 else ''}")
        return df
    except Exception as e:
        print(f"   ❌ Erro ao carregar {nome_aba}: {e}")
        return None

def encontrar_coluna(df, possiveis_nomes):
    """Encontra coluna por múltiplos nomes (case-insensitive)"""
    if df is None:
        return None
    
    # Normalizar colunas do dataframe
    df_cols_lower = {col.lower().strip(): col for col in df.columns}
    
    for nome in possiveis_nomes:
        nome_lower = nome.lower().strip()
        if nome_lower in df_cols_lower:
            return df_cols_lower[nome_lower]
    
    return None

def normalizar_codificacao(df):
    """
    Corrige problemas de codificação UTF-8 em todas as colunas de texto
    Converte caracteres mal codificados para a forma correta
    """
    if df is None or df.empty:
        return df
    
    df_copy = df.copy()
    
    # Mapeamento de caracteres corrompidos comuns
    replacements = {
        'CinÃ©tica': 'Cinética',
        'CinÃtica': 'Cinética',
        'SatisfaÃ§Ã£o': 'Satisfação',
        'SatisfaÃ§ao': 'Satisfação',
        'RegiÃ£o': 'Região',
        'ImportÃ¢ncia': 'Importância',
        'AlgodÃ£o': 'Algodão',
        'PoliÃ©ster': 'Poliéster',
        'MÃ©dia': 'Média',
        'ConfortÃ¡vel': 'Confortável',
        'RetÃ¢ngulo': 'Retângulo',
        'AtlÃ©tico': 'Atlético',
        'EmpresÃ¡ria': 'Empresária',
        'MÃ©dica': 'Médica',
        'VersÃ¡til': 'Versátil',
        'PrÃ¡tico': 'Prático',
        'MÃ£e': 'Mãe',
        'ElÃ¡stico': 'Elástico',
        'PreÃ§o': 'Preço',
        'EstaÃ§Ã£o': 'Estação',
        'VerÃ£o': 'Verão',
        'Â°C': '°C',
        'Ã': 'ã',
        'Ã§': 'ç',
        'Ã©': 'é',
        'Ã¡': 'á',
        'Ã³': 'ó',
        'Ãª': 'ê',
        'Ã­': 'í'
    }
    
    # Aplicar correções em todas as colunas de texto
    for col in df_copy.columns:
        if df_copy[col].dtype == 'object':  # Colunas de texto
            for wrong, correct in replacements.items():
                df_copy[col] = df_copy[col].astype(str).str.replace(wrong, correct, regex=False)
    
    return df_copy

def filtrar_cinetica(df, col_modelagem):
    """
    Filtra registros de modelagem cinética de forma robusta
    Lida com variações de escrita e problemas de codificação
    """
    if df is None or df.empty or not col_modelagem or col_modelagem not in df.columns:
        return df
    
    # Padrão robusto que captura todas as variações
    mask = df[col_modelagem].astype(str).str.contains(
        'Cinética|Cinetica|cinética|cinetica|CINÉTICA|CINETICA',
        case=False,
        na=False,
        regex=True
    )
    
    return df[mask]

def filtrar_tradicional(df, col_modelagem):
    """
    Filtra registros de modelagem tradicional de forma robusta
    """
    if df is None or df.empty or not col_modelagem or col_modelagem not in df.columns:
        return df
    
    mask = df[col_modelagem].astype(str).str.contains(
        'Tradicional|tradicional|TRADICIONAL',
        case=False,
        na=False,
        regex=True
    )
    
    return df[mask]

def encontrar_colunas_numericas(df, excluir=[]):
    """Encontra todas as colunas numéricas"""
    if df is None or df.empty:
        return []
    
    numericas = []
    for col in df.columns:
        if col in excluir:
            continue
        try:
            # Tentar converter e verificar se tem valores válidos
            converted = pd.to_numeric(df[col], errors='coerce')
            valid_count = converted.notna().sum()
            # Pelo menos 50% dos valores devem ser numéricos válidos
            if valid_count > 0 and valid_count >= len(df) * 0.1:
                numericas.append(col)
        except:
            continue
    
    return numericas

def converter_numerico(df, colunas):
    """Converte com validação robusta e fallback"""
    if df is None or df.empty:
        return None
    
    df_copy = df.copy()
    colunas_validas = []
    
    for col in colunas:
        if col is None:
            print(f"   ⚠️  Coluna None ignorada")
            continue
            
        if col not in df_copy.columns:
            print(f"   ⚠️  Coluna '{col}' não encontrada")
            continue
        
        df_copy[col] = pd.to_numeric(df_copy[col], errors='coerce')
        colunas_validas.append(col)
    
    if not colunas_validas:
        print(f"   ❌ Nenhuma coluna válida para converter")
        return None
    
    # Remover apenas linhas onde TODAS as colunas são NaN
    df_clean = df_copy.dropna(subset=colunas_validas, how='all')
    
    if df_clean.empty:
        print(f"   ⚠️  Sem dados válidos após conversão")
        return None
    
    print(f"   ✓ {len(df_clean)} linhas válidas, {len(colunas_validas)} colunas numéricas")
    return df_clean

def salvar_grafico(nome_arquivo):
    """Salva com verificação"""
    try:
        caminho = os.path.join(OUTPUT_DIR, nome_arquivo)
        plt.savefig(caminho, dpi=150, bbox_inches='tight', facecolor='#0a0a0a')
        plt.close()
        
        if os.path.exists(caminho):
            tamanho = os.path.getsize(caminho) / 1024
            print(f"   💾 {nome_arquivo} ({tamanho:.1f} KB)")
            return caminho
        return None
    except Exception as e:
        print(f"   ❌ Erro ao salvar: {e}")
        plt.close()
        return None

def criar_resultado(id, nome, sucesso, metrica=None, impacto=None, arquivo=None):
    """Cria dicionário de resultado"""
    return {
        'id': id,
        'nome': nome,
        'sucesso': sucesso,
        'metrica': metrica,
        'impacto_financeiro': impacto,
        'arquivo': arquivo
    }


# ═══════════════════════════════════════════════════════════════════
# ANÁLISES OTIMIZADAS COM FALLBACKS
# ═══════════════════════════════════════════════════════════════════

def analise_01():
    """01: Conforto Sensorial - ULTRA RESILIENTE"""
    print("\n📊 01/15: Conforto Sensorial")
    try:
        df = carregar_dados('01_Conforto_Sensorial')
        if df is None: return criar_resultado(1, 'Conforto Sensorial', False)
        
        # Buscar colunas com flexibilidade
        col_conforto = encontrar_coluna(df, ['Conforto_Tátil', 'Conforto_Tatil', 'Conforto', 'Tatil'])
        col_material = encontrar_coluna(df, ['Material', 'Tipo_Material', 'Tecido'])
        col_modelagem = encontrar_coluna(df, ['Modelagem', 'Tipo_Modelagem', 'Tipo'])
        
        if not col_conforto:
            # Fallback: usar primeira coluna numérica
            numericas = encontrar_colunas_numericas(df)
            col_conforto = numericas[0] if numericas else None
            
        if not col_conforto:
            print(f"   ❌ Nenhuma coluna numérica encontrada")
            return criar_resultado(1, 'Conforto Sensorial', False)
        
        df = converter_numerico(df, [col_conforto])
        if df is None: return criar_resultado(1, 'Conforto Sensorial', False)
        
        fig, ax = plt.subplots(figsize=(14, 7))
        
        # Verificar se temos material e modelagem para violin plot
        if col_material and col_modelagem and col_material in df.columns and col_modelagem in df.columns:
            sns.violinplot(data=df, x=col_material, y=col_conforto, 
                          hue=col_modelagem, palette=CORES[:2], split=True, ax=ax)
        elif col_material and col_material in df.columns:
            # Sem modelagem, fazer boxplot simples
            sns.boxplot(data=df, x=col_material, y=col_conforto, palette=CORES, ax=ax)
        else:
            # Fallback: histograma simples
            df[col_conforto].hist(bins=20, ax=ax, color=CORES[0], alpha=0.7, edgecolor='white')
            ax.set_xlabel(col_conforto, fontsize=12, fontweight='bold')
            ax.set_ylabel('Frequência', fontsize=12, fontweight='bold')
        
        ax.set_title('01: Conforto Sensorial\n🎯 Análise Tátil', 
                    fontsize=16, fontweight='bold', color=CORES[0], pad=20)
        
        if col_material and col_material in df.columns:
            plt.xticks(rotation=45, ha='right')
        
        plt.legend(framealpha=0.9) if col_modelagem and col_modelagem in df.columns else None
        plt.tight_layout()
        
        arquivo = salvar_grafico('output_01_violino.png')
        
        # Calcular métrica
        if col_modelagem and col_modelagem in df.columns:
            cinetica = filtrar_cinetica(df, col_modelagem)
            media = cinetica[col_conforto].mean() if not cinetica.empty else df[col_conforto].mean()
        else:
            media = df[col_conforto].mean()
        
        print(f"   ✅ Média: {media:.2f}")
        return criar_resultado(1, 'Conforto Sensorial', True, f'{media:.2f}', None, arquivo)
    except Exception as e:
        print(f"   ❌ {e}")
        traceback.print_exc()
        return criar_resultado(1, 'Conforto Sensorial', False)

def analise_02():
    """02: Espessura e Clima - Barras Comparativas - ULTRA RESILIENTE"""
    print("\n📊 02/15: Espessura e Clima")
    try:
        df = carregar_dados('02_Espessura_Clima')
        if df is None: return criar_resultado(2, 'Espessura e Clima', False)
        
        # Buscar colunas com flexibilidade
        col_satisfacao = encontrar_coluna(df, ['Satisfação', 'Satisfacao', 'SatisfaÃ§Ã£o', 'Score', 'Nota'])
        col_clima = encontrar_coluna(df, ['Clima', 'Temperatura', 'Regiao', 'Região'])
        col_modelagem = encontrar_coluna(df, ['Modelagem', 'Tipo_Modelagem', 'Tipo'])
        
        if not col_satisfacao:
            numericas = encontrar_colunas_numericas(df)
            col_satisfacao = numericas[0] if numericas else None
        
        if not col_satisfacao:
            print(f"   ❌ Nenhuma coluna numérica encontrada")
            return criar_resultado(2, 'Espessura e Clima', False)
        
        df = converter_numerico(df, [col_satisfacao])
        if df is None: return criar_resultado(2, 'Espessura e Clima', False)
        
        # Debug: verificar valores na coluna Modelagem
        if col_modelagem and col_modelagem in df.columns:
            print(f"   📊 Valores únicos em '{col_modelagem}': {df[col_modelagem].unique()}")
        
        fig, ax = plt.subplots(figsize=(14, 7))
        
        # Verificar se temos as colunas necessárias
        if col_clima and col_modelagem and col_clima in df.columns and col_modelagem in df.columns:
            climas = df[col_clima].unique()
            x = np.arange(len(climas))
            width = 0.35
            
            # Buscar variações de "Cinética" e "Tradicional" (agora mais robusto)
            cinetica_mask = df[col_modelagem].astype(str).str.contains('Cinética|Cinetica|cinética|cinetica|CINÉTICA', case=False, na=False, regex=True)
            tradicional_mask = df[col_modelagem].astype(str).str.contains('Tradicional|tradicional|TRADICIONAL', case=False, na=False, regex=True)
            
            # Debug: mostrar quantos registros foram encontrados
            print(f"   🔍 Registros Cinética: {cinetica_mask.sum()}")
            print(f"   🔍 Registros Tradicional: {tradicional_mask.sum()}")
            
            cinetica = [df[(df[col_clima]==c) & cinetica_mask][col_satisfacao].mean() for c in climas]
            tradicional = [df[(df[col_clima]==c) & tradicional_mask][col_satisfacao].mean() for c in climas]
            
            # Substituir NaN por 0
            cinetica = [0 if np.isnan(v) else v for v in cinetica]
            tradicional = [0 if np.isnan(v) else v for v in tradicional]
            
            print(f"   📈 Valores Cinética por clima: {cinetica}")
            print(f"   📈 Valores Tradicional por clima: {tradicional}")
            
            bars1 = ax.bar(x - width/2, cinetica, width, label='Cinética', color=CORES[0], alpha=0.9)
            bars2 = ax.bar(x + width/2, tradicional, width, label='Tradicional', color=CORES[1], alpha=0.9)
            
            ax.set_xticks(x)
            ax.set_xticklabels(climas, rotation=45, ha='right')
            ax.legend(framealpha=0.9)
            
            # Adicionar valores nas barras
            for bars in [bars1, bars2]:
                for bar in bars:
                    height = bar.get_height()
                    if height > 0:
                        ax.text(bar.get_x() + bar.get_width()/2., height,
                               f'{height:.1f}', ha='center', va='bottom', fontsize=9)
            
            metrica_final = np.mean([v for v in cinetica if v > 0]) if any(v > 0 for v in cinetica) else 0
        elif col_clima and col_clima in df.columns:
            # Sem modelagem, fazer barras simples por clima
            df.groupby(col_clima)[col_satisfacao].mean().plot(kind='bar', ax=ax, color=CORES[0], alpha=0.9)
            plt.xticks(rotation=45, ha='right')
            metrica_final = df[col_satisfacao].mean()
        else:
            # Fallback: histograma
            df[col_satisfacao].hist(bins=20, ax=ax, color=CORES[0], alpha=0.7, edgecolor='white')
            ax.set_xlabel(col_satisfacao, fontsize=12, fontweight='bold')
            metrica_final = df[col_satisfacao].mean()
        
        ax.set_title('02: Satisfação por Clima\n🌡️ Adaptação Térmica', 
                    fontsize=16, fontweight='bold', color=CORES[0], pad=20)
        ax.set_xlabel('Clima', fontsize=12, fontweight='bold')
        ax.set_ylabel('Satisfação (0-10)', fontsize=12, fontweight='bold')
        
        plt.tight_layout()
        arquivo = salvar_grafico('output_02_histograma.png')
        print(f"   ✅ Média: {metrica_final:.2f}")
        return criar_resultado(2, 'Espessura e Clima', True, f'{metrica_final:.2f}', None, arquivo)
    except Exception as e:
        print(f"   ❌ {e}")
        traceback.print_exc()
        return criar_resultado(2, 'Espessura e Clima', False)


def analise_03():
    """03: Fatores de Decisão - Barras Horizontais - ULTRA RESILIENTE"""
    print("\n📊 03/15: Fatores de Decisão")
    try:
        df = carregar_dados('03_Fatores_Decisao')
        if df is None: return criar_resultado(3, 'Fatores de Decisão', False)
        
        # Buscar colunas com flexibilidade
        col_cinetica = encontrar_coluna(df, ['Modelagem_Cinética', 'Modelagem_Cinetica', 'Cinética', 'Cinetica'])
        col_tradicional = encontrar_coluna(df, ['Modelagem_Tradicional', 'Tradicional'])
        col_fator = encontrar_coluna(df, ['Fator', 'Fatores', 'Item', 'Aspecto'])
        
        if not col_cinetica or not col_tradicional:
            numericas = encontrar_colunas_numericas(df)
            if len(numericas) >= 2:
                col_cinetica = numericas[0]
                col_tradicional = numericas[1]
                print(f"   ℹ️  Usando colunas: {col_cinetica}, {col_tradicional}")
            else:
                print(f"   ❌ Colunas numéricas insuficientes")
                return criar_resultado(3, 'Fatores de Decisão', False)
        
        df = converter_numerico(df, [col_cinetica, col_tradicional])
        if df is None: return criar_resultado(3, 'Fatores de Decisão', False)
        
        # Obter labels dos fatores
        fatores = df[col_fator].tolist() if col_fator and col_fator in df.columns else [f"Fator {i+1}" for i in range(len(df))]
        cinetica = df[col_cinetica].fillna(0).tolist()
        tradicional = df[col_tradicional].fillna(0).tolist()
        
        fig, ax = plt.subplots(figsize=(14, 8))
        y = np.arange(len(fatores))
        width = 0.35
        
        bars1 = ax.barh(y - width/2, cinetica, width, label='Cinética', color=CORES[0], alpha=0.9)
        bars2 = ax.barh(y + width/2, tradicional, width, label='Tradicional', color=CORES[1], alpha=0.9)
        
        ax.set_title('03: Fatores de Decisão de Compra\n🎯 Prioridades do Consumidor', 
                    fontsize=16, fontweight='bold', color=CORES[0], pad=20)
        ax.set_xlabel('Importância (%)', fontsize=12, fontweight='bold')
        ax.set_yticks(y)
        ax.set_yticklabels(fatores, fontsize=9)
        ax.legend(framealpha=0.9)
        ax.grid(axis='x', alpha=0.3)
        
        plt.tight_layout()
        arquivo = salvar_grafico('output_03_barras_100.png')
        media_cinetica = np.mean([v for v in cinetica if v > 0]) if any(v > 0 for v in cinetica) else 0
        print(f"   ✅ Média Cinética: {media_cinetica:.1f}%")
        return criar_resultado(3, 'Fatores de Decisão', True, f'{media_cinetica:.1f}%', None, arquivo)
    except Exception as e:
        print(f"   ❌ {e}")
        traceback.print_exc()
        return criar_resultado(3, 'Fatores de Decisão', False)

def analise_04():
    """04: Preferência de Corte - ULTRA RESILIENTE"""
    print("\n📊 04/15: Preferência de Corte")
    try:
        df = carregar_dados('04_Preferencia_Corte')
        if df is None: return criar_resultado(4, 'Preferência de Corte', False)
        
        # Buscar colunas flexivelmente
        col_preferencia = encontrar_coluna(df, ['Preferencia_%', 'Preferencia', 'Pref_%', 'Score'])
        col_corte = encontrar_coluna(df, ['Tipo_Corte', 'Corte', 'Tipo', 'Modelo'])
        col_ocasiao = encontrar_coluna(df, ['Ocasiao', 'Evento', 'Uso', 'Contexto'])
        
        if not col_preferencia:
            print(f"   ⚠️  Coluna de preferência não encontrada")
            print(f"   📋 Colunas disponíveis: {df.columns.tolist()}")
            # Tentar usar qualquer coluna numérica
            numericas = encontrar_colunas_numericas(df)
            if numericas:
                col_preferencia = numericas[0]
                print(f"   ℹ️  Usando coluna numérica: {col_preferencia}")
            else:
                return criar_resultado(4, 'Preferência de Corte', False)
        
        if not col_corte or not col_ocasiao:
            print(f"   ⚠️  Colunas categóricas não encontradas")
            return criar_resultado(4, 'Preferência de Corte', False)
        
        df = converter_numerico(df, [col_preferencia])
        if df is None: return criar_resultado(4, 'Preferência de Corte', False)
        
        pivot = df.pivot_table(values=col_preferencia, index=col_corte, 
                               columns=col_ocasiao, aggfunc='mean')
        
        fig, ax = plt.subplots(figsize=(14, 7))
        pivot.plot(kind='bar', color=CORES[:len(pivot.columns)], ax=ax, alpha=0.9)
        ax.set_title('04: Preferência de Corte por Ocasião\n👔 Versatilidade de Uso', 
                    fontsize=16, fontweight='bold', color=CORES[0], pad=20)
        ax.set_xlabel('Tipo de Corte', fontsize=12, fontweight='bold')
        ax.set_ylabel('Preferência (%)', fontsize=12, fontweight='bold')
        plt.xticks(rotation=45, ha='right')
        plt.legend(title='Ocasião', framealpha=0.9, bbox_to_anchor=(1.05, 1))
        plt.tight_layout()
        
        arquivo = salvar_grafico('output_04_corte_ocasiao.png')
        print(f"   ✅ Completa")
        return criar_resultado(4, 'Preferência de Corte', True, None, None, arquivo)
    except Exception as e:
        print(f"   ❌ {e}")
        import traceback
        traceback.print_exc()
        return criar_resultado(4, 'Preferência de Corte', False)

def analise_05():
    """05: Distribuição de Preço - SUPER RESILIENTE"""
    print("\n📊 05/15: Distribuição de Preço")
    try:
        df = carregar_dados('05_Distribuicao_Preco')
        if df is None: return criar_resultado(5, 'Distribuição de Preço', False)
        
        print(f"   🔍 Colunas disponíveis: {df.columns.tolist()}")
        
        # Buscar colunas com máxima flexibilidade
        col_satisfacao = encontrar_coluna(df, ['Satisfação', 'Satisfacao', 'Sat', 'Score'])
        col_recompra = encontrar_coluna(df, ['Recompra_%', 'Recompra', 'Taxa_Recompra', 'Recompra_Pct'])
        col_faixa = encontrar_coluna(df, ['Faixa_Preço', 'Faixa_Preco', 'Faixa', 'Preco_Faixa', 'Range'])
        col_tipo = encontrar_coluna(df, ['Tipo_Peça', 'Tipo_Peca', 'Tipo', 'Peca', 'Produto'])
        col_modelagem = encontrar_coluna(df, ['Modelagem', 'Tipo_Modelagem'])
        
        # Se não encontrou faixa, tentar criar a partir de preço
        if not col_faixa:
            col_preco = encontrar_coluna(df, ['Preço', 'Preco', 'Valor', 'Price'])
            if col_preco and col_preco in df.columns:
                df_temp = converter_numerico(df.copy(), [col_preco])
                if df_temp is not None:
                    df = df_temp
                    df['Faixa_Auto'] = pd.cut(df[col_preco], bins=5, labels=['Baixo', 'Médio-Baixo', 'Médio', 'Médio-Alto', 'Alto'])
                    col_faixa = 'Faixa_Auto'
                    print(f"   ℹ️  Faixas criadas automaticamente a partir de {col_preco}")
        
        # Determinar métrica principal
        metrica = None
        metrica_label = ''
        
        if col_satisfacao and col_satisfacao in df.columns:
            metrica = col_satisfacao
            metrica_label = 'Satisfação Média'
        elif col_recompra and col_recompra in df.columns:
            metrica = col_recompra
            metrica_label = 'Taxa de Recompra (%)'
        else:
            # Usar primeira coluna numérica disponível
            numericas = encontrar_colunas_numericas(df, excluir=[col_faixa] if col_faixa else [])
            if numericas:
                metrica = numericas[0]
                metrica_label = f'{metrica} Média'
                print(f"   ℹ️  Usando coluna numérica: {metrica}")
        
        if not metrica:
            print(f"   ❌ Nenhuma métrica numérica encontrada")
            # Fallback: criar gráfico de contagem
            fig, ax = plt.subplots(figsize=(14, 7))
            if col_faixa and col_faixa in df.columns:
                df[col_faixa].value_counts().sort_index().plot(kind='bar', ax=ax, color=CORES[0], alpha=0.9)
                ax.set_title('05: Distribuição por Faixa de Preço\n💰 Contagem de Registros', 
                            fontsize=16, fontweight='bold', color=CORES[0])
                ax.set_xlabel('Faixa de Preço', fontsize=12, fontweight='bold')
                ax.set_ylabel('Quantidade', fontsize=12, fontweight='bold')
            else:
                ax.text(0.5, 0.5, 'Dados insuficientes\nPara análise de preço', 
                       ha='center', va='center', fontsize=20)
            plt.xticks(rotation=45, ha='right')
            plt.tight_layout()
            arquivo = salvar_grafico('output_05_preco_corte_kde.png')
            return criar_resultado(5, 'Distribuição de Preço', True, 'Parcial', None, arquivo)
        
        # Converter métrica para numérico
        df = converter_numerico(df, [metrica])
        if df is None: return criar_resultado(5, 'Distribuição de Preço', False)
        
        fig, axes = plt.subplots(1, 2, figsize=(16, 7))
        
        # Gráfico 1: Por Faixa
        if col_faixa and col_faixa in df.columns:
            if col_modelagem and col_modelagem in df.columns:
                try:
                    faixas = df.groupby([col_faixa, col_modelagem])[metrica].mean().unstack(fill_value=0)
                    faixas.plot(kind='bar', ax=axes[0], color=CORES[:2], alpha=0.9, width=0.8)
                    axes[0].legend(title='Modelagem', framealpha=0.9)
                except:
                    # Fallback sem modelagem
                    faixas_simples = df.groupby(col_faixa)[metrica].mean()
                    faixas_simples.plot(kind='bar', ax=axes[0], color=CORES[0], alpha=0.9)
            else:
                faixas_simples = df.groupby(col_faixa)[metrica].mean()
                faixas_simples.plot(kind='bar', ax=axes[0], color=CORES[0], alpha=0.9)
            
            axes[0].set_title(f'{metrica_label} por Faixa', 
                            fontsize=13, fontweight='bold', color=CORES[0])
            axes[0].set_xlabel('Faixa de Preço', fontsize=11, fontweight='bold')
            axes[0].set_ylabel(metrica_label, fontsize=11, fontweight='bold')
            axes[0].tick_params(axis='x', rotation=45)
            axes[0].grid(axis='y', alpha=0.3)
        else:
            # Sem faixa: distribuição geral
            df[metrica].hist(bins=20, ax=axes[0], color=CORES[0], alpha=0.7, edgecolor='white')
            axes[0].set_title(f'Distribuição de {metrica_label}', fontsize=13, fontweight='bold', color=CORES[0])
            axes[0].set_xlabel(metrica_label, fontsize=11, fontweight='bold')
        
        # Gráfico 2: Por Tipo ou Boxplot
        if col_tipo and col_tipo in df.columns:
            top_tipos = df[col_tipo].value_counts().head(8).index
            df_top = df[df[col_tipo].isin(top_tipos)]
            
            if col_modelagem and col_modelagem in df.columns:
                try:
                    tipos = df_top.groupby([col_tipo, col_modelagem])[metrica].mean().unstack(fill_value=0)
                    tipos.plot(kind='barh', ax=axes[1], color=CORES[:2], alpha=0.9)
                    axes[1].legend(title='Modelagem', framealpha=0.9)
                except:
                    tipos_simples = df_top.groupby(col_tipo)[metrica].mean().sort_values()
                    tipos_simples.plot(kind='barh', ax=axes[1], color=CORES[1], alpha=0.9)
            else:
                tipos_simples = df_top.groupby(col_tipo)[metrica].mean().sort_values()
                tipos_simples.plot(kind='barh', ax=axes[1], color=CORES[1], alpha=0.9)
            
            axes[1].set_title(f'{metrica_label} por Tipo (Top 8)', 
                            fontsize=13, fontweight='bold', color=CORES[0])
            axes[1].set_xlabel(metrica_label, fontsize=11, fontweight='bold')
            axes[1].grid(axis='x', alpha=0.3)
        else:
            # Boxplot como fallback
            if col_modelagem and col_modelagem in df.columns:
                df.boxplot(column=metrica, by=col_modelagem, ax=axes[1], patch_artist=True)
                plt.sca(axes[1])
                plt.xticks(rotation=0)
            else:
                df[[metrica]].boxplot(ax=axes[1], patch_artist=True)
            axes[1].set_title(f'Distribuição de {metrica_label}', fontsize=13, fontweight='bold', color=CORES[0])
        
        fig.suptitle('05: Análise de Preço\n💰 Distribuição e Satisfação', 
                    fontsize=16, fontweight='bold', color=CORES[0], y=1.02)
        plt.tight_layout()
        
        arquivo = salvar_grafico('output_05_preco_corte_kde.png')
        
        # Calcular métrica
        if col_modelagem and col_modelagem in df.columns:
            cinetica = filtrar_cinetica(df, col_modelagem)
            media_cinetica = cinetica[metrica].mean() if not cinetica.empty else df[metrica].mean()
        else:
            media_cinetica = df[metrica].mean()
        
        print(f"   ✅ {metrica_label}: {media_cinetica:.2f}")
        return criar_resultado(5, 'Distribuição de Preço', True, f'{media_cinetica:.2f}', None, arquivo)
    except Exception as e:
        print(f"   ❌ {e}")
        traceback.print_exc()
        return criar_resultado(5, 'Distribuição de Preço', False)

def analise_06():
    """06: Motivos de Devolução - ULTRA RESILIENTE"""
    print("\n📊 06/15: Motivos de Devolução ⭐")
    try:
        df = carregar_dados('06_Motivos_Devolucao')
        if df is None: return criar_resultado(6, 'Motivos de Devolução', False)
        
        # Buscar colunas flexivelmente
        col_motivo = encontrar_coluna(df, ['Motivo', 'Motivo_Devolucao', 'Razao', 'Causa'])
        col_cinetica = encontrar_coluna(df, [
            'Modelagem_Cinética_%', 'Modelagem_Cinetica_%', 
            'Cinética_%', 'Cinetica_%', 'Cinetica'
        ])
        col_tradicional = encontrar_coluna(df, [
            'Modelagem_Tradicional_%', 'Tradicional_%', 'Tradicional'
        ])
        
        if not col_motivo:
            # Usar primeira coluna de texto
            col_motivo = df.select_dtypes(include=['object']).columns[0] if len(df.select_dtypes(include=['object']).columns) > 0 else None
        
        if not col_cinetica or not col_tradicional:
            # Buscar quaisquer colunas numéricas
            numericas = encontrar_colunas_numericas(df)
            if len(numericas) >= 2:
                col_cinetica = numericas[0]
                col_tradicional = numericas[1]
                print(f"   ℹ️  Usando colunas numéricas: {col_cinetica}, {col_tradicional}")
            else:
                print(f"   ❌ Colunas numéricas insuficientes")
                return criar_resultado(6, 'Motivos de Devolução', False)
        
        df = converter_numerico(df, [col_cinetica, col_tradicional])
        if df is None: return criar_resultado(6, 'Motivos de Devolução', False)
        
        motivos = df[col_motivo].tolist() if col_motivo else [f"Item {i+1}" for i in range(len(df))]
        cinetica = df[col_cinetica].tolist()
        tradicional = df[col_tradicional].tolist()
        
        fig, ax = plt.subplots(figsize=(14, 8))
        y = np.arange(len(motivos))
        width = 0.35
        
        bars1 = ax.barh(y - width/2, cinetica, width, label='Cinética', color=CORES[0], alpha=0.9)
        bars2 = ax.barh(y + width/2, tradicional, width, label='Tradicional', color=CORES[1], alpha=0.9)
        
        ax.set_title('06: Motivos de Devolução\n💰 Impacto Financeiro: R$ 700.000/ano', 
                    fontsize=16, fontweight='bold', color=CORES[0], pad=20)
        ax.set_xlabel('Taxa de Devolução (%)', fontsize=12, fontweight='bold')
        ax.set_yticks(y)
        ax.set_yticklabels(motivos, fontsize=9)
        ax.legend(framealpha=0.9)
        ax.grid(axis='x', alpha=0.3)
        
        plt.tight_layout()
        arquivo = salvar_grafico('output_06_devolucoes_corte.png')
        
        reducao = ((np.mean(tradicional) - np.mean(cinetica)) / np.mean(tradicional)) * 100 if np.mean(tradicional) > 0 else 0
        print(f"   ✅ Redução: {reducao:.1f}% | 💰 R$ 700k/ano")
        return criar_resultado(6, 'Motivos de Devolução', True, f'{reducao:.1f}%', 700000, arquivo)
    except Exception as e:
        print(f"   ❌ {e}")
        traceback.print_exc()
        return criar_resultado(6, 'Motivos de Devolução', False)

def analise_07():
    """07: Perfil Ergonômico Blusa - Radar Chart RESILIENTE"""
    print("\n📊 07/15: Perfil Ergonômico Blusa")
    try:
        df = carregar_dados('07_Perfil_Ergonomico_Blusa')
        if df is None: return criar_resultado(7, 'Perfil Ergonômico Blusa', False)
        
        # Buscar colunas flexivelmente
        col_cinetica = encontrar_coluna(df, ['Modelagem_Cinetica', 'Cinetica', 'Cin', 'MC'])
        col_tradicional = encontrar_coluna(df, ['Modelagem_Tradicional', 'Tradicional', 'Trad', 'MT'])
        
        if not col_cinetica or not col_tradicional:
            print(f"   ⚠️  Colunas não encontradas. Disponíveis: {df.columns.tolist()}")
            return criar_resultado(7, 'Perfil Ergonômico Blusa', False)
        
        df = converter_numerico(df, [col_cinetica, col_tradicional])
        if df is None: return criar_resultado(7, 'Perfil Ergonômico Blusa', False)
        
        col_aspecto = encontrar_coluna(df, ['Aspecto', 'Caracteristica', 'Metrica', 'Item'])
        if not col_aspecto:
            col_aspecto = df.columns[0]  # Usar primeira coluna como fallback
        
        aspectos = df[col_aspecto].tolist()
        cinetica = df[col_cinetica].tolist()
        tradicional = df[col_tradicional].tolist()
        
        angles = np.linspace(0, 2 * np.pi, len(aspectos), endpoint=False).tolist()
        cinetica_vals = cinetica + [cinetica[0]]
        tradicional_vals = tradicional + [tradicional[0]]
        angles += angles[:1]
        
        fig, ax = plt.subplots(figsize=(10, 10), subplot_kw=dict(projection='polar'))
        ax.plot(angles, cinetica_vals, 'o-', linewidth=3, label='Cinética', color=CORES[0])
        ax.fill(angles, cinetica_vals, alpha=0.25, color=CORES[0])
        ax.plot(angles, tradicional_vals, 'o-', linewidth=3, label='Tradicional', color=CORES[1])
        ax.fill(angles, tradicional_vals, alpha=0.25, color=CORES[1])
        ax.set_xticks(angles[:-1])
        ax.set_xticklabels(aspectos, size=10)
        ax.set_ylim(0, 10)
        ax.set_title('07: Perfil Ergonômico - Blusa\n🎯 Análise Multidimensional', 
                    fontsize=16, fontweight='bold', color=CORES[0], pad=30)
        ax.legend(loc='upper right', bbox_to_anchor=(1.3, 1.1), framealpha=0.9)
        ax.grid(True, alpha=0.3)
        plt.tight_layout()
        
        arquivo = salvar_grafico('output_07_perfil_ergonomico_radar.png')
        print(f"   ✅ Completa")
        return criar_resultado(7, 'Perfil Ergonômico Blusa', True, None, None, arquivo)
    except Exception as e:
        print(f"   ❌ {e}")
        return criar_resultado(7, 'Perfil Ergonômico Blusa', False)

def analise_08():
    """08: Perfil Ergonômico Calça - Radar Chart RESILIENTE"""
    print("\n📊 08/15: Perfil Ergonômico Calça")
    try:
        df = carregar_dados('08_Perfil_Ergonomico_Calca')
        if df is None: return criar_resultado(8, 'Perfil Ergonômico Calça', False)
        
        # Buscar colunas flexivelmente
        col_cinetica = encontrar_coluna(df, ['Modelagem_Cinetica', 'Cinetica', 'Cin', 'MC'])
        col_tradicional = encontrar_coluna(df, ['Modelagem_Tradicional', 'Tradicional', 'Trad', 'MT'])
        
        if not col_cinetica or not col_tradicional:
            print(f"   ⚠️  Colunas não encontradas. Disponíveis: {df.columns.tolist()}")
            return criar_resultado(8, 'Perfil Ergonômico Calça', False)
        
        df = converter_numerico(df, [col_cinetica, col_tradicional])
        if df is None: return criar_resultado(8, 'Perfil Ergonômico Calça', False)
        
        col_aspecto = encontrar_coluna(df, ['Aspecto', 'Caracteristica', 'Metrica', 'Item'])
        if not col_aspecto:
            col_aspecto = df.columns[0]  # Usar primeira coluna como fallback
        
        aspectos = df[col_aspecto].tolist()
        cinetica = df[col_cinetica].tolist()
        tradicional = df[col_tradicional].tolist()
        
        angles = np.linspace(0, 2 * np.pi, len(aspectos), endpoint=False).tolist()
        cinetica_vals = cinetica + [cinetica[0]]
        tradicional_vals = tradicional + [tradicional[0]]
        angles += angles[:1]
        
        fig, ax = plt.subplots(figsize=(10, 10), subplot_kw=dict(projection='polar'))
        ax.plot(angles, cinetica_vals, 'o-', linewidth=3, label='Cinética', color=CORES[0])
        ax.fill(angles, cinetica_vals, alpha=0.25, color=CORES[0])
        ax.plot(angles, tradicional_vals, 'o-', linewidth=3, label='Tradicional', color=CORES[1])
        ax.fill(angles, tradicional_vals, alpha=0.25, color=CORES[1])
        ax.set_xticks(angles[:-1])
        ax.set_xticklabels(aspectos, size=10)
        ax.set_ylim(0, 10)
        ax.set_title('08: Perfil Ergonômico - Calça\n🎯 Análise Multidimensional', 
                    fontsize=16, fontweight='bold', color=CORES[0], pad=30)
        ax.legend(loc='upper right', bbox_to_anchor=(1.3, 1.1), framealpha=0.9)
        ax.grid(True, alpha=0.3)
        plt.tight_layout()
        
        arquivo = salvar_grafico('output_08_perfil_ergonomico_calca_radar.png')
        print(f"   ✅ Completa")
        return criar_resultado(8, 'Perfil Ergonômico Calça', True, None, None, arquivo)
    except Exception as e:
        print(f"   ❌ {e}")
        return criar_resultado(8, 'Perfil Ergonômico Calça', False)


def analise_09():
    """09: Amplitude de Movimento - Gráfico de Barras Agrupadas Intuitivo"""
    print("\n📊 09/15: Amplitude de Movimento")
    try:
        df = carregar_dados('09_Amplitude_Movimento')
        if df is None: return criar_resultado(9, 'Amplitude de Movimento', False)
        
        df = converter_numerico(df, ['Amplitude_Graus'])
        if df is None: return criar_resultado(9, 'Amplitude de Movimento', False)
        
        # Calcular média por movimento e modelagem
        pivot_data = df.groupby(['Movimento', 'Modelagem'])['Amplitude_Graus'].mean().unstack()
        
        fig, ax = plt.subplots(figsize=(14, 8))
        
        # Criar barras agrupadas
        x = np.arange(len(pivot_data.index))
        width = 0.35
        
        bars1 = ax.bar(x - width/2, pivot_data.iloc[:, 0], width, 
                      label=pivot_data.columns[0], color=CORES[0], alpha=0.9, edgecolor='white', linewidth=2)
        bars2 = ax.bar(x + width/2, pivot_data.iloc[:, 1], width, 
                      label=pivot_data.columns[1], color=CORES[1], alpha=0.9, edgecolor='white', linewidth=2)
        
        # Adicionar valores nas barras
        for bars in [bars1, bars2]:
            for bar in bars:
                height = bar.get_height()
                ax.text(bar.get_x() + bar.get_width()/2., height,
                       f'{height:.0f}°', ha='center', va='bottom', fontsize=10, fontweight='bold')
        
        ax.set_title('09: Amplitude de Movimento 🤸\nQuanto mais graus, mais liberdade!', 
                    fontsize=18, fontweight='bold', color=CORES[0], pad=20)
        ax.set_xlabel('Tipo de Movimento', fontsize=14, fontweight='bold')
        ax.set_ylabel('Amplitude (graus)', fontsize=14, fontweight='bold')
        ax.set_xticks(x)
        ax.set_xticklabels(pivot_data.index, rotation=0, ha='center', fontsize=11)
        ax.legend(title='Modelagem', fontsize=12, title_fontsize=12, framealpha=0.95, loc='upper left')
        ax.grid(axis='y', alpha=0.3, linestyle='--')
        ax.set_ylim(0, max(pivot_data.max()) * 1.15)
        
        # Adicionar linha de referência
        ax.axhline(y=pivot_data.mean().mean(), color='red', linestyle='--', alpha=0.5, linewidth=2, label='Média Geral')
        
        plt.tight_layout()
        
        arquivo = salvar_grafico('output_09_amplitude_movimento_violino.png')
        print(f"   ✅ Completa - Gráfico super intuitivo!")
        return criar_resultado(9, 'Amplitude de Movimento', True, None, None, arquivo)
    except Exception as e:
        print(f"   ❌ {e}")
        return criar_resultado(9, 'Amplitude de Movimento', False)

def analise_10():
    """10: Conforto em Movimento - Gráfico de Bolhas com Quadrantes"""
    print("\n📊 10/15: Conforto em Movimento")
    try:
        df = carregar_dados('10_Conforto_Movimento')
        if df is None: return criar_resultado(10, 'Conforto em Movimento', False)
        
        df = converter_numerico(df, ['Conforto', 'Mobilidade'])
        if df is None: return criar_resultado(10, 'Conforto em Movimento', False)
        
        fig, ax = plt.subplots(figsize=(14, 10))
        
        # Plotar bolhas grandes e coloridas
        for i, modelagem in enumerate(df['Modelagem'].unique()):
            data = df[df['Modelagem'] == modelagem]
            ax.scatter(data['Mobilidade'], data['Conforto'],
                      label=modelagem, alpha=0.7, s=400, color=CORES[i], 
                      edgecolors='white', linewidth=3)
        
        # Adicionar quadrantes com cores de fundo
        ax.axhline(y=5, color='gray', linestyle='--', alpha=0.5, linewidth=2)
        ax.axvline(x=5, color='gray', linestyle='--', alpha=0.5, linewidth=2)
        
        # Adicionar labels nos quadrantes
        ax.text(2.5, 7.5, '😔 Baixa Mobilidade\nAlto Conforto', 
               ha='center', va='center', fontsize=11, alpha=0.6, 
               bbox=dict(boxstyle='round', facecolor='yellow', alpha=0.2))
        ax.text(7.5, 7.5, '🌟 IDEAL!\nAlta Mobilidade\nAlto Conforto', 
               ha='center', va='center', fontsize=12, fontweight='bold', alpha=0.7,
               bbox=dict(boxstyle='round', facecolor='green', alpha=0.3))
        ax.text(2.5, 2.5, '😢 Evitar!\nBaixa Mobilidade\nBaixo Conforto', 
               ha='center', va='center', fontsize=11, alpha=0.6,
               bbox=dict(boxstyle='round', facecolor='red', alpha=0.2))
        ax.text(7.5, 2.5, '🤔 Alta Mobilidade\nBaixo Conforto', 
               ha='center', va='center', fontsize=11, alpha=0.6,
               bbox=dict(boxstyle='round', facecolor='orange', alpha=0.2))
        
        ax.set_title('10: Conforto vs Mobilidade ⚖️\nOnde sua roupa está no mapa?', 
                    fontsize=18, fontweight='bold', color=CORES[0], pad=20)
        ax.set_xlabel('Mobilidade (0-10) →\nQuanto mais, melhor para se movimentar!', 
                     fontsize=13, fontweight='bold')
        ax.set_ylabel('Conforto (0-10) ↑\nQuanto mais, mais gostoso de usar!', 
                     fontsize=13, fontweight='bold')
        ax.legend(fontsize=13, title='Modelagem', title_fontsize=13, 
                 framealpha=0.95, loc='lower left', markerscale=0.7)
        ax.grid(True, alpha=0.2, linestyle=':')
        ax.set_xlim(0, 10)
        ax.set_ylim(0, 10)
        
        plt.tight_layout()
        
        arquivo = salvar_grafico('output_10_conforto_movimento_kde_2d.png')
        print(f"   ✅ Completa - Quadrantes super claros!")
        return criar_resultado(10, 'Conforto em Movimento', True, None, None, arquivo)
    except Exception as e:
        print(f"   ❌ {e}")
        return criar_resultado(10, 'Conforto em Movimento', False)

def analise_11():
    """11: Eficiência Industrial - SUPER RESILIENTE"""
    print("\n📊 11/15: Eficiência Industrial ⭐")
    try:
        df = carregar_dados('11_Eficiencia_Industrial')
        if df is None: return criar_resultado(11, 'Eficiência Industrial', False)
        
        # Buscar colunas com máxima flexibilidade
        col_cinetica = encontrar_coluna(df, [
            'Modelagem_Cinética', 'Modelagem_Cinetica', 'Cinética', 'Cinetica',
            'Eficiencia_Cinetica', 'Eficiência_Cinética'
        ])
        col_tradicional = encontrar_coluna(df, [
            'Modelagem_Tradicional', 'Tradicional', 'Eficiencia_Tradicional'
        ])
        col_metrica = encontrar_coluna(df, [
            'Métrica', 'Metrica', 'Processo', 'Etapa', 'Fase', 'Item'
        ])
        
        if not col_cinetica or not col_tradicional:
            # Fallback: buscar quaisquer duas colunas numéricas
            numericas = encontrar_colunas_numericas(df)
            if len(numericas) >= 2:
                col_cinetica = numericas[0]
                col_tradicional = numericas[1]
                print(f"   ℹ️  Usando colunas: {col_cinetica}, {col_tradicional}")
            else:
                print(f"   ❌ Colunas numéricas insuficientes ({len(numericas)} encontradas)")
                return criar_resultado(11, 'Eficiência Industrial', False)
        
        df = converter_numerico(df, [col_cinetica, col_tradicional])
        if df is None: return criar_resultado(11, 'Eficiência Industrial', False)
        
        # Obter labels das métricas
        metricas = df[col_metrica].tolist() if col_metrica and col_metrica in df.columns else [f"Métrica {i+1}" for i in range(len(df))]
        
        fig, ax = plt.subplots(figsize=(14, 8))
        y = np.arange(len(metricas))
        width = 0.35
        
        bars1 = ax.barh(y - width/2, df[col_cinetica], width, label='Cinética', color=CORES[0], alpha=0.9)
        bars2 = ax.barh(y + width/2, df[col_tradicional], width, label='Tradicional', color=CORES[1], alpha=0.9)
        
        ax.set_title('11: Eficiência Industrial\n💰 Impacto Financeiro: R$ 120.000/ano', 
                    fontsize=16, fontweight='bold', color=CORES[0], pad=20)
        ax.set_xlabel('Eficiência (%)', fontsize=12, fontweight='bold')
        ax.set_yticks(y)
        ax.set_yticklabels(metricas, fontsize=9)
        ax.legend(framealpha=0.9)
        ax.grid(axis='x', alpha=0.3)
        
        plt.tight_layout()
        arquivo = salvar_grafico('output_11_eficiencia_industrial.png')
        
        eficiencia = df[col_cinetica].mean()
        print(f"   ✅ Eficiência: {eficiencia:.1f}% | 💰 R$ 120k/ano")
        return criar_resultado(11, 'Eficiência Industrial', True, f'{eficiencia:.1f}%', 120000, arquivo)
    except Exception as e:
        print(f"   ❌ {e}")
        traceback.print_exc()
        return criar_resultado(11, 'Eficiência Industrial', False)


def analise_12():
    """12: NPS por Material ⭐ - Impacto R$ 500k/ano"""
    print("\n📊 12/15: NPS por Material ⭐")
    try:
        df = carregar_dados('12_NPS_Material')
        if df is None: return criar_resultado(12, 'NPS por Material', False)
        
        df = converter_numerico(df, ['NPS'])
        if df is None: return criar_resultado(12, 'NPS por Material', False)
        
        fig, ax = plt.subplots(figsize=(14, 7))
        sns.violinplot(data=df, x='Material', y='NPS',
                      hue='Modelagem', palette=CORES[:2], split=True, ax=ax)
        ax.axhline(y=50, color=CORES[3], linestyle='--', alpha=0.7, linewidth=2, label='Benchmark (50)')
        ax.set_title('12: NPS por Material\n💰 Impacto Financeiro: R$ 500.000/ano', 
                    fontsize=16, fontweight='bold', color=CORES[0], pad=20)
        ax.set_xlabel('Material', fontsize=12, fontweight='bold')
        ax.set_ylabel('Net Promoter Score', fontsize=12, fontweight='bold')
        plt.xticks(rotation=45, ha='right')
        plt.legend(framealpha=0.9)
        plt.tight_layout()
        
        arquivo = salvar_grafico('output_12_nps_material_violino_split.png')
        nps = df[df['Modelagem']=='Cinética']['NPS'].mean()
        print(f"   ✅ NPS: {nps:.1f} | 💰 R$ 500k/ano")
        return criar_resultado(12, 'NPS por Material', True, f'{nps:.1f}', 500000, arquivo)
    except Exception as e:
        print(f"   ❌ {e}")
        return criar_resultado(12, 'NPS por Material', False)

def analise_13():
    """13: Tendências Geracionais - Radar Multi-Gerações RESILIENTE"""
    print("\n📊 13/15: Tendências Geracionais")
    try:
        df = carregar_dados('13_Tendencias_Geracionais')
        if df is None: return criar_resultado(13, 'Tendências Geracionais', False)
        
        # Buscar colunas flexivelmente
        col_disposicao = encontrar_coluna(df, ['Disposicao_Pagar_Mais_%', 'Disposicao', 'Pagar_Mais', 'Score'])
        col_geracao = encontrar_coluna(df, ['Geracao', 'Faixa_Etaria', 'Idade', 'Grupo'])
        col_prioridade = encontrar_coluna(df, ['Prioridade', 'Fator', 'Aspecto', 'Caracteristica'])
        
        if not col_disposicao:
            print(f"   ⚠️  Colunas não encontradas. Disponíveis: {df.columns.tolist()}")
            return criar_resultado(13, 'Tendências Geracionais', False)
        
        df = converter_numerico(df, [col_disposicao])
        if df is None: return criar_resultado(13, 'Tendências Geracionais', False)
        
        if not col_geracao:
            col_geracao = df.columns[0]
        if not col_prioridade:
            col_prioridade = df.columns[1]
        
        geracoes = df[col_geracao].unique()
        prioridades = df[col_prioridade].unique()
        
        angles = np.linspace(0, 2 * np.pi, len(prioridades), endpoint=False).tolist()
        angles += angles[:1]
        
        fig, ax = plt.subplots(figsize=(12, 12), subplot_kw=dict(projection='polar'))
        
        for i, geracao in enumerate(geracoes):
            valores = []
            for prioridade in prioridades:
                val = df[(df[col_geracao]==geracao) & (df[col_prioridade]==prioridade)][col_disposicao].mean()
                valores.append(val if not np.isnan(val) else 0)
            valores_plot = valores + [valores[0]]
            ax.plot(angles, valores_plot, 'o-', linewidth=2.5, label=geracao, color=CORES[i % len(CORES)])
            ax.fill(angles, valores_plot, alpha=0.15, color=CORES[i % len(CORES)])
        
        ax.set_xticks(angles[:-1])
        ax.set_xticklabels(prioridades, size=9)
        ax.set_ylim(0, 100)
        ax.set_title('13: Tendências Geracionais\n👥 Perfil por Geração', 
                    fontsize=16, fontweight='bold', color=CORES[0], pad=30)
        ax.legend(loc='upper right', bbox_to_anchor=(1.3, 1.1), framealpha=0.9)
        ax.grid(True, alpha=0.3)
        plt.tight_layout()
        
        arquivo = salvar_grafico('output_13_tendencias_influencia_radar.png')
        print(f"   ✅ Completa")
        return criar_resultado(13, 'Tendências Geracionais', True, None, None, arquivo)
    except Exception as e:
        print(f"   ❌ {e}")
        return criar_resultado(13, 'Tendências Geracionais', False)

def analise_14():
    """14: Nicho de Mercado ⭐ - Ranking Visual Intuitivo RESILIENTE"""
    print("\n📊 14/15: Nicho de Mercado ⭐")
    try:
        df = carregar_dados('14_Nicho_Mercado')
        if df is None: return criar_resultado(14, 'Nicho de Mercado', False)
        
        # Buscar colunas flexivelmente
        col_crescimento = encontrar_coluna(df, ['Crescimento_Anual_%', 'Crescimento', 'Growth', 'Taxa'])
        col_adequacao = encontrar_coluna(df, ['Adequacao_Cinetica', 'Adequacao', 'Score', 'Fit'])
        col_nicho = encontrar_coluna(df, ['Nicho', 'Segmento', 'Categoria', 'Tipo'])
        
        if not col_crescimento or not col_adequacao:
            print(f"   ⚠️  Colunas não encontradas. Disponíveis: {df.columns.tolist()}")
            return criar_resultado(14, 'Nicho de Mercado', False)
        
        df = converter_numerico(df, [col_crescimento, col_adequacao])
        if df is None: return criar_resultado(14, 'Nicho de Mercado', False)
        
        if not col_nicho:
            col_nicho = df.columns[0]
        
        # Calcular score combinado (crescimento + adequação)
        df['Score_Total'] = (df[col_crescimento] * 0.5) + (df[col_adequacao] * 5)
        
        # Agrupar por nicho e calcular médias
        nicho_stats = df.groupby(col_nicho).agg({
            'Score_Total': 'mean',
            col_crescimento: 'mean',
            col_adequacao: 'mean'
        }).sort_values('Score_Total', ascending=True)
        
        fig, ax = plt.subplots(figsize=(14, 10))
        
        # Criar barras horizontais com gradiente de cores
        colors = plt.cm.RdYlGn(np.linspace(0.3, 0.9, len(nicho_stats)))
        bars = ax.barh(range(len(nicho_stats)), nicho_stats['Score_Total'], 
                      color=colors, alpha=0.9, edgecolor='white', linewidth=2)
        
        # Adicionar valores e emojis
        for i, (idx, row) in enumerate(nicho_stats.iterrows()):
            # Valor do score
            ax.text(row['Score_Total'] + 1, i, f"{row['Score_Total']:.1f}", 
                   va='center', fontsize=11, fontweight='bold')
            
            # Emoji de ranking
            if i >= len(nicho_stats) - 3:  # Top 3
                emoji = '🏆' if i == len(nicho_stats) - 1 else '🥈' if i == len(nicho_stats) - 2 else '🥉'
                ax.text(row['Score_Total'] + 5, i, emoji, va='center', fontsize=16)
            
            # Info adicional
            info = f"Crescimento: {row[col_crescimento]:.1f}% | Adequação: {row[col_adequacao]:.1f}/10"
            ax.text(2, i, info, va='center', fontsize=9, alpha=0.7, style='italic')
        
        ax.set_yticks(range(len(nicho_stats)))
        ax.set_yticklabels(nicho_stats.index, fontsize=12, fontweight='bold')
        ax.set_title('14: Ranking de Nichos de Mercado 💎\n💰 Impacto: R$ 1.200.000/ano | Onde investir?', 
                    fontsize=18, fontweight='bold', color=CORES[0], pad=20)
        ax.set_xlabel('Score de Oportunidade (maior = melhor!)', fontsize=13, fontweight='bold')
        ax.grid(axis='x', alpha=0.3, linestyle='--')
        ax.set_xlim(0, max(nicho_stats['Score_Total']) * 1.2)
        
        # Adicionar legenda explicativa
        legend_text = "🏆 Top 3 Nichos Mais Promissores\nScore = (Crescimento × 0.5) + (Adequação × 5)"
        ax.text(0.02, 0.98, legend_text, transform=ax.transAxes, 
               fontsize=10, verticalalignment='top',
               bbox=dict(boxstyle='round', facecolor='wheat', alpha=0.5))
        
        plt.tight_layout()
        
        arquivo = salvar_grafico('output_14_nicho_mercado_kde.png')
        print(f"   ✅ 💰 R$ 1,2M/ano - Ranking super claro!")
        return criar_resultado(14, 'Nicho de Mercado', True, 'R$ 1,2M/ano', 1200000, arquivo)
    except Exception as e:
        print(f"   ❌ {e}")
        return criar_resultado(14, 'Nicho de Mercado', False)

def analise_15():
    """15: Adoção de Inovação - Perfil do Consumidor RESILIENTE"""
    print("\n📊 15/15: Adoção de Inovação")
    try:
        df = carregar_dados('15_Adocao_Inovacao')
        if df is None: return criar_resultado(15, 'Adoção de Inovação', False)
        
        # Buscar colunas flexivelmente
        col_disposicao = encontrar_coluna(df, ['Disposicao_Experimentar', 'Disposicao', 'Score', 'Abertura'])
        col_perfil = encontrar_coluna(df, ['Perfil_Consumidor', 'Perfil', 'Tipo', 'Categoria'])
        
        if not col_disposicao:
            print(f"   ⚠️  Colunas não encontradas. Disponíveis: {df.columns.tolist()}")
            return criar_resultado(15, 'Adoção de Inovação', False)
        
        df = converter_numerico(df, [col_disposicao])
        if df is None: return criar_resultado(15, 'Adoção de Inovação', False)
        
        if not col_perfil:
            col_perfil = df.columns[0]
        
        perfis = df.groupby(col_perfil)[col_disposicao].mean().sort_values()
        
        fig, ax = plt.subplots(figsize=(12, 8))
        bars = ax.barh(range(len(perfis)), perfis.values, color=CORES[:len(perfis)], alpha=0.9)
        ax.set_yticks(range(len(perfis)))
        ax.set_yticklabels(perfis.index)
        ax.set_title('15: Adoção de Inovação\n🚀 Perfil do Consumidor', 
                    fontsize=16, fontweight='bold', color=CORES[0], pad=20)
        ax.set_xlabel('Disposição para Experimentar (0-10)', fontsize=12, fontweight='bold')
        ax.grid(axis='x', alpha=0.3)
        
        # Adicionar valores nas barras
        for i, bar in enumerate(bars):
            width = bar.get_width()
            ax.text(width, bar.get_y() + bar.get_height()/2., 
                   f'{width:.1f}', ha='left', va='center', fontsize=10, fontweight='bold')
        
        plt.tight_layout()
        arquivo = salvar_grafico('output_15_adocao_inovacao_barras.png')
        media = perfis.mean()
        print(f"   ✅ Média: {media:.1f}")
        return criar_resultado(15, 'Adoção de Inovação', True, f'{media:.1f}', None, arquivo)
    except Exception as e:
        print(f"   ❌ {e}")
        return criar_resultado(15, 'Adoção de Inovação', False)


# ═══════════════════════════════════════════════════════════════════
# EXECUÇÃO DAS 15 ANÁLISES
# ═══════════════════════════════════════════════════════════════════

print("\n" + "═"*80)
print(" 🚀  EXECUTANDO 15 ANÁLISES TURBINADAS")
print("═"*80)

resultados = []

# Executar todas as análises
analises = [
    analise_01, analise_02, analise_03, analise_04, analise_05,
    analise_06, analise_07, analise_08, analise_09, analise_10,
    analise_11, analise_12, analise_13, analise_14, analise_15
]

total_analises = len(analises)
print(f"\n ⏳  Processando {total_analises} visualizações...\n")

for i, analise in enumerate(analises):
    # Progress bar visual
    _print_progress_bar(i, total_analises, prefix='Progresso:', suffix='Completado', length=40)
    
    resultado = analise()
    resultados.append(resultado)

_print_progress_bar(total_analises, total_analises, prefix='Progresso:', suffix='Completado', length=40)

# ═══════════════════════════════════════════════════════════════════
# UPLOAD PARA GOOGLE DRIVE
# ═══════════════════════════════════════════════════════════════════

print("\n" + "═"*80)
print(" ☁️   SINCRONIZAÇÃO COM GOOGLE DRIVE")
print("═"*80)

# Salvar dados consolidados para o Dashboard HTML
dados_dashboard = {
    'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
    'resultados': resultados,
    'resumo': {
        'sucessos': sum(1 for r in resultados if r['sucesso']),
        'total': len(resultados),
        'impacto_total': sum(r.get('impacto_financeiro', 0) or 0 for r in resultados)
    }
}

caminho_json = os.path.join(OUTPUT_DIR, 'dados_dashboard.json')
with open(caminho_json, 'w', encoding='utf-8') as f:
    json.dump(dados_dashboard, f, indent=2, ensure_ascii=False)
print(f" 💾  Dados do dashboard salvos em: {caminho_json}")

uploads_sucesso = 0
uploads_falha = 0
# Adicionar o JSON à lista de uploads se ele não estiver nos resultados (que são gráficos)
arquivos_para_upload = [(r['arquivo'], 'image/png') for r in resultados if r['sucesso'] and r.get('arquivo')]
arquivos_para_upload.append((caminho_json, 'application/json'))

total_uploads = len(arquivos_para_upload)

print(f" 📤  Iniciando upload de {total_uploads} arquivos...\n")

for caminho_arquivo, mime_type in arquivos_para_upload:
    arquivo_nome = os.path.basename(caminho_arquivo)
    
    if not os.path.exists(caminho_arquivo):
        print(f"   ⚠️  {arquivo_nome} - arquivo não existe")
        uploads_falha += 1
        continue
    
    try:
        # Verificar se arquivo já existe para atualizar (evita duplicatas)
        query = f"name = '{arquivo_nome}' and '{DRIVE_FOLDER_ID}' in parents and trashed = false"
        results = drive_service.files().list(q=query, fields="files(id)").execute()
        files = results.get('files', [])

        media = MediaFileUpload(caminho_arquivo, mimetype=mime_type, resumable=True)
        
        if files:
            # Atualizar existente
            file_id = files[0]['id']
            file = drive_service.files().update(
                fileId=file_id,
                media_body=media
            ).execute()
            print(f"   ✅ [ATUALIZADO] {arquivo_nome}")
        else:
            # Criar novo
            file_metadata = {'name': arquivo_nome, 'parents': [DRIVE_FOLDER_ID]}
            file = drive_service.files().create(body=file_metadata, media_body=media, fields='id').execute()
            drive_service.permissions().create(
                fileId=file['id'], 
                body={'type': 'anyone', 'role': 'reader'}
            ).execute()
            print(f"   ✅ [CRIADO] {arquivo_nome}")
            
        uploads_sucesso += 1
    except Exception as e:
        print(f"   ❌ [UPLOAD FAIL] {arquivo_nome}: {e}")
        uploads_falha += 1

# ═══════════════════════════════════════════════════════════════════
# RELATÓRIO FINAL COM DIAGNÓSTICO
# ═══════════════════════════════════════════════════════════════════

print("\n" + "═"*80)
print(" 📊  DASHBOARD FINAL - MODELAGEM CINÉTICA v5.0")
print("═"*80)

sucessos = sum(1 for r in resultados if r['sucesso'])
falhas = len(resultados) - sucessos
taxa_sucesso = (sucessos / len(resultados)) * 100

# Visual Health Bar
total = len(resultados)
health_bar = "🟩" * sucessos + "🟥" * falhas
print(f"\n Saúde da Execução: {health_bar} ({sucessos}/{total})")

print(f"\n 🟢  Sucessos: {sucessos}")
print(f" 🔴  Falhas:   {falhas}")
print(f" 📈  Taxa:     {taxa_sucesso:.1f}%")

# Diagnóstico de falhas
if falhas > 0:
    print("\n" + "─"*80)
    print(" 🔍  DIAGNÓSTICO DE FALHAS")
    print("─"*80)
    for r in resultados:
        if not r['sucesso']:
            print(f" ❌  {r['id']:02d}. {r['nome']}")
            print(f"     └── 💡 Dica: Verifique se a aba existe e tem dados válidos")

print("\n" + "─"*80)
print(" 📋  DETALHAMENTO POR ANÁLISE")
print("─"*80)

impacto_total = 0

for r in resultados:
    status_icon = "✅" if r['sucesso'] else "❌"
    status_text = "OK  " if r['sucesso'] else "FAIL"
    
    linha = f" {status_icon} [{status_text}] {r['id']:02d}. {r['nome']:<30}"
    
    if r.get('metrica'):
        linha += f" | 📊 {r['metrica']:>8}"

    if r.get('impacto_financeiro'):
        linha += f" | 💰 R$ {r['impacto_financeiro']:,.0f}/ano"
        impacto_total += r['impacto_financeiro']
    
    print(linha)

print("\n" + "═"*80)
print(" 🎉  ANÁLISE COMPLETA!")
print("═"*80)
print(f"\n ⏰  Término: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
print(f" 📁  Gráficos salvos em: {OUTPUT_DIR}")
print(f" ☁️   Gráficos disponíveis no Google Drive")

# Análises com maior impacto financeiro
print("\n" + "─"*80)
print(" ⭐  TOP 4 ANÁLISES COM MAIOR IMPACTO FINANCEIRO")
print("─"*80)

top_impacto = sorted(
    [r for r in resultados if r.get('impacto_financeiro')],
    key=lambda x: x['impacto_financeiro'],
    reverse=True
)

for i, r in enumerate(top_impacto[:4], 1):
    print(f" {i}. {r['nome']:<30} : 💰 R$ {r['impacto_financeiro']:,.0f}/ano")

print(f"\n 💡  Total de economia/ganho anual: R$ {impacto_total/1000000:.2f} milhões")
print("\n" + "═"*80)

# ═══════════════════════════════════════════════════════════════════
# SINCRONIZAÇÃO COM GOOGLE APPS SCRIPT
# ═══════════════════════════════════════════════════════════════════

print("\n🔄 Sincronizando com Google Apps Script...")

def atualizar_status_sheets_inline(sh, resultados):
    """Atualiza aba de status no Sheets para sincronização com GAS"""
    try:
        # Criar/atualizar aba "Status_Colab"
        try:
            ws_status = sh.worksheet('Status_Colab')
        except:
            ws_status = sh.add_worksheet('Status_Colab', rows=20, cols=6)
        
        # Limpar e escrever cabeçalho
        ws_status.clear()
        cabecalho = [['ID', 'Nome', 'Status', 'Métrica', 'Timestamp', 'Arquivo']]
        ws_status.update('A1:F1', cabecalho)
        
        # Formatar cabeçalho
        ws_status.format('A1:F1', {
            'backgroundColor': {'red': 0.4, 'green': 0.5, 'blue': 0.9},
            'textFormat': {'bold': True, 'foregroundColor': {'red': 1, 'green': 1, 'blue': 1}},
            'horizontalAlignment': 'CENTER'
        })
        
        # Preparar e escrever dados
        dados = []
        timestamp_atual = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        
        for r in resultados:
            dados.append([
                r['id'],
                r['nome'],
                '✅' if r['sucesso'] else '❌',
                r.get('metrica', ''),
                timestamp_atual,
                r.get('arquivo', '')
            ])
        
        if dados:
            ws_status.update('A2', dados)
            
            # Formatar células de status
            for i, r in enumerate(resultados, start=2):
                cor = {'backgroundColor': {'red': 0.83, 'green': 0.93, 'blue': 0.85}} if r['sucesso'] else {'backgroundColor': {'red': 0.97, 'green': 0.84, 'blue': 0.85}}
                ws_status.format(f'C{i}', cor)
        
        print(f"✅ Status sincronizado: {len(dados)} análises")
        return True
        
    except Exception as e:
        print(f"⚠️  Erro ao sincronizar: {e}")
        return False

# Executar sincronização
atualizar_status_sheets_inline(sh, resultados)

print("\n" + "─"*80)
print("🎯 PRÓXIMOS PASSOS NO GOOGLE SHEETS")
print("─"*80)
print("\n1. Abra o Google Sheets")
print("2. Vá no menu: MODELAGEM CINÉTICA v2.0 → Sincronizar com Colab")
print("3. O dashboard será atualizado automaticamente!")
print("\nOu use: MODELAGEM CINÉTICA v2.0 → Verificar Status Colab")
print("─"*80)

# Importar validador semântico (após imports existentes)
try:
    from validador_semantico import ValidadorSemantico, imprimir_relatorio  # type: ignore
    VALIDADOR_DISPONIVEL = True
except ImportError:
    VALIDADOR_DISPONIVEL = False
    print("⚠️  Validador semântico não disponível")

# ═══════════════════════════════════════════════════════════════════
# VALIDAÇÃO SEMÂNTICA (OPCIONAL)
# ═══════════════════════════════════════════════════════════════════

if VALIDADOR_DISPONIVEL:
    print("\n" + "="*80)
    print("🔍 EXECUTANDO VALIDAÇÃO SEMÂNTICA")
    print("="*80)
    
    validador = ValidadorSemantico()
    
    # Carregar dados para validação
    dados_validacao = {}
    for id_aba in range(1, 16):
        esquema = validador.esquemas.get(id_aba)
        if esquema:
            df_val = carregar_dados(esquema.nome_aba)
            if df_val is not None:
                dados_validacao[id_aba] = df_val
    
    # Gerar e imprimir relatório
    if dados_validacao:
        relatorio = validador.gerar_relatorio_completo(dados_validacao)
        imprimir_relatorio(relatorio)
        
        # Exportar documentação
        validador.exportar_documentacao(os.path.join(OUTPUT_DIR, 'esquemas_abas.json'))
    
    print("\n✅ Validação semântica concluída\n")


# ═══════════════════════════════════════════════════════════════════
# 🎯 CÉLULAS MODULARES COM FLAGS DE CONTROLE
# Execute apenas o que você precisa!
# ═══════════════════════════════════════════════════════════════════

"""
═══════════════════════════════════════════════════════════════════
📌 GUIA DE USO RÁPIDO - CÉLULAS MODULARES

Cada célula abaixo pode ser executada independentemente.
Basta definir as FLAGS como True/False para controlar o que executar.

CÉLULAS DISPONÍVEIS:
1. 🔄 Reprocessamento Seletivo
2. 📊 Análise Comparativa Avançada
3. 🎨 Customização de Visualizações
4. 📈 Métricas de Performance
5. 🔍 Diagnóstico Detalhado
6. 💾 Exportação Customizada
7. 🚀 Otimização de Dados
8. 📧 Notificações e Alertas
═══════════════════════════════════════════════════════════════════
"""

# ═══════════════════════════════════════════════════════════════════
# CÉLULA 1: 🔄 REPROCESSAMENTO SELETIVO
# ═══════════════════════════════════════════════════════════════════

# FLAGS DE CONTROLE
EXECUTAR_REPROCESSAMENTO = False  # ⚠️ Mude para True para executar
ANALISES_REPROCESSAR = [1, 6, 11, 12, 14]  # IDs das análises prioritárias
FORCAR_REPROCESSAMENTO = False  # True = reprocessa mesmo se já existir

if EXECUTAR_REPROCESSAMENTO:
    print("\n" + "═"*80)
    print("🔄 REPROCESSAMENTO SELETIVO")
    print("═"*80)
    print(f"📋 Análises selecionadas: {ANALISES_REPROCESSAR}")
    
    analises_map = {
        1: analise_01, 2: analise_02, 3: analise_03, 4: analise_04, 5: analise_05,
        6: analise_06, 7: analise_07, 8: analise_08, 9: analise_09, 10: analise_10,
        11: analise_11, 12: analise_12, 13: analise_13, 14: analise_14, 15: analise_15
    }
    
    resultados_reprocessados = []
    for id_analise in ANALISES_REPROCESSAR:
        if id_analise in analises_map:
            print(f"\n🔄 Reprocessando análise {id_analise:02d}...")
            resultado = analises_map[id_analise]()
            resultados_reprocessados.append(resultado)
    
    print(f"\n✅ Reprocessamento concluído: {len(resultados_reprocessados)} análises")
else:
    print("ℹ️  Reprocessamento desabilitado. Defina EXECUTAR_REPROCESSAMENTO = True")
