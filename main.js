
  $(document).ready(function () {

    $('#btnAdicionar').on('click', function () {
      const texto = $('#tarefa').val().trim();

      if (texto === '') return;

      $('#lista').append(`<li>${texto}</li>`);
      $('#tarefa').val('');
    });

  });


  $(document).on('click', '#lista li', function () {
    $(this).toggleClass('concluida');
  });
