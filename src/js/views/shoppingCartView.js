import { View } from './view';
import icons from 'url:../../img/icons.svg';
import fracty from 'fracty';
class ShoppingCartView extends View {
  _parentEL = document.querySelector('.cart__list');
  _errorMessage = 'Your cart is empty. Add some items first :)';
  _message = 'Success ';

  addHandler(handler) {
    window.addEventListener('load', handler);
  }

  addHandlerClearShoppingCart(handler) {
    this._parentEL.addEventListener('click', function (e) {
      const btn = e.target.closest('.cart__clear-btn');

      if (!btn) return;
      console.log(btn);
      handler();
    });
  }
  addHandlerDeleteItemCart(handler) {
    this._parentEL.addEventListener('click', function (e) {
      const btn = e.target.closest('.cart__delete-btn');

      if (!btn) return;
      const ingredient = btn.dataset.description;
      handler(ingredient);
    });
  }
  _generateMarkup() {
    return `   
    ${this._data.map(this._generateIngredientMarkup).join('')}  
  <li class="cart__clear-wrapper">
    <button class="btn cart__clear-btn">
      Reset
    </button>
  </li> `;
  }

  _generateIngredientMarkup(result) {
    return `
            <li class="cart__item">
            <div class="cart__info">
                ${result.quantity ? result.quantity.toFixed(1) : ''}
                ${result.unit} ${result.description}
            </div>

            
              <button class="btn--tiny-cart cart__delete-btn" 
                data-description="${result.description}"
                title="Supprimer">
                           <svg>
                             <use href="${icons}#icon-minus-circle"></use>
                           </svg>
                </button>
           
            </li>            
      `;
  }

  updateCartCount(data) {
    const countEl = document.querySelector('.cart__count');
    if (!countEl) return;

    const total = data.length;

    countEl.textContent = total;
    countEl.classList.toggle('hidden', total === 0);
  }
}

export default new ShoppingCartView();
