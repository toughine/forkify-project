import { keys, values } from 'regenerator-runtime';
import { API_KEY, API_URL, RES_PER_PAGE, API_KEY2 } from './config';
import { AJAX } from './helper';
export const state = {
  recipe: {},
  search: {
    results: [],
    query: '',
    page: 1,
    resultPerPage: RES_PER_PAGE,
  },
  bookMarks: [],
  carts: [],
};
const createRecipeObject = function (data) {
  const { recipe } = data.data;

  return {
    id: recipe.id,
    title: recipe.title,
    image: recipe.image_url,
    servings: recipe.servings,
    cookingTime: recipe.cooking_time,
    sourceUrl: recipe.source_url,
    ingredients: recipe.ingredients,
    publisher: recipe.publisher,
    ...(recipe.key && { key: recipe.key }),
  };
};
export const loadRecipe = async function (id) {
  try {
    const data = await AJAX(`${API_URL}${id}?key=${API_KEY2}`);

    state.recipe = createRecipeObject(data);
    if (state.bookMarks.some(bookMark => bookMark.id === id))
      state.recipe.bookMarked = true;
    else state.recipe.bookMarked = false;
  } catch (error) {
    console.error(`${error} 💥💥💥💥`);
    throw error;
  }
};

export const loadSearchResult = async function (query) {
  try {
    state.search.query = query; //search=pizza&key=<insert your key>
    const data = await AJAX(`${API_URL}?search=${query}&key=${API_KEY2}`);

    const { recipes } = data.data;

    state.search.results = recipes.map(recipe => {
      return {
        id: recipe.id,
        title: recipe.title,
        image: recipe.image_url,
        publisher: recipe.publisher,
        ...(recipe.key && { key: recipe.key }),
      };
    });

    state.search.page = 1;
  } catch (error) {
    console.error(`${error} 💥💥💥💥`);
    throw error;
  }
};
export const getSearchResultsPage = function (page = state.search.page) {
  state.search.page = page;
  const start = (page - 1) * state.search.resultPerPage;
  const end = page * state.search.resultPerPage;
  return state.search.results.slice(start, end);
};

export const updateServing = function (newServing) {
  state.recipe.ingredients.forEach(ing => {
    if (!ing.quantity) return;
    ing.quantity =
      Math.round(((ing.quantity * newServing) / state.recipe.servings) * 1000) /
      1000;
  });
  state.recipe.servings = newServing;
};

export const addBookMarks = function (recipe) {
  state.bookMarks.push(recipe);

  if (recipe.id === state.recipe.id) state.recipe.bookMarked = true;
  persistBookmarks();
};

export const removeBookMarks = function (idRecipe) {
  const index = state.bookMarks.findIndex(bookMark => bookMark.id === idRecipe);
  if (index !== -1) state.bookMarks.splice(index, 1);
  if (idRecipe === state.recipe.id) state.recipe.bookMarked = false;
  persistBookmarks();
};

const persistBookmarks = function () {
  localStorage.setItem('bookMarks', JSON.stringify(state.bookMarks));
};

export const restoreBookmarks = function () {
  const data = localStorage.getItem('bookMarks');
  if (data) state.bookMarks = JSON.parse(data);
};

//   .filter(entry => {
//     return (
//       entry[0].startsWith('ingredient') &&
//       (entry[0].includes('_quantity') ||
//         entry[0].includes('_unit') ||
//         entry[0].includes('_description')) &&
//       entry[1] !== ''
//     );
//   })
//   .reduce((acc, key) => {
//     const match = key[0].match(
//       /ingredient(-\d+)(_quantity|_unit|_description)/,
//     );

//     const index = match[1].replace('-', '') - 1; // 0-based index
//     const type = match[2].replace('_', ''); // quantity, unit ou description

//     if (!acc[index]) acc[index] = { quantity: null, unit: '', description: '' };

//     acc[index][type] = key[1];

//     return acc;
//   }, []);

// ingredient-3_quantity -3 _quantity
// ingredient-3_unit -3 _unit
// ingredient-3_description -3 _description
export const addRecipe = async function (newRecipe) {
  try {
    console.log(newRecipe);
    const ingredients = Object.entries(newRecipe)
      .filter(
        entry =>
          entry[0].startsWith('ingredient') &&
          (entry[0].includes('_quantity') ||
            entry[0].includes('_unit') ||
            entry[0].includes('_description')) &&
          entry[1] !== '',
      )
      .reduce((acc, key) => {
        const match = key[0].match(
          /ingredient(-\d+)(_quantity|_unit|_description)/,
        );
        const index = match[1].replace('-', '') - 1;
        const type = match[2].replace('_', '');
        if (!acc[index])
          acc[index] = { quantity: null, unit: '', description: '' };
        acc[index][type] = key[1];
        return acc;
      }, []);

    const recipe = {
      title: newRecipe.title,
      image_url: newRecipe.image,
      servings: +newRecipe.servings,
      cooking_time: +newRecipe.cookingTime,
      source_url: newRecipe.sourceUrl,
      ingredients,
      publisher: newRecipe.publisher,
    };

    const data = await AJAX(`${API_URL}?key=${API_KEY2}`, recipe);
    state.recipe = createRecipeObject(data);
    addBookMarks(state.recipe);
    // const ingredients = Object.entries(newRecipe)
    //   .filter(entry => entry[0].startsWith('ingredient') && entry[1] !== '')
    //   .map(ing => {
    //     const ingArr = ing[1].split(',').map(el => el.trim());
    //     if (ingArr.length !== 3)
    //       throw new Error(
    //         'Format Invalide pour les ingrédients! Exemple: "0.5,kg,Rice"',
    //       );
    //     const [quantity, unit, description] = ingArr;
    //     return {
    //       quantity: quantity ? +quantity : null,
    //       unit: unit ? unit : '',
    //       description: description,
    //     };
    //   });
    // const recipe = {
    //   title: newRecipe.title,
    //   image_url: newRecipe.image,
    //   servings: +newRecipe.servings,
    //   cooking_time: +newRecipe.cookingTime,
    //   source_url: newRecipe.sourceUrl,
    //   ingredients,
    //   publisher: newRecipe.publisher,
    // };

    // const data = await AJAX(`${API_URL}?key=${API_KEY2}`, recipe);
    // state.recipe = createRecipeObject(data);
    // addBookMarks(state.recipe);
  } catch (error) {
    console.error(`${error} 💥💥💥💥`);
    throw error;
  }
};

export const addIngredientsToCart = function (ingredients) {
  ingredients.forEach(entry => {
    const index = state.carts.findIndex(
      ing => ing.description === entry.description,
    );
    if (index !== -1) {
      if (entry.quantity)
        state.carts[index].quantity =
          (state.carts[index].quantity || 0) + entry.quantity;
    } else state.carts.push({ ...entry });
  });
  persistCart();
};
export const removeIngredientFromCart = function (ingredient) {
  const index = state.carts.findIndex(ing => ing.description === ingredient);
  if (index === -1) return;
  state.carts.splice(index, 1);
  persistCart();
};
const persistCart = function () {
  localStorage.setItem('carts', JSON.stringify(state.carts));
};

export const restoreCart = function () {
  const data = JSON.parse(localStorage.getItem('carts'));
  console.log(data);
  if (data) state.carts = data;
};

export const resetCart = function () {
  state.carts = [];
  localStorage.removeItem('carts');
};

const deleteRecipe = async function (id) {
  try {
    const res = await fetch(
      `https://forkify-api.jonas.io/api/v2/recipes/${id}?key=${API_KEY2}`,
      {
        method: 'DELETE',
      },
    );

    if (!res.ok) throw new Error('Failed to delete recipe');
    removeBookMarks(id);
    // state.bookMarks = state.bookMarks.filter(bookMark => bookMark.id === id);
  } catch (error) {
    throw error;
  }
};
