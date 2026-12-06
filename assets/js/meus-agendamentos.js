
$(document).ready(function () {

    // Recupera o cliente identificado
    const cliente = JSON.parse(
        sessionStorage.getItem('clienteLogado') || 'null'
    );

    // Formata os valores em reais
    function formatarMoeda(valor) {

        return Number(valor).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });

    }

    // ID 23 - Busca e exibição dos dados da API
    async function carregarAgendamentos() {

        if (!cliente) {

            $('#mensagemHistorico')
                .text('Entre na sua conta para visualizar seus agendamentos.');

            return;
        }

        try {

            $('#mensagemHistorico')
                .text('Carregando agendamentos...');

            const dados = await buscarDados('agendamentos');

            // Filtra somente os agendamentos do cliente
            const agendamentos = dados.filter(
                item => item.clienteId === cliente.id
            );

            $('#listaAgendamentosDesktop').empty();
            $('#listaAgendamentosMobile').empty();

            if (agendamentos.length === 0) {

                $('#mensagemHistorico')
                    .text('Você ainda não possui agendamentos.');

                return;
            }

            agendamentos.forEach(function (item) {

                const data = item.data
                    .split('-')
                    .reverse()
                    .join('/');

                // Cria uma linha para a tabela desktop
                const linha = $('<tr>');

                const valores = [
                    data + ' às ' + item.horario,
                    item.servico,
                    formatarMoeda(item.valorBruto),
                    formatarMoeda(item.desconto),
                    formatarMoeda(item.valorFinal),
                    item.status
                ];

                valores.forEach(function (valor) {

                    $('<td>')
                        .addClass('px-6 py-4')
                        .text(valor)
                        .appendTo(linha);

                });

                $('#listaAgendamentosDesktop')
                    .append(linha);

                // Cria um card para a versão mobile
                const card = $('<div>')
                    .addClass('bg-[#111118] border border-[#252536] rounded-xl p-4 space-y-3');

                $('<h4>')
                    .addClass('font-bold text-white')
                    .text(item.servico)
                    .appendTo(card);

                $('<p>')
                    .addClass('text-sm text-gray-400')
                    .text(data + ' às ' + item.horario)
                    .appendTo(card);

                $('<p>')
                    .text('Valor bruto: ' + formatarMoeda(item.valorBruto))
                    .appendTo(card);

                $('<p>')
                    .text('Desconto: ' + formatarMoeda(item.desconto))
                    .appendTo(card);

                $('<p>')
                    .css('color', '#FFD21C')
                    .text('Valor final: ' + formatarMoeda(item.valorFinal))
                    .appendTo(card);

                $('<p>')
                    .css('color', '#4ade80')
                    .text('Status: ' + item.status)
                    .appendTo(card);

                $('#listaAgendamentosMobile')
                    .append(card);

            });

            $('#mensagemHistorico')
                .text(agendamentos.length + ' agendamento(s) encontrado(s).');

        } catch (erro) {

            $('#mensagemHistorico')
                .css('color', '#f87171')
                .text('Não foi possível carregar os agendamentos. Verifique se o JSON Server está ligado.');

        }

    }

    carregarAgendamentos();

});
