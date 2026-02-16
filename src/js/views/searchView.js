import { View } from './view';
import icons from 'url:../../img/icons.svg';
import fracty from 'fracty';

class SearchView extends View {
  _parentEL = document.querySelector('.search');

  getQuery() {
    const query = this._parentEL.querySelector('.search__field').value;
    this._clearInput();
    return query;
  }

  addHandler(handler) {
    this._parentEL.addEventListener('submit', function (e) {
      e.preventDefault();
      handler();
    });
  }
  _clearInput() {
    this._parentEL.querySelector('.search__field').value = '';
  }
  addFocusInputQuery() {
    const input = this._parentEL.querySelector('.search__field');
    if (input) input.focus();
  }
}

export default new SearchView();
