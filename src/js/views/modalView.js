class ModalView {
  _modal = document.getElementById('confirmModal');
  _overlay = document.getElementById('confirmOverlay');
  _messageEl = document.getElementById('confirmMessage');
  _btnYes = document.getElementById('confirmYes');
  _btnNo = document.getElementById('confirmNo');
  constructor() {
    this._btnNo.addEventListener('click', this.closeModal.bind(this));
    this._overlay.addEventListener('click', this.closeModal.bind(this));
  }
  toggleWindow() {
    this._modal.classList.toggle('hidden');
    this._overlay.classList.toggle('hidden');
  }

  show(message = 'Are you sure?') {
    this._messageEl.textContent = message;
    this._modal.classList.remove('hidden');
    this._overlay.classList.remove('hidden');
  }
  addHandlerConfirm(handler) {
    this._btnYes.addEventListener(
      'click',
      function () {
        handler();
        this.closeModal();
      }.bind(this),
    );
  }

  closeModal() {
    this._modal.classList.add('hidden');
    this._overlay.classList.add('hidden');
  }
}
export default new ModalView();
