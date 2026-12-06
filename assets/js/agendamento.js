
$(document).ready(function () {

    // Recupera o cliente identificado na sessão
    const cliente = JSON.parse(
        sessionStorage.getItem('clienteLogado') || 'null'
    );

    let horarioSelecionado = '09:00';

    // Formata os valores em reais
    function formatarMoeda(valor) {
        return valor.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });
    }

    // Define a data mínima como o dia atual
    const agora = new Date();

    const hoje = [
        agora.getFullYear(),
        String(agora.getMonth() + 1).padStart(2, '0'),
        String(agora.getDate()).padStart(2, '0')
    ].join('-');

    $('#schedule-date-input')
        .attr('min', hoje)
        .val(hoje);

    // Remove o veículo de exemplo do protótipo
    $('#schedule-car-input').val('');

    // Calcula os valores do agendamento
    function calcularValores() {

        const valorBruto = Number(
            $('#schedule-service-select option:selected')
                .attr('data-price')
        );

        const desconto = valorBruto * 0.10;
        const valorFinal = valorBruto - desconto;

        return {
            valorBruto,
            desconto,
            valorFinal
        };
    }

    // Atualiza o resumo financeiro
    function atualizarResumo() {

        const servico = $('#schedule-service-select').val();
        const data = $('#schedule-date-input').val();
        const valores = calcularValores();

        const dataFormatada = data
            ? data.split('-').reverse().join('/')
            : 'Não selecionada';

        $('#summary-service-name').text(servico);

        $('#summary-date-display')
            .text(dataFormatada + ' às ' + horarioSelecionado);

        $('#summary-gross-price')
            .text(formatarMoeda(valores.valorBruto));

        $('#summary-discount-amount')
            .text('- ' + formatarMoeda(valores.desconto));

        $('#summary-final-price')
            .text(formatarMoeda(valores.valorFinal));
    }

    // ID 20 - Eventos com jQuery
    $('#schedule-service-select, #schedule-date-input')
        .on('change', atualizarResumo);

    // Seleção do horário
    $('.time-slot-btn').on('click', function () {

        horarioSelecionado = $(this).text().trim();

        $('.time-slot-btn').css({
            backgroundColor: '#161622',
            borderColor: '#252536',
            color: '#d1d5db'
        });

        $(this).css({
            backgroundColor: '#7a00d4',
            borderColor: '#a855f7',
            color: '#ffffff'
        });

        atualizarResumo();
    });

    // Confirmação do agendamento
    $('#confirmarAgendamento').on('click', async function () {

        if (!cliente) {

            alert('Identifique-se antes de realizar um agendamento.');

            window.location.href = 'login.html';

            return;
        }

        const data = $('#schedule-date-input').val();

        if (!data || data < hoje) {

            $('#mensagemAgendamento')
                .css('color', '#f87171')
                .text('Selecione uma data válida.');

            return;
        }

        const valores = calcularValores();

        const agendamento = {

            clienteId: cliente.id,
            servico: $('#schedule-service-select').val(),
            data: data,
            horario: horarioSelecionado,
            veiculo: $('#schedule-car-input').val(),
            valorBruto: valores.valorBruto,
            desconto: valores.desconto,
            valorFinal: valores.valorFinal,
            status: 'Confirmado'

        };

        const botao = $(this);

        botao.prop('disabled', true);

        try {

            // ID 22 - Salva o agendamento na API
            await salvarDados('agendamentos', agendamento);

            alert('Agendamento realizado com sucesso!');

            window.location.href = 'meus-agendamentos.html';

        } catch (erro) {

            $('#mensagemAgendamento')
                .css('color', '#f87171')
                .text('Não foi possível salvar. Verifique o JSON Server.');

        } finally {

            botao.prop('disabled', false);

        }

    });

    atualizarResumo();

});
