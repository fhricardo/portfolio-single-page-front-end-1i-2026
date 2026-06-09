# Projeto Portfolio Single Page
O projeto visa o desenvolvimento de um website para portfolio profissional, no estilo de página única (single page), onde o usuário pode incluir seus projeto e exibir os detalhes de cada um deles.

---

## HTML (Arquitetura e Semântica de Seções)

* **Documentação e Agilidade:** Registro de comentários contendo abreviações em **EMMET** no topo do arquivo, demonstrando o uso de ferramentas de produtividade para geração veloz de blocos complexos de código.
* **Semântica Estrutural:** Uso exímio de tags estruturais integradas: `<header>`, `<nav>`, `<main>`, `<section>` e `<footer>`. Cada seção de conteúdo (`#home`, `#trabalhos`, `#sobre`, `#contato`) possui seu próprio container delimitador.
* **Âncoras de Navegação Interna:** Links (`<a href="#ID">`) configurados estrategicamente para apontar para os IDs das seções, criando um sistema de menu interno de página única (*Single Page Application* nativa).
* **Estrutura de Formulários Completa:** Uso correto do elemento `<form>` com variados tipos de captura de dados: `<input type="text">`, `<input type="email">`, `<input type="tel">` e a caixa de texto multilinha `<textarea>`.
* **Componentes de Ação Distintos:** Uso de botões de controle nativos no formulário: um `button type="reset"` (para limpar os dados do formulário) e um `button type="button"` para ações customizadas via script.
* **Componentização de UI Oculta (Modal):** Estruturação de uma janela de diálogo (`div.modal`) posicionada fora do fluxo principal do `<main>` no encerramento do arquivo, pronta para ser engatilhada dinamicamente.



---

## CSS (Layout Avançado, Grids e Comportamento)

* **Rolagem Suave Nativa:** Uso da propriedade **`scroll-behavior: smooth;`** no elemento global `html`, permitindo que os links de ancoragem deslizem suavemente pela página sem a necessidade de scripts de animação pesados.
* **CSS Grid Layout (Bidimensional):** Excelente aplicação do motor de Grid na estrutura interna do modal:
* `display: grid` com `grid-template-columns: repeat(3, 1fr)` para fatiar o espaço horizontal em três colunas idênticas.
* Uso das propriedades modernas de expansão espacial: **`grid-row: span 4`** e **`grid-column: span 2`** no elemento `.foto`, fazendo-o ocupar múltiplas linhas e colunas combinadas dentro do grid de forma ultra responsiva.


* **Flexbox Flexível (Wrap):** Uso de `display: flex` com **`flex-wrap: wrap`** na seção de trabalhos para fazer com que os cards de portfólio quebrem de linha automaticamente assim que o limite horizontal da tela for atingido.
* **Inversão de Direção de Layout:** Uso da propriedade **`flex-direction: row-reverse;`** na seção `#sobre` para inverter a ordem visual dos elementos de texto e imagem sem precisar alterar a hierarquia do arquivo HTML original.
* **Ajuste de Proporções e Imagens:** * Uso do recurso **`aspect-ratio: 1/1;`** para travar os contêineres de imagem dos cards em um formato perfeitamente quadrado.
* Uso de `object-fit: cover` combinado com `object-position: center` nas fotos de perfil, impedindo que as imagens fiquem distorcidas independentemente do tamanho do container circular.


* **Efeitos de Profundidade e Posicionamento Fixo:**
* Uso de `position: fixed` casado com `z-index: 20` para fazer o modal flutuar sobre absolutamente todo o conteúdo da página, bloqueando o fundo.
* Aplicação de sombras complexas via `box-shadow` com transparência alfa (`#00000080`) para criar sensação de elevação tridimensional nos botões de ação (`.btn`).



---

## JavaScript (Mapeamento de Listas e Controle de Estados)

* **Seleções Únicas e Coletivas do DOM:**
* Uso de `document.querySelector` para capturas únicas (o modal e o botão fechar).
* Uso do método **`document.querySelectorAll`** para capturar todos os botões dos cards de uma só vez, criando uma coleção de nós (*NodeList*).


* **Manipulação Indireta de Estilos Inline:** O script dita dinamicamente as regras de layout da folha de estilo alterando a propriedade `.style.display` entre `'none'` (ocultar) e `'block'` (exibir).
* **Travamento do Scroll da Viewport:** Manipulação inteligente de **`document.body.style.overflow = 'hidden'`** ao abrir o modal, o que congela a rolagem da página ao fundo enquanto o usuário foca na leitura da janela aberta, restaurando o valor padrão (`''`) ao fechar.
* **Iteração Coletiva com Passagem de Índice (Mapeamento):**
* Uso do loop **`.forEach`** para varrer todos os botões de ação capturados.
* Uso do parâmetro de índice (`i`) dentro do callback da iteração funcional (`function(botao, i)`), permitindo identificar de forma cirúrgica e exata qual posição de card na tela disparou o gatilho de abertura do modal.


* **Intercepção de Comportamento Nativo:** Uso do método **`evento.preventDefault()`** dentro dos botões do tipo link (`<a>`) para travar o comportamento padrão de salto ou recarregamento de página da tag de âncora vazia.