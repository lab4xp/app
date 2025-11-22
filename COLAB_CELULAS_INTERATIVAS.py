"""
═══════════════════════════════════════════════════════════════════
🎨 CÉLULAS INTERATIVAS - ADICIONE AO FINAL DO COLAB.PY
═══════════════════════════════════════════════════════════════════

INSTRUÇÕES:
1. Copie estas células para o final do seu notebook COLAB.py
2. Use os gatilhos (flags) para controlar o que executar
3. Execute apenas as células que você precisa

GATILHOS DISPONÍVEIS:
- EXECUTAR_INTERFACE_GRADIO = True/False
- EXECUTAR_ANALISE_IA = True/False
- EXECUTAR_RELATORIO_EXECUTIVO = True/False
- EXECUTAR_COMPARACAO = True/False

═══════════════════════════════════════════════════════════════════
"""

# ═══════════════════════════════════════════════════════════════════
# 🎛️ GATILHOS - CONFIGURE O QUE EXECUTAR
# ═══════════════════════════════════════════════════════════════════

# Defina True para executar, False para pular
EXECUTAR_INTERFACE_GRADIO = False      # Interface visual interativa
EXECUTAR_ANALISE_IA = False            # Análise de gráficos com IA
EXECUTAR_RELATORIO_EXECUTIVO = False   # Relatório executivo completo
EXECUTAR_COMPARACAO = False            # Comparar duas análises

# ═══════════════════════════════════════════════════════════════════
# 📦 CÉLULA 1: INSTALAÇÃO DE DEPENDÊNCIAS (Execute uma vez)
# ═══════════════════════════════════════════════════════════════════

if any([EXECUTAR_INTERFACE_GRADIO, EXECUTAR_ANALISE_IA, EXECUTAR_RELATORIO_EXECUTIVO, EXECUTAR_COMPARACAO]):
    print("📦 Instalando dependências para recursos interativos...")
    import os
    os.system('pip install -q gradio google-generativeai pillow')
    print("✅ Dependências instaladas!")

# ═══════════════════════════════════════════════════════════════════
# 🤖 CÉLULA 2: CONFIGURAÇÃO DA IA
# ═══════════════════════════════════════════════════════════════════

if any([EXECUTAR_ANALISE_IA, EXECUTAR_RELATORIO_EXECUTIVO, EXECUTAR_COMPARACAO]):
    print("\n🤖 Configurando Google GenAI...")
    
    try:
        import google.generativeai as genai
        from google.colab import userdata
        from PIL import Image
        
        # Tentar obter API key dos secrets
        try:
            GEMINI_API_KEY = userdata.get('GEMINI_API_KEY')
            genai.configure(api_key=GEMINI_API_KEY)
            model = genai.GenerativeModel('gemini-2.0-flash-exp')
            print("✅ Google GenAI configurado!")
            IA_DISPONIVEL = True
        except:
            print("⚠️  Configure GEMINI_API_KEY nos secrets do Colab")
            print("   1. Clique no ícone 🔑 na barra lateral")
            print("   2. Adicione: Nome='GEMINI_API_KEY', Valor=sua_api_key")
            print("   3. Obtenha em: https://makersuite.google.com/app/apikey")
            IA_DISPONIVEL = False
            model = None
    except ImportError:
        print("❌ Erro ao importar bibliotecas de IA")
        IA_DISPONIVEL = False
        model = None

# ═══════════════════════════════════════════════════════════════════
# 🎨 CÉLULA 3: INTERFACE GRADIO INTERATIVA
# ═══════════════════════════════════════════════════════════════════

if EXECUTAR_INTERFACE_GRADIO:
    print("\n" + "="*80)
    print("🎨 LANÇANDO INTERFACE GRADIO INTERATIVA")
    print("="*80)
    
    import gradio as gr
    
    # Lista de análises
    ANALISES = [
        "01. Conforto Sensorial",
        "02. Espessura e Clima",
        "03. Fatores de Decisão",
        "04. Preferência de Corte",
        "05. Distribuição de Preço",
        "06. Motivos de Devolução (R$ 700k/ano)",
        "07. Perfil Ergonômico Blusa",
        "08. Perfil Ergonômico Calça",
        "09. Amplitude de Movimento",
        "10. Conforto em Movimento",
        "11. Eficiência Industrial (R$ 120k/ano)",
        "12. NPS por Material (R$ 500k/ano)",
        "13. Tendências Geracionais",
        "14. Nicho de Mercado (R$ 1.2M/ano)",
        "15. Adoção de Inovação"
    ]
    
    def carregar_grafico(analise_selecionada):
        """Carrega gráfico da análise"""
        try:
            num = analise_selecionada.split('.')[0]
            grafico_path = f"{OUTPUT_DIR}/analise_{num.zfill(2)}.png"
            
            if os.path.exists(grafico_path):
                return grafico_path
            else:
                return None
        except:
            return None
    
    def analisar_com_ia(analise, pergunta):
        """Analisa gráfico com IA"""
        if not IA_DISPONIVEL or not model:
            return "❌ Configure GEMINI_API_KEY nos secrets para usar IA"
        
        grafico = carregar_grafico(analise)
        if not grafico:
            return "❌ Gráfico não encontrado. Execute primeiro as análises principais."
        
        try:
            img = Image.open(grafico)
            
            if not pergunta:
                pergunta = "Quais são os principais insights deste gráfico?"
            
            prompt = f"""
            Você é um especialista em análise de dados de moda e modelagem de roupas.
            
            Analise este gráfico e responda: {pergunta}
            
            Forneça uma resposta:
            - Clara e objetiva (máximo 300 palavras)
            - Com insights acionáveis
            - Destacando padrões importantes
            - Sugerindo próximos passos
            
            Use emojis para tornar a resposta mais visual.
            """
            
            response = model.generate_content([prompt, img])
            return response.text
            
        except Exception as e:
            return f"❌ Erro na análise: {str(e)}"
    
    def listar_graficos():
        """Lista todos os gráficos disponíveis"""
        disponiveis = []
        for i in range(1, 16):
            path = f"{OUTPUT_DIR}/analise_{i:02d}.png"
            if os.path.exists(path):
                disponiveis.append(f"✅ {ANALISES[i-1]}")
            else:
                disponiveis.append(f"❌ {ANALISES[i-1]}")
        return "\n".join(disponiveis)
    
    # Criar interface
    with gr.Blocks(
        title="Modelagem Cinética - Análise Interativa",
        theme=gr.themes.Soft(primary_hue="purple")
    ) as interface:
        
        gr.Markdown("""
        # 🎨 Modelagem Cinética - Análise Interativa
        ### Explore suas análises com visualizações e IA
        """)
        
        with gr.Tabs():
            # ABA 1: Visualizar Gráficos
            with gr.Tab("📊 Visualizar"):
                gr.Markdown("### Selecione uma análise para visualizar")
                
                analise_dropdown = gr.Dropdown(
                    choices=ANALISES,
                    label="Análise",
                    value=ANALISES[0]
                )
                
                btn_carregar = gr.Button("🔄 Carregar Gráfico", variant="primary")
                
                grafico_output = gr.Image(label="Gráfico", type="filepath")
                
                btn_carregar.click(
                    fn=carregar_grafico,
                    inputs=[analise_dropdown],
                    outputs=[grafico_output]
                )
            
            # ABA 2: Análise com IA
            with gr.Tab("🤖 Análise com IA"):
                gr.Markdown("### Faça perguntas sobre qualquer análise")
                
                analise_ia = gr.Dropdown(
                    choices=ANALISES,
                    label="Selecione a análise",
                    value=ANALISES[0]
                )
                
                pergunta_input = gr.Textbox(
                    label="Sua pergunta",
                    placeholder="Ex: Quais são os principais insights? Como isso impacta o negócio?",
                    lines=3
                )
                
                exemplos_perguntas = gr.Markdown("""
                **💡 Exemplos de perguntas:**
                - Quais são os 3 principais insights?
                - Como isso impacta financeiramente o negócio?
                - Que ações você recomenda com base nestes dados?
                - Existe algum padrão surpreendente?
                - Como isso se compara com o mercado?
                """)
                
                btn_analisar = gr.Button("🔍 Analisar com IA", variant="primary", size="lg")
                
                resposta_ia = gr.Markdown(label="Resposta da IA")
                
                btn_analisar.click(
                    fn=analisar_com_ia,
                    inputs=[analise_ia, pergunta_input],
                    outputs=[resposta_ia]
                )
            
            # ABA 3: Status
            with gr.Tab("📋 Status"):
                gr.Markdown("### Gráficos disponíveis")
                
                btn_status = gr.Button("🔄 Atualizar Status")
                
                status_output = gr.Textbox(
                    label="Status dos Gráficos",
                    lines=20,
                    interactive=False
                )
                
                btn_status.click(
                    fn=listar_graficos,
                    inputs=[],
                    outputs=[status_output]
                )
        
        gr.Markdown("""
        ---
        💡 **Dica**: Configure `GEMINI_API_KEY` nos secrets (🔑) para habilitar análises com IA
        
        🚀 **Deploy**: Clique em "Deploy to Cloud Run" no topo para publicar esta interface
        """)
    
    # Lançar interface
    print("\n🚀 Lançando interface...")
    interface.launch(
        share=True,      # Criar link público
        debug=True,
        show_error=True,
        inline=False     # Abrir em nova aba
    )
    
    print("\n✅ Interface disponível!")
    print("🌐 Use o link público para compartilhar")

# ═══════════════════════════════════════════════════════════════════
# 🔍 CÉLULA 4: ANÁLISE RÁPIDA COM IA
# ═══════════════════════════════════════════════════════════════════

if EXECUTAR_ANALISE_IA:
    print("\n" + "="*80)
    print("🔍 ANÁLISE RÁPIDA COM IA")
    print("="*80)
    
    if not IA_DISPONIVEL or not model:
        print("❌ Configure GEMINI_API_KEY nos secrets para usar esta funcionalidade")
    else:
        # Configurar qual análise analisar
        ANALISE_NUMERO = 6  # 🔧 ALTERE AQUI: número da análise (1-15)
        PERGUNTA = "Quais são os 3 principais insights e 2 ações recomendadas?"  # 🔧 ALTERE AQUI
        
        grafico_path = f"{OUTPUT_DIR}/analise_{ANALISE_NUMERO:02d}.png"
        
        if os.path.exists(grafico_path):
            print(f"\n📊 Analisando: Análise {ANALISE_NUMERO:02d}")
            print(f"❓ Pergunta: {PERGUNTA}\n")
            
            try:
                img = Image.open(grafico_path)
                
                prompt = f"""
                Você é um especialista em análise de dados de moda.
                
                Analise este gráfico e responda: {PERGUNTA}
                
                Seja específico, use dados do gráfico e forneça insights acionáveis.
                Máximo 250 palavras.
                """
                
                response = model.generate_content([prompt, img])
                
                print("🤖 RESPOSTA DA IA:")
                print("─"*80)
                print(response.text)
                print("─"*80)
                
            except Exception as e:
                print(f"❌ Erro: {e}")
        else:
            print(f"❌ Gráfico não encontrado: {grafico_path}")
            print("   Execute primeiro as análises principais")

# ═══════════════════════════════════════════════════════════════════
# 📄 CÉLULA 5: RELATÓRIO EXECUTIVO COMPLETO
# ═══════════════════════════════════════════════════════════════════

if EXECUTAR_RELATORIO_EXECUTIVO:
    print("\n" + "="*80)
    print("📄 GERANDO RELATÓRIO EXECUTIVO COMPLETO")
    print("="*80)
    
    if not IA_DISPONIVEL or not model:
        print("❌ Configure GEMINI_API_KEY nos secrets")
    else:
        # Coletar dados de todas as análises
        dados_resumo = """
        ANÁLISES DE MODELAGEM CINÉTICA - RESUMO EXECUTIVO
        
        ## Impactos Financeiros Identificados:
        
        1. Redução de Devoluções (Análise 06): R$ 700.000/ano
           - Modelagem cinética reduz devoluções em 50%
           - Principais motivos: ajuste inadequado, desconforto
        
        2. Eficiência Industrial (Análise 11): R$ 120.000/ano
           - Otimização de processos produtivos
           - Redução de retrabalho
        
        3. Fidelização via NPS (Análise 12): R$ 500.000/ano
           - NPS médio: Cinética 9.2 vs Tradicional 7.5
           - Maior recompra e recomendação
        
        4. Nicho de Mercado (Análise 14): R$ 1.200.000/ano
           - Segmentos premium e performance
           - Diferenciação competitiva
        
        TOTAL ESTIMADO: R$ 2.520.000/ano
        
        ## Principais Descobertas:
        
        - Conforto sensorial 23% superior (Análise 01)
        - Adaptação climática melhorada (Análise 02)
        - Amplitude de movimento +35% (Análise 09)
        - Satisfação geral: 8.9 vs 7.3 (tradicional)
        
        ## Segmentos Prioritários:
        
        - Mulheres 25-45 anos, classes A/B
        - Profissionais ativas (trabalho + esporte)
        - Regiões: Sudeste e Sul (maior poder aquisitivo)
        """
        
        try:
            prompt = """
            Você é um consultor de negócios especializado em moda.
            
            Com base nestes dados de análise de modelagem cinética vs tradicional,
            crie um RELATÓRIO EXECUTIVO profissional com:
            
            ## 📊 RESUMO EXECUTIVO
            - Principais descobertas (3-5 pontos-chave)
            - Contexto de mercado
            
            ## 💰 ANÁLISE FINANCEIRA
            - ROI estimado
            - Payback period
            - Projeção 3 anos
            
            ## 🎯 RECOMENDAÇÕES ESTRATÉGICAS
            - Top 5 ações prioritárias
            - Timeline de implementação (curto/médio/longo prazo)
            - Recursos necessários
            
            ## ⚠️ RISCOS E MITIGAÇÃO
            - Principais riscos
            - Estratégias de mitigação
            
            ## 📈 PRÓXIMOS PASSOS
            - Roadmap de 90 dias
            
            Use formatação markdown, seja objetivo e baseie-se nos dados fornecidos.
            Máximo 800 palavras.
            """
            
            response = model.generate_content([prompt, dados_resumo])
            
            print("\n📄 RELATÓRIO EXECUTIVO:")
            print("="*80)
            print(response.text)
            print("="*80)
            
            # Salvar relatório
            relatorio_path = f"{OUTPUT_DIR}/relatorio_executivo.md"
            with open(relatorio_path, 'w', encoding='utf-8') as f:
                f.write(f"# Relatório Executivo - Modelagem Cinética\n\n")
                f.write(f"**Data**: {datetime.now().strftime('%d/%m/%Y %H:%M')}\n\n")
                f.write(response.text)
            
            print(f"\n✅ Relatório salvo em: {relatorio_path}")
            
        except Exception as e:
            print(f"❌ Erro ao gerar relatório: {e}")

# ═══════════════════════════════════════════════════════════════════
# ⚖️ CÉLULA 6: COMPARAR DUAS ANÁLISES
# ═══════════════════════════════════════════════════════════════════

if EXECUTAR_COMPARACAO:
    print("\n" + "="*80)
    print("⚖️ COMPARAÇÃO DE ANÁLISES")
    print("="*80)
    
    if not IA_DISPONIVEL or not model:
        print("❌ Configure GEMINI_API_KEY nos secrets")
    else:
        # Configurar quais análises comparar
        ANALISE_1 = 6   # 🔧 ALTERE AQUI: primeira análise
        ANALISE_2 = 12  # 🔧 ALTERE AQUI: segunda análise
        
        grafico1_path = f"{OUTPUT_DIR}/analise_{ANALISE_1:02d}.png"
        grafico2_path = f"{OUTPUT_DIR}/analise_{ANALISE_2:02d}.png"
        
        if os.path.exists(grafico1_path) and os.path.exists(grafico2_path):
            print(f"\n📊 Comparando:")
            print(f"   Análise {ANALISE_1:02d} vs Análise {ANALISE_2:02d}\n")
            
            try:
                img1 = Image.open(grafico1_path)
                img2 = Image.open(grafico2_path)
                
                prompt = """
                Compare estes dois gráficos de análise de modelagem de roupas.
                
                Forneça:
                
                ## 🔍 Principais Diferenças
                - O que cada gráfico mostra de único
                
                ## 📊 Padrões Comuns
                - Tendências que aparecem em ambos
                
                ## 💡 Insights Estratégicos
                - Como essas análises se complementam
                - O que isso significa para o negócio
                
                ## 🎯 Recomendações
                - Ações específicas baseadas na comparação
                
                Seja específico e use dados quando possível.
                Máximo 400 palavras.
                """
                
                response = model.generate_content([prompt, img1, img2])
                
                print("🤖 COMPARAÇÃO:")
                print("─"*80)
                print(response.text)
                print("─"*80)
                
            except Exception as e:
                print(f"❌ Erro: {e}")
        else:
            print(f"❌ Um ou mais gráficos não encontrados")
            print(f"   Análise {ANALISE_1:02d}: {'✅' if os.path.exists(grafico1_path) else '❌'}")
            print(f"   Análise {ANALISE_2:02d}: {'✅' if os.path.exists(grafico2_path) else '❌'}")

# ═══════════════════════════════════════════════════════════════════
# 📝 CÉLULA 7: RESUMO FINAL
# ═══════════════════════════════════════════════════════════════════

if any([EXECUTAR_INTERFACE_GRADIO, EXECUTAR_ANALISE_IA, EXECUTAR_RELATORIO_EXECUTIVO, EXECUTAR_COMPARACAO]):
    print("\n" + "="*80)
    print("✅ RECURSOS INTERATIVOS EXECUTADOS")
    print("="*80)
    
    print("\n📋 O que foi executado:")
    if EXECUTAR_INTERFACE_GRADIO:
        print("   ✅ Interface Gradio lançada")
    if EXECUTAR_ANALISE_IA:
        print("   ✅ Análise rápida com IA")
    if EXECUTAR_RELATORIO_EXECUTIVO:
        print("   ✅ Relatório executivo gerado")
    if EXECUTAR_COMPARACAO:
        print("   ✅ Comparação de análises")
    
    print("\n💡 Próximos passos:")
    print("   1. Explore a interface Gradio (se lançada)")
    print("   2. Ajuste os gatilhos para executar outras funcionalidades")
    print("   3. Configure GEMINI_API_KEY para usar IA")
    print("   4. Deploy para Cloud Run (botão no topo da interface)")
    
    print("\n" + "="*80)

"""
═══════════════════════════════════════════════════════════════════
📚 GUIA DE USO RÁPIDO
═══════════════════════════════════════════════════════════════════

1. COPIE ESTAS CÉLULAS para o final do seu COLAB.py

2. CONFIGURE OS GATILHOS no topo:
   EXECUTAR_INTERFACE_GRADIO = True    # Para interface visual
   EXECUTAR_ANALISE_IA = True          # Para análise rápida
   etc.

3. EXECUTE AS CÉLULAS que você ativou

4. EXEMPLOS DE USO:

   # Apenas interface Gradio:
   EXECUTAR_INTERFACE_GRADIO = True
   (demais = False)
   
   # Análise rápida de um gráfico específico:
   EXECUTAR_ANALISE_IA = True
   ANALISE_NUMERO = 6  # Motivos de Devolução
   
   # Relatório executivo completo:
   EXECUTAR_RELATORIO_EXECUTIVO = True
   
   # Comparar duas análises:
   EXECUTAR_COMPARACAO = True
   ANALISE_1 = 6   # Devoluções
   ANALISE_2 = 12  # NPS

═══════════════════════════════════════════════════════════════════
"""
