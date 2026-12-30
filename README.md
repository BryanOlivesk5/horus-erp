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

## Sobre o projeto

Este repositório apresenta o Hórus ERP. O código-fonte é mantido em um repositório privado. Para conversar sobre o projeto ou licenciamento, acesse o [perfil de Bryan Oliveira](https://github.com/BryanOlivesk5).

[Direitos de uso](NOTICE.md) · © 2026 Bryan Oliveira.
