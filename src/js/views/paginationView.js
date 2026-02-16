import { View } from './view';
import icons from 'url:../../img/icons.svg';

class PaginationView extends View {
  _parentEL = document.querySelector('.pagination');

  addHandler(handler) {
    this._parentEL.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn--inline');
      if (!btn) return;
      const gotoPage = +btn.dataset.goto;
      handler(gotoPage);
    });
  }

  _generateMarkup() {
    const curPage = this._data.page;
    const numPage = Math.ceil(
      this._data.results.length / this._data.resultPerPage,
    );

    //page 1 et other
    if (curPage === 1 && numPage > 1)
      return `${this._generateMarkupPagination('prev', 'hidden')}${this._generateMarkupPagination('next')}`;
    //last page
    if (curPage === numPage && numPage > 1)
      return `${this._generateMarkupPagination('prev')}${this._generateMarkupPagination('next', 'hidden')}`;
    //other page
    if (curPage > 1 && curPage < numPage)
      return `${this._generateMarkupPagination('prev')}${this._generateMarkupPagination('next')}`;
    // only 1 page
    return '';
  }

  _generateMarkupPagination(type, className = '') {
    const goto = type === 'next' ? this._data.page + 1 : this._data.page - 1;
    return `
         <button data-goto=${goto} class="btn--inline pagination__btn--${type} ${className}  ">
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-${type === 'next' ? 'right' : 'left'}"></use>
            </svg>
            <span>Page ${goto}</span>
          </button>
    `;
  }
}

export default new PaginationView();
