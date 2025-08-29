$(document).ready(function () {
    // Adicionar nova tarefa
    $('#form-tarefa').on('submit', function (e) {
        e.preventDefault();

        const texto = $('#tarefa').val().trim();

        if (texto !== '') {
            const novaTarefa = $('<li></li>')
                .html(`
                            <span class="texto-tarefa">${texto}</span>
                            <button class="remover-tarefa">Remover</button>
                        `)
                .hide()
                .appendTo('#lista-tarefas')
                .fadeIn(500);

            $('#tarefa').val('').focus();
        }
    });

    // Marcar/desmarcar tarefa como concluída
    $('#lista-tarefas').on('click', 'li', function (e) {
        if (!$(e.target).hasClass('remover-tarefa')) {
            $(this).toggleClass('concluida');
            $(this).find('.texto-tarefa').fadeTo(200, 0.7).fadeTo(200, 1);
        }
    });

    // Remover tarefa individual
    $('#lista-tarefas').on('click', '.remover-tarefa', function (e) {
        e.stopPropagation();

        $(this).closest('li')
            .animate({ opacity: 0, paddingLeft: '+=20px' }, 400, function () {
                $(this).remove();
            });
    });

    // Remover todas as tarefas
    $('#remover-tudo').on('click', function () {
        if ($('#lista-tarefas li').length > 0) {
            if (confirm('Tem certeza que deseja remover todas as tarefas?')) {
                $('#lista-tarefas').fadeOut(400, function () {
                    $(this).empty().fadeIn(400);
                });
            }
        } else {
            alert('Não há tarefas para remover!');
        }
    });
});