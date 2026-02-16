import * as model from '../model';
import bookMarkView from '../views/bookMarkView';
import recipeView from '../views/recipeView';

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

export const initBookMark = function () {
  recipeView.addHandlerBookMarks(controlAddBookMarks);
  bookMarkView.addHandler(controlBookmark);
};
