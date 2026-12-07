# Histórias de Usuário

## Cliente

| ID | História | Critérios de aceitação |
|----|----------|------------------------|
| HU01 | Como **cliente**, quero me cadastrar informando meus dados pessoais e até 3 vínculos empregatícios, para poder usar o sistema. | Nome, e-mail, senha, CPF, RG, endereço e profissão obrigatórios; CPF e e-mail únicos; no máximo 3 vínculos. |
| HU02 | Como **cliente**, quero fazer login com e-mail e senha, para acessar minhas funcionalidades. | Login inválido mostra mensagem de erro; páginas internas exigem login. |
| HU03 | Como **cliente**, quero consultar, editar e excluir meu cadastro, para manter meus dados atualizados. | Só posso alterar o meu cadastro; não posso excluir a conta com pedidos em andamento. |
| HU04 | Como **cliente**, quero criar um pedido de aluguel escolhendo o automóvel e o período, para alugar um carro. | Pedido criado com status "Em análise" e data de criação; data final não pode ser antes da inicial. |
| HU05 | Como **cliente**, quero editar um pedido que ainda está em análise, para corrigir o automóvel ou o período. | Só pedidos "Em análise" podem ser editados. |
| HU06 | Como **cliente**, quero cancelar um pedido, para desistir do aluguel. | Só pedidos "Em análise" ou "Aprovado" podem ser cancelados; o contrato de crédito ligado também é cancelado. |
| HU07 | Como **cliente**, quero ver meus pedidos com o status atual e a avaliação, para acompanhar a análise. | Mostra status, agente que avaliou, data e observação. |
| HU08 | Como **cliente**, quero ver os contratos de crédito dos meus pedidos, para saber o valor e o prazo financiados. | Cliente vê apenas os contratos dos próprios pedidos. |

## Agente (empresa ou banco)

| ID | História | Critérios de aceitação |
|----|----------|------------------------|
| HU09 | Como **agente**, quero me cadastrar informando nome, CNPJ, endereço e tipo (empresa ou banco). | CNPJ e e-mail únicos; tipo obrigatório. |
| HU10 | Como **agente**, quero ver os pedidos pendentes, para analisá-los. | Lista de pedidos "Em análise", com renda total do cliente. |
| HU11 | Como **agente**, quero registrar a avaliação financeira de um pedido, para aprová-lo ou reprová-lo. | Registra agente, data, parecer e observação; status do pedido muda; pedido cancelado não pode ser avaliado. |
| HU12 | Como **agente**, quero colocar um pedido aprovado em execução, para confirmar o contrato. | Só pedidos "Aprovado" podem ir para "Contrato em execução". |
| HU13 | Como **agente**, quero consultar os clientes cadastrados, para conhecer quem fez os pedidos. | Somente agentes acessam a lista de clientes. |
| HU14 | Como **agente do tipo banco**, quero criar, editar e excluir contratos de crédito para pedidos aprovados. | Só bancos criam contratos; só o banco que criou pode alterar; pedido precisa estar aprovado ou em execução. |

## Ambos

| ID | História | Critérios de aceitação |
|----|----------|------------------------|
| HU15 | Como **usuário**, quero cadastrar, consultar, editar e excluir automóveis, informando o proprietário. | Marca, modelo, ano, placa, matrícula e proprietário obrigatórios; proprietário deve ser cliente, empresa ou banco existente; não exclui automóvel com pedido em andamento. |
