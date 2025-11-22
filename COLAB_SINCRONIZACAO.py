"""
═══════════════════════════════════════════════════════════════════
SINCRONIZAÇÃO COLAB → GAS
Funções para comunicação bidirecional via Google Sheets
═══════════════════════════════════════════════════════════════════
"""

def atualizar_status_sheets(sh, resultados):
    """
    Atualiza aba de status no Sheets para sincronização com GAS
    
    Args:
        sh: Objeto spreadsheet do gspread
        resultados: Lista de dicionários com resultados das análises
    
    Returns:
        bool: True se sucesso, False se erro
    """
    try:
        print("\n🔄 Atualizando status no Sheets para sincronização com GAS...")
        
        # Criar/atualizar aba "Status_Colab"
        try:
            ws_status = sh.worksheet('Status_Colab')
            print("   ℹ️  Aba Status_Colab encontrada, atualizando...")
        except:
            ws_status = sh.add_worksheet('Status_Colab', rows=20, cols=6)
            print("   ✅ Aba Status_Colab criada")
        
        # Limpar conteúdo anterior
        ws_status.clear()
        
        # Escrever cabeçalho
        cabecalho = [
            'ID', 
            'Nome', 
            'Status', 
            'Métrica', 
            'Timestamp',
            'Arquivo'
        ]
        ws_status.update('A1:F1', [cabecalho])
        
        # Formatar cabeçalho
        ws_status.format('A1:F1', {
            'backgroundColor': {'red': 0.4, 'green': 0.5, 'blue': 0.9},
            'textFormat': {'bold': True, 'foregroundColor': {'red': 1, 'green': 1, 'blue': 1}},
            'horizontalAlignment': 'CENTER'
        })
        
        # Preparar dados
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
        
        # Escrever dados
        if dados:
            ws_status.update('A2', dados)
            
            # Formatar células de status
            for i, r in enumerate(resultados, start=2):
                if r['sucesso']:
                    # Verde para sucesso
                    ws_status.format(f'C{i}', {
                        'backgroundColor': {'red': 0.83, 'green': 0.93, 'blue': 0.85},
                        'textFormat': {'foregroundColor': {'red': 0.08, 'green': 0.34, 'blue': 0.14}}
                    })
                else:
                    # Vermelho para falha
                    ws_status.format(f'C{i}', {
                        'backgroundColor': {'red': 0.97, 'green': 0.84, 'blue': 0.85},
                        'textFormat': {'foregroundColor': {'red': 0.45, 'green': 0.11, 'blue': 0.14}}
                    })
        
        # Ajustar largura das colunas
        ws_status.set_column_width('A', 50)   # ID
        ws_status.set_column_width('B', 300)  # Nome
        ws_status.set_column_width('C', 80)   # Status
        ws_status.set_column_width('D', 120)  # Métrica
        ws_status.set_column_width('E', 180)  # Timestamp
        ws_status.set_column_width('F', 250)  # Arquivo
        
        print(f"   ✅ Status atualizado: {len(dados)} análises registradas")
        print(f"   📅 Timestamp: {timestamp_atual}")
        print(f"   💡 Use o menu 'MODELAGEM CINÉTICA v2.0 → Sincronizar com Colab' no Sheets para atualizar o dashboard")
        
        return True
        
    except Exception as e:
        print(f"   ❌ Erro ao atualizar status: {e}")
        import traceback
        traceback.print_exc()
        return False


def verificar_script_id():
    """
    Verifica se SCRIPT_ID está configurado corretamente
    
    Returns:
        tuple: (bool, str) - (válido, mensagem)
    """
    import os
    
    # Tentar obter de variável de ambiente
    script_id = os.getenv('GAS_SCRIPT_ID', None)
    
    if not script_id:
        return False, (
            "⚠️  SCRIPT_ID não configurado!\n"
            "\n"
            "Para ativar comunicação automática com GAS:\n"
            "1. Abra o Editor do Apps Script\n"
            "2. Vá em: Projeto → Configurações\n"
            "3. Copie o 'Script ID'\n"
            "4. Configure: os.environ['GAS_SCRIPT_ID'] = 'SEU_ID_AQUI'\n"
            "\n"
            "Ou use sincronização via Sheets (recomendado)."
        )
    
    # Validar formato básico
    if len(script_id) < 20 or script_id.startswith('AKfycb') == False:
        return False, (
            f"⚠️  SCRIPT_ID parece inválido: {script_id[:20]}...\n"
            "\n"
            "Verifique se copiou o ID correto do Apps Script."
        )
    
    return True, f"✅ SCRIPT_ID configurado: {script_id[:20]}..."


def ativar_apps_script_melhorado(creds):
    """
    Versão melhorada da ativação do Apps Script com validações
    
    Args:
        creds: Credenciais do Google Auth
    
    Returns:
        bool: True se sucesso, False se erro
    """
    import os
    from googleapiclient.discovery import build
    
    try:
        print("\n🔄 Tentando ativar Google Apps Script...")
        
        # Verificar SCRIPT_ID
        valido, mensagem = verificar_script_id()
        print(f"   {mensagem}")
        
        if not valido:
            print("   💡 Continuando sem ativação automática (use sincronização via Sheets)")
            return False
        
        script_id = os.getenv('GAS_SCRIPT_ID')
        
        # Construir serviço do Apps Script API
        script_service = build('script', 'v1', credentials=creds)
        
        # Executar função de inicialização
        request = {
            'function': 'inicializarSistema',  # ✅ Agora existe!
            'parameters': [],
            'devMode': False
        }
        
        print(f"   🔄 Chamando inicializarSistema()...")
        
        response = script_service.scripts().run(
            scriptId=script_id,
            body=request
        ).execute()
        
        if 'error' in response:
            erro = response['error']
            print(f"   ⚠️  Erro ao ativar: {erro.get('message', 'Erro desconhecido')}")
            
            # Dicas baseadas no tipo de erro
            if 'PERMISSION_DENIED' in str(erro):
                print("   💡 Dica: Verifique se a API do Apps Script está habilitada")
                print("   💡 Link: https://script.google.com/home/usersettings")
            elif 'NOT_FOUND' in str(erro):
                print("   💡 Dica: Verifique se o SCRIPT_ID está correto")
            
            return False
        else:
            result = response.get('response', {}).get('result', {})
            print(f"   ✅ Apps Script ativado!")
            
            if isinstance(result, dict):
                print(f"   📊 Spreadsheet ID: {result.get('spreadsheetId', 'N/A')}")
                print(f"   📅 Timestamp: {result.get('timestamp', 'N/A')}")
            
            return True
            
    except Exception as e:
        print(f"   ⚠️  Erro na ativação: {e}")
        print(f"   💡 Use sincronização via Sheets como alternativa")
        return False


# Exemplo de uso no notebook principal:
"""
# Após executar todas as análises:

# 1. Atualizar status no Sheets (RECOMENDADO - sempre funciona)
atualizar_status_sheets(sh, resultados)

# 2. Tentar ativar GAS automaticamente (OPCIONAL - requer configuração)
ativar_apps_script_melhorado(creds)

# 3. Instruções para o usuário
print("\n" + "="*80)
print("🎯 PRÓXIMOS PASSOS")
print("="*80)
print("\n1. Abra o Google Sheets")
print("2. Vá no menu: MODELAGEM CINÉTICA v2.0 → Sincronizar com Colab")
print("3. O dashboard será atualizado automaticamente!")
print("\nOu use: MODELAGEM CINÉTICA v2.0 → Verificar Status Colab")
print("="*80)
"""
