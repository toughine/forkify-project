import { View } from './view';
import icons from 'url:../../img/icons.svg';
import fracty from 'fracty';

class RecipeView extends View {
  _parentEL = document.querySelector('.recipe');
  _errorMessage = 'We could not find that recipe. Please try another one!';
  _message = 'Success ';
  addHandler(handler) {
    ['hashchange', 'load'].forEach(ev => window.addEventListener(ev, handler));
  }

  addHandlerUpdateServings(handler) {
    this._parentEL.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn--tiny');
      if (!btn) return;
      const updateTo = +btn.dataset.updateTo;
      if (updateTo > 0) handler(updateTo);
    });
  }
  addHandlerBookMarks(handler) {
    this._parentEL.addEventListener('click', e => {
      const btn = e.target.closest('.btn--bookmark');
      if (!btn) return;
      handler();
    });
  }
  addHandlerAddAllToCart(handler) {
    this._parentEL.addEventListener('click', function (e) {
      const btn = e.target.closest('.shopping-cart');
      if (!btn) return;

      handler();
    });
  }
  addHandlerAddToCart(handler) {
    this._parentEL.addEventListener('click', function (e) {
      const btn = e.target.closest('.add-ingredient-to-cart');
      if (!btn) return;
      const quantity = btn.dataset.quantity;
      const unit = btn.dataset.unit;
      const description = btn.dataset.description;
      const ingredient = {
        quantity: quantity ? +quantity : null,
        unit: unit || '',
        description: description || '',
      };
      console.log(ingredient);
      handler(ingredient);
    });
  }
  _generateMarkup() {
    return ` <figure class="recipe__fig">
          <img src="${this._data.image}" alt="${this._data.title}" class="recipe__img" />
          <h1 class="recipe__title">
            <span>${this._data.title}</span>
          </h1>
        </figure>

        <div class="recipe__details">
          <div class="recipe__info">
            <svg class="recipe__info-icon">
              <use href="${icons}#icon-clock"></use>
            </svg>
            <span class="recipe__info-data recipe__info-data--minutes">${this._data.cookingTime}</span>
            <span class="recipe__info-text">minutes</span>
          </div>
          <div class="recipe__info">
            <svg class="recipe__info-icon">
              <use href="${icons}#icon-users"></use>
            </svg>
            <span class="recipe__info-data recipe__info-data--people">${this._data.servings}</span>
            <span class="recipe__info-text">servings</span>

            <div class="recipe__info-buttons">
              <button class="btn--tiny btn--increase-servings" data-update-to='${this._data.servings - 1}'>
                <svg>
                  <use href="${icons}#icon-minus-circle"></use>
                </svg>
              </button>
              <button class="btn--tiny btn--increase-servings" data-update-to='${this._data.servings + 1}'>
                <svg>
                  <use href="${icons}#icon-plus-circle"></use>
                </svg>
              </button>
            </div>
          </div>

          <div class="recipe__user-generated ${this._data.key ? '' : 'hidden'}">
            <svg>
              <use href="${icons}#icon-user"></use>
            </svg>
          </div>
          <button class="btn--round btn--bookmark">
            <svg class="">
              <use href="${icons}#icon-bookmark${this._data.bookMarked ? '-fill' : ''}"></use>
            </svg>
          </button>
        </div>

        <div class="recipe__ingredients">
          <h2 class="heading--2">Recipe ingredients</h2>
          <ul class="recipe__ingredient-list">
           ${this._data.ingredients.map(this._generateIngredientMarkup).join('')}
          </ul>
           <button class="btn shopping-cart">
          <svg>
            <use href="${icons}#icon-plus-circle"></use>
          </svg>
          <span>Add to shopping list</span>
        </button>
        </div>

        <div class="recipe__directions">
          <h2 class="heading--2">How to cook it</h2>
          <p class="recipe__directions-text">
            This recipe was carefully designed and tested by
            <span class="recipe__publisher">${this._data.publisher}</span>. Please check out
            directions at their website.
          </p>
          <a
            class="btn--small recipe__btn"
            href="${this._data.sourceUrl}"
            target="_blank"
          >
            <span>Directions</span>
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-right"></use>
            </svg>
          </a>
        </div>`;
  }
  _generateIngredientMarkup(result) {
    return `
           <li class="recipe__ingredient">
              <svg class="recipe__icon">
                <use href="${icons}#icon-check"></use>
              </svg>
              <div class="recipe__quantity">${result.quantity ? fracty(result.quantity).toString() : ''}</div>
              <div class="recipe__description">
                <span class="recipe__unit">${result.unit}</span>
                ${result.description}
              </div>
              <button class="btn--tiny add-ingredient-to-cart"
              data-description="${result.description}"
              data-unit="${result.unit}"
              data-quantity="${result.quantity || ''}"
              }'>
                <svg>
                  <use href="${icons}#icon-plus-circle"></use>
                </svg>
              </button>
            </li>
          
    `;
  }
}

export default new RecipeView();
