# THE VISION PROCUREMENT
## Protocolo de colaboração entre IAs

### Responsabilidades

ChatGPT:
- Direcção criativa e UX/UI
- Design System
- Wireframes e especificações
- Revisão visual e recomendações

Claude Code:
- Arquitectura técnica e implementação
- Frontend e backend
- Base de dados e integrações
- Testes, segurança e optimização

Product Owner:
- Aprova decisões de produto e design
- Define prioridades
- Autoriza alterações significativas

### Regras obrigatórias

1. Antes de implementar uma interface, ler:
   - docs/collaboration/DESIGN_SYSTEM.md
   - docs/collaboration/APPROVED_DECISIONS.md
   - A especificação correspondente em design-specs/

2. Não alterar decisões visuais aprovadas sem autorização do Product Owner.

3. Se existir conflito entre design e implementação técnica, documentar o problema e propor alternativas.

4. Reutilizar componentes e tokens existentes.

5. Não inventar preços, fornecedores, disponibilidade ou informações comerciais.

6. Não implementar um motor de cálculo logístico automático nesta fase.

7. Depois de implementar:
   - Executar os testes pertinentes.
   - Capturar a interface em desktop e mobile.
   - Descrever os ficheiros modificados.
   - Registar funcionalidades incompletas.
   - Produzir um relatório de implementação.

8. Guardar o relatório em: docs/collaboration/implementation-reports/

9. Não considerar uma interface visualmente aprovada apenas porque compila ou passa nos testes automatizados.

10. Preservar o código e as funcionalidades existentes fora do âmbito da tarefa.
