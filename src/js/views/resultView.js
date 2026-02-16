import previewView from './previewView';
import { View } from './view';

class ResultView extends View {
  _parentEL = document.querySelector('.results');
  _errorMessage = 'No recipes found for your query. Please try again!';
  _message = 'Success ';

  _generateMarkup() {
    return `   
    ${this._data.map(result => previewView.render(result, false)).join('')}  
         `;
  }
}

export default new ResultView();
