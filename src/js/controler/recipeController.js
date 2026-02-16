import * as model from '../model';
import bookMarkView from '../views/bookMarkView';
import paginationView from '../views/paginationView';
import recipeView from '../views/recipeView';
import resultView from '../views/resultView';
import searchView from '../views/searchView';
import addRecipeView from '../views/addRecipeView';
import { MODAL_CLOSE_SEC } from '../config';
import shoppingCartView from '../views/shoppingCartView';

const controlRecipe = async function () {
  try {
    const id = window.location.hash.slice(1);
    if (!id) return;

    recipeView.renderSpinner();

    await model.loadRecipe(id);

    recipeView.render(model.state.recipe);

    resultView.update(model.getSearchResultsPage(model.state.search.page));

    bookMarkView.update(model.state.bookMarks);
    shoppingCartView.render(model.state.carts);
  } catch (error) {
    console.log(error);
    recipeView.renderError();
  }
};
const controlSearchResults = async function () {
  try {
    const query = searchView.getQuery();
    if (!query) {
      searchView.addFocusInputQuery();
      return recipeView.showToast(
        'Please enter an ingredient or recipe to search.',
        'info',
        3000,
      );
    }
    resultView.renderSpinner();
    await model.loadSearchResult(query);
    if (model.state.search.results.length === 0)
      return resultView.renderError();
    resultView.render(model.getSearchResultsPage());
    paginationView.render(model.state.search);
  } catch (error) {
    console.log(error);
    resultView.renderError();
  }
};

const controlAddRecipe = async function (newRecipe) {
  try {
    addRecipeView.renderSpinner();

    await model.addRecipe(newRecipe);

    addRecipeView.renderMessage();

    recipeView.render(model.state.recipe);

    bookMarkView.render(model.state.bookMarks);

    window.history.pushState(null, '', `#${model.state.recipe.id}`);
    setTimeout(function () {
      addRecipeView.toggleWindow();
    }, MODAL_CLOSE_SEC * 1000);
  } catch (error) {
    addRecipeView.renderError(error.message);
  }
};

const controlPagination = function (goto) {
  resultView.render(model.getSearchResultsPage(goto));
  paginationView.render(model.state.search);
};
const controlServing = function (newServing) {
  model.updateServing(newServing);
  recipeView.update(model.state.recipe);
};
const controlAddBookMarks = function () {
  if (!model.state.recipe.bookMarked) model.addBookMarks(model.state.recipe);
  else model.removeBookMarks(model.state.recipe.id);
  recipeView.showToast(
    model.state.recipe.bookMarked
      ? 'Recipe added to bookmarks!'
      : 'Recipe removed from bookmarks!',
    'success',
    3000,
  );
  bookMarkView.render(model.state.bookMarks);

  recipeView.update(model.state.recipe);
};

const controlBookmark = function () {
  model.restoreBookmarks();
  bookMarkView.render(model.state.bookMarks);
};

export const initRecipe = function () {
  recipeView.addHandler(controlRecipe);
  searchView.addHandler(controlSearchResults);
  addRecipeView.addHandlerAddRecipe(controlAddRecipe);
  bookMarkView.addHandler(controlBookmark);
  recipeView.addHandlerBookMarks(controlAddBookMarks);
  recipeView.addHandlerUpdateServings(controlServing);
  paginationView.addHandler(controlPagination);
};
