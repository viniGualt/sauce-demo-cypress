# Escopo do projeto

Este projeto realiza testes automatizados de Front-End utilizando o [Cypress](https://www.cypress.io/) no sistema [SauceDemo](https://www.saucedemo.com/).  
O objetivo é validar o comportamento das principais funcionalidades do site, como **Login, Produtos, Carrinho e Checkout**.

## Requisitos

- [Node.js](https://nodejs.org/) (versão recomendada: 18+)
- [npm](https://www.npmjs.com/) (gerenciador de pacotes do Node)


##  Como abrir o projeto

Siga os passos abaixo para clonar e executar o projeto:

### 1. Clone o repositório

```bash
git clone https://github.com/viniGualt/sauce-demo-cypress.git

cd sauce-demo-cypress
```

### 2. Instale as dependências do projeto
```bash
npm install
```

### 3. Abra a interface do Cypress
```bash
npx cypress open 
```
ou
```bash
npm test 
```
## Funcionalidades Testadas

#### Login
- Login com credenciais válidas → Redireciona para a página de produtos  
- Login com senha inválida → Exibe mensagem de erro  
- Login com usuário bloqueado → Exibe mensagem “user has been locked out”  
- Login com campos vazios → Impede o login e exibe alerta  

#### Produtos
- Exibição da lista de produtos após o login  
- Ordenação A → Z (alfabética crescente)  
- Ordenação Z → A (alfabética decrescente)  

#### Carrinho
- Adicionar 1 produto → contador do carrinho = 1  
- Adicionar 2 produtos → contador do carrinho = 2  
- Remover produto → carrinho atualiza corretamente  
- Visualizar carrinho → itens adicionados são exibidos  

#### Checkout
- Preenchimento de dados válidos → avança para a página de revisão  
- Campos vazios → exibe aviso de preenchimento obrigatório  
- Finalizar compra → exibe mensagem “Thank you for your order!”  
- Cancelar checkout → retorna para a lista de produtos  

## Resultados Obtidos

Durante os testes, foi possível observar que:

- A aplicação respondeu corretamente a todos os cenários esperados.

- As mensagens de erro e sucesso foram exibidas conforme o comportamento definido.

- Os elementos da interface apresentaram consistência e estabilidade durante as execuções.

Além disso, diferente do outro projeto, foi utilizada com mais frequência a criação de funções personalizadas no Cypress, sendo reutilizadas entre os testes.

---

<div align=center> Projeto desenvolvido por Vinicius Gualtieri Moraes