🏢 Sistema de Gestão: Empresa e Clientes (POO com Atributos Privados)
Este script simula um sistema de cadastro robusto, utilizando JavaScript Moderno (ES6) para gerenciar entidades empresariais e clientes com segurança de dados.

🛠️ Ferramentas Necessárias
Instalação via Terminal (Recomendado)
Visual Studio Code:

Windows: winget install -e --id Microsoft.VisualStudioCode

Linux: sudo snap install --classic code

Git e Node.js (Windows):

Bash
winget install -e --id Git.Git
winget install -e --id OpenJS.NodeJS
Git e Node.js (Linux):

Bash
sudo apt update && sudo apt install git nodejs npm
📥 Configuração
Verifique se as ferramentas estão prontas com o prompt:

Bash
node -v && git --version && code -v
🚀 Como Executar
Abra o terminal na pasta do projeto.

Execute o comando:

Bash
node gestao_empresa.js
🧠 Detalhes Técnicos
Atributos Privados (#): Implementados nas classes Cliente e Empresa para proteger o CPF e CNPJ de modificações externas.

Sets: Utilizados para gerenciar as listas de telefones e clientes, garantindo unicidade.

Getters UC/LC: Métodos para recuperar valores em caixa alta e caixa baixa para todos os atributos.

🔍 Onde está o Easter Egg?
linha 103 e 104 em gestao_empresa.js: link suspeito