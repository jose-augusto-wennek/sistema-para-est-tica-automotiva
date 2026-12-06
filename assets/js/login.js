
$(document).ready(function () {

    $('#cpfLogin').mask('000.000.000-00');

    // ID 14 - Leitura do LocalStorage
    const clienteSalvo = JSON.parse(
        localStorage.getItem('clienteLembrado') || 'null'
    );

    if (clienteSalvo) {
        $('#cpfLogin').val(clienteSalvo.cpf);
        $('#lembrarLogin').prop('checked', true);
    }

    $('#formLogin').on('submit', async function (evento) {

        evento.preventDefault();

        const cpf = $('#cpfLogin').val();

        try {

            const clientes = await buscarDados('clientes');

            const cliente = clientes.find(
                item => item.cpf === cpf
            );

            if (!cliente) {

                $('#mensagemLogin')
                    .css('color', '#f87171')
                    .text('Cliente não encontrado. Realize o cadastro.');

                return;
            }

            const identificacao = {
                id: cliente.id,
                nome: cliente.nome,
                cpf: cliente.cpf
            };

            // Armazena a identificação da sessão
            sessionStorage.setItem(
                'clienteLogado',
                JSON.stringify(identificacao)
            );

            // ID 14 - Escrita no LocalStorage
            if ($('#lembrarLogin').is(':checked')) {

                localStorage.setItem(
                    'clienteLembrado',
                    JSON.stringify(identificacao)
                );

            } else {

                localStorage.removeItem('clienteLembrado');

            }

            window.location.href = 'agendamento.html';

        } catch (erro) {

            $('#mensagemLogin')
                .css('color', '#f87171')
                .text('Não foi possível acessar a API. Verifique o JSON Server.');

        }

    });

});
