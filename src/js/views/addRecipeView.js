import { View } from './view';

class AddRecipeView extends View {
  _parentEL = document.querySelector('.upload');
  _message = 'Recipe was successfully uploaded :)';

  _window = document.querySelector('.add-recipe-window');
  _overlay = document.querySelector('.overlay');
  _btnClose = document.querySelector('.btn--close-modal');
  _btnOpen = document.querySelector('.nav__btn--add-recipe');

  //ingredients
  containeIngredient = document.querySelector('#ingredientsContainer');
  addIngredientBtn = document.querySelector('#addIngredient');

  #ingredientCount = 3;
  constructor() {
    super();
    this._addHandlerCloseWindow();
    this._addHandlerShowWindow();
    this._addHandlerNewIngredient();
    this._addHandlerDeleteIngredient();
  }
  toggleWindow() {
    this._window.classList.toggle('hidden');
    this._overlay.classList.toggle('hidden');
  }
  _addHandlerShowWindow() {
    this._btnOpen.addEventListener('click', this.toggleWindow.bind(this));
  }
  _addHandlerCloseWindow() {
    this._overlay.addEventListener('click', this.toggleWindow.bind(this));
    this._btnClose.addEventListener('click', this.toggleWindow.bind(this));
  }
  _addHandlerNewIngredient() {
    this.addIngredientBtn.addEventListener('click', e => {
      e.preventDefault();
      this._generateMarkupIngredients();
    });
  }
  _addHandlerDeleteIngredient() {
    this.containeIngredient.addEventListener('click', e => {
      e.preventDefault();
      const btn = e.target.closest('.btn-delete');
      if (!btn) return;
      const row = btn.closest('.ingredient-row');
      row.remove();
      this.#ingredientCount--;
    });
  }
  addHandlerAddRecipe(handler) {
    this._parentEL.addEventListener('submit', function (e) {
      e.preventDefault();
      const formData = [...new FormData(this)];
      const data = Object.fromEntries(formData);

      handler(data);
    });
  }
  _generateMarkupIngredients() {
    this.#ingredientCount++;
    const markup = `<div class="ingredient-row">
              <input
                type="number"
                name="ingredient-${this.#ingredientCount}_quantity"
                placeholder="Quantity"
                required
              />
              <select name="ingredient-${this.#ingredientCount}_unit">
                <option disabled selected>Unit</option>
                <option value="gram">Gram</option>
                <option value="mg">Milligram</option>
                <option value="kg">Kilogram</option>
                <option value="ounce">Ounce</option>
                <option value="pound">Pound</option>
                <option value="l">Litre</option>
                <option value="ml">Millilitre</option>
              </select>
              <input
                type="text"
                name="ingredient-${this.#ingredientCount}_description"
                placeholder="Description"
                required
              />
                 <button type="button" class="btn-delete">❌</button>
            </div>`;
    this.containeIngredient.insertAdjacentHTML('beforeend', markup);
  }
}

export default new AddRecipeView();
