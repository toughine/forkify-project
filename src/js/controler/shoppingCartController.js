import * as model from '../model';
import recipeView from '../views/recipeView';
import shoppingCartView from '../views/shoppingCartView';
import modalView from '../views/modalView';

const controlAddallShoppingCart = function () {
  model.addIngredientsToCart(model.state.recipe.ingredients);
  recipeView.showToast('List of Ingredients added to Cart!', 'success', 3000);
  shoppingCartView.render(model.state.carts);
  shoppingCartView.updateCartCount(model.state.carts);
};
const controlAddToshoppingCart = function (ingredient) {
  model.addIngredientsToCart([ingredient]);
  recipeView.showToast('Ingredient added to Cart!', 'success', 3000);
  shoppingCartView.render(model.state.carts);
  shoppingCartView.updateCartCount(model.state.carts);
};
const controlShoppingCart = function () {
  model.restoreCart();
  shoppingCartView.render(model.state.carts);
  shoppingCartView.updateCartCount(model.state.carts);
};

const controlClearShoppingCart = function () {
  modalView.show('Are you sure you want to clear the cart?');
};

const controlConfirmClearCart = function () {
  model.resetCart();
  recipeView.showToast('Cart is now empty.', 'info', 3000);
  shoppingCartView.render(model.state.carts);
  shoppingCartView.updateCartCount(model.state.carts);
};

const controlDeleteFromShoppingCart = function (ingredient) {
  model.removeIngredientFromCart(ingredient);
  recipeView.showToast('Ingredient removed from Cart.', 'error', 3000);
  shoppingCartView.render(model.state.carts);
  shoppingCartView.updateCartCount(model.state.carts);
};
export const initShoppingCart = function () {
  recipeView.addHandlerAddAllToCart(controlAddallShoppingCart);
  recipeView.addHandlerAddToCart(controlAddToshoppingCart);
  shoppingCartView.addHandler(controlShoppingCart);
  shoppingCartView.addHandlerClearShoppingCart(controlClearShoppingCart);
  shoppingCartView.addHandlerDeleteItemCart(controlDeleteFromShoppingCart);
  modalView.addHandlerConfirm(controlConfirmClearCart);
};
