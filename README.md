# Treinaê

App para personal trainers cadastrarem alunos e montarem treinos, sem limite de cadastros.

> **Status:** protótipo em desenvolvimento. Use apenas para testes.

## Funcionalidades

- Tela de login (personal ou aluno), ainda demonstrativa
- Cadastro de alunos com nome, e-mail e objetivo
- Fichas de treino de A a E
- Exercícios com séries, repetições, carga e descanso
- Modo aluno com marcação dos exercícios feitos
- Cronômetro de descanso
- Histórico dos últimos treinos
- Layout em formato de celular

## Como usar

1. Abra o site no navegador.
2. Entre como **Sou personal**, com um e-mail e uma senha de teste de 6 caracteres ou mais.
3. Cadastre um aluno e monte os treinos dele.
4. Toque em **Sair** e entre como **Sou aluno**, com o e-mail cadastrado.

No celular, use a opção **Adicionar à tela inicial** do navegador para criar um atalho.

## Tecnologias

- HTML, CSS e JavaScript, em um único arquivo (`index.html`)
- Armazenamento local do navegador (`localStorage`)
- Fontes Barlow e Barlow Condensed (Google Fonts)

## Limitações atuais

- O login não verifica a senha e não protege os dados.
- Os dados ficam salvos somente no navegador de cada aparelho.
- Não há sincronização entre o personal e o aluno.
- Limpar os dados do navegador apaga os cadastros.

Não coloque senhas reais nem dados de alunos neste repositório.

## Próximos passos

- [ ] Login e banco de dados na nuvem (Supabase)
- [ ] Sincronização entre personal e aluno
- [ ] Biblioteca de exercícios com vídeos
- [ ] Anamnese e avaliação física
- [ ] Pagamentos por Pix
- [ ] Versão para Android e iOS

## Autoria

Desenvolvido por **instagram.com/silaniio**. Todos os direitos reservados.