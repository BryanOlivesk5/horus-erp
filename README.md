# Hórus ERP

[**Abrir a demonstração do Hórus**](https://horus-erp-bo.onrender.com) · O primeiro acesso pode demorar enquanto o servidor gratuito inicia.

**Gestão da produção em usinagem, corte e soldagem** · Bryan Oliveira

Quando uma máquina para, quantas peças ainda faltam para fechar a ordem? Minha experiência como operador e programador CNC me levou a criar o Hórus. O sistema mostra o que a máquina deveria ter produzido pelo tempo de ciclo e o que o operador já confirmou. Só as peças aprovadas contam para a meta.

![Painel do gestor com alerta de refugo, metas e máquinas em produção](media/gestor.jpg)

## Experimente uma ordem de produção

1. Abra a [demonstração](https://horus-erp-bo.onrender.com) em duas abas do mesmo navegador.
2. Escolha **Operador** na primeira aba e **Gestor** na segunda.
3. Confirme peças no terminal e acompanhe a atualização da ordem no painel de gestão.

Cada navegador recebe uma fábrica simulada. Os dados são temporários. Use somente informações fictícias.

## Do chão de fábrica à gestão

| Terminal do operador | Visão da fábrica |
| --- | --- |
| ![Terminal do operador](media/operador.jpg) | ![Fábrica](media/fabrica.jpg) |

O operador registra produção, refugos e paradas. O gestor acompanha as máquinas, consulta o histórico e ajusta o planejamento. A aplicação usa JavaScript, Node.js e SQLite em memória na demonstração.

## Execute a interface no seu computador

Baixe o ZIP pelo menu **Code → Download ZIP**, extraia a pasta e abra [index.html](index.html) no navegador. Não é preciso instalar dependências. Escolha um perfil, alterne o tema pela engrenagem e gere um relatório em PDF com dados fictícios. A sincronização entre abas está disponível na [demonstração online](https://horus-erp-bo.onrender.com).

### Onde explorar o código

| Componente | Implementação |
| --- | --- |
| Teia animada | [Curvas SVG](shared/web.js) e [preferências de movimento](shared/motion.js) |
| Tela de entrada | [HTML](index.html), [tema](shared/theme.js), [relógio](shared/clock.js) e [mural](shared/notices.js) |
| Painel de exemplo | [Dados fictícios e perfis](preview.js) e [indicador circular](manager/gauge.js) |
| Relatório | [Geração de PDF no navegador](manager/export.js) |
| Estilos | [Layout](style.css), [aparência](styles/appearance.css) e [tela de entrada](studio.css) |

Com Node.js 24, execute `node preview.test.cjs` na raiz para verificar os arquivos da interface, a estrutura da teia, o indicador de meta e a paginação do PDF.

## Sobre o projeto

Esta prévia reúne componentes do Hórus ERP adaptados para execução local. O servidor, a persistência, as permissões e as regras industriais são mantidos separadamente. Para conversar sobre o projeto ou licenciamento, acesse o [perfil de Bryan Oliveira](https://github.com/BryanOlivesk5).

[Direitos de uso](NOTICE.md) · © 2026 Bryan Oliveira.

