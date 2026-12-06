// Entrega 2: apenas inicialização de componentes prontos do Materialize.
// Nenhuma regra de negócio ou validação de formulário é implementada aqui.
document.addEventListener('DOMContentLoaded', () => {
  if (typeof M === 'undefined') {
    console.warn('Execute npm install para habilitar Materialize: menu e modais.');
    return;
  }
  M.Sidenav.init(document.querySelectorAll('.sidenav'));
  M.Modal.init(document.querySelectorAll('.modal'));
});
