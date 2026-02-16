// import * as model from '../model';
// import bookMarkView from '../views/bookMarkView';
// import paginationView from '../views/paginationView';
// import recipeView from '../views/recipeView';
// import resultView from '../views/resultView';
import { initShoppingCart } from './shoppingCartController';
import { initRecipe } from './recipeController';
import 'core-js/stable';
import 'regenerator-runtime/runtime';
import { async } from 'regenerator-runtime';

const init = function () {
  initRecipe();
  initShoppingCart();
};
init();
