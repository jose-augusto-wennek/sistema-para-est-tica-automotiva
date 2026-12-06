
// Aguarda o carregamento da página
$(document).ready(function () {

    const formulario = document.getElementById('formCadastro');

    // ID 21 - Máscaras com plugin jQuery
    $('#cpf').mask('000.000.000-00');
    $('#telefone').mask('(00) 00000-0000');
    $('#cep').mask('00000-000');

    // ID 11 e ID 12 - Validações e expressões regulares
    function validarCampos() {

        const cpf = document.getElementById('cpf');
        const telefone = document.getElementById('telefone');
        const cep = document.getElementById('cep');
        const senha = document.getElementById('senha');
        const confirmarSenha = document.getElementById('confirmarSenha');

        const regexCPF = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
        const regexTelefone = /^\(\d{2}\) \d{5}-\d{4}$/;
        const regexCEP = /^\d{5}-\d{3}$/;

        cpf.setCustomValidity(
            regexCPF.test(cpf.value) ? '' : 'Informe o CPF no formato correto.'
        );

        telefone.setCustomValidity(
            regexTelefone.test(telefone.value) ? '' : 'Informe um celular com DDD.'
        );

        cep.setCustomValidity(
            regexCEP.test(cep.value) ? '' : 'Informe um CEP com 8 números.'
        );

        confirmarSenha.setCustomValidity(
            senha.value === confirmarSenha.value ? '' : 'As senhas não coincidem.'
        );
    }

    // Atualiza as validações quando os campos são alterados
    $('#formCadastro input').on('input change', validarCampos);

    // ID 11 - Mensagem personalizada de erro
    formulario.addEventListener('invalid', function (evento) {

        $('#mensagemCadastro')
            .css('color', '#f87171')
            .text(evento.target.validationMessage);

    }, true);

    // ID 24 - Consulta à API pública ViaCEP
    $('#cep').on('blur', async function () {

        const cep = $(this).val().replace(/\D/g, '');

        if (cep.length !== 8) {
            $('#mensagemCep')
                .css('color', '#f87171')
                .text('Informe um CEP válido.');
            return;
        }

        try {

            $('#mensagemCep').text('Consultando CEP...');

            const resposta = await fetch(
                `https://viacep.com.br/ws/${cep}/json/`
            );

            if (!resposta.ok) {
                throw new Error('Falha na consulta.');
            }

            const endereco = await resposta.json();

            if (endereco.erro) {
                throw new Error('CEP não encontrado.');
            }

            $('#cidade').val(endereco.localidade);
            $('#bairro').val(endereco.bairro);

            $('#mensagemCep')
                .css('color', '#4ade80')
                .text('Endereço encontrado!');

        } catch (erro) {

            $('#mensagemCep')
                .css('color', '#f87171')
                .text('Não foi possível consultar o CEP. Preencha o endereço manualmente.');
        }
    });

    // Evento de envio do formulário
    $('#formCadastro').on('submit', async function (evento) {

        evento.preventDefault();

        validarCampos();

        if (!formulario.reportValidity()) {
            return;
        }

        // ID 13 - Coleta de dados dos campos de seleção
        const cliente = {

            nome: $('#nome').val().trim(),
            cpf: $('#cpf').val(),
            telefone: $('#telefone').val(),
            cep: $('#cep').val(),
            cidade: $('#cidade').val(),
            bairro: $('#bairro').val(),
            veiculo: $('#veiculo').val(),
            contato: $('input[name="contato"]:checked').val(),
            promocoes: $('#promocoes').is(':checked')

        };

        const botao = $(this).find('button[type="submit"]');

        botao.prop('disabled', true);

        try {

            // ID 22 - Gravação na API Fake
            await salvarDados('clientes', cliente);

            $('#mensagemCadastro')
                .css('color', '#4ade80')
                .text('Cadastro realizado com sucesso!')
                .hide()
                .fadeIn(400);

            formulario.reset();
            $('#mensagemCep').text('');

        } catch (erro) {

            $('#mensagemCadastro')
                .css('color', '#f87171')
                .text('Não foi possível realizar o cadastro. Verifique se o JSON Server está ligado.');

        } finally {

            botao.prop('disabled', false);

        }

    });

});
