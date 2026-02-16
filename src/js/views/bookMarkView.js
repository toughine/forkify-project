import { View } from './view';
import previewView from './previewView';
class BookMarkView extends View {
  _parentEL = document.querySelector('.bookmarks__list');
  _errorMessage = ' No bookmarks yet. Find a nice recipe and bookmark it :)';
  _message = 'Success ';

  addHandler(handler) {
    window.addEventListener('load', handler);
  }

  _generateMarkup() {
    return `   
    ${this._data.map(result => previewView.render(result, false)).join('')}  
         `;
  }
}

export default new BookMarkView();
