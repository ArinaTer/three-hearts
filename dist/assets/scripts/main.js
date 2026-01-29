/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/scripts/components/accordion.js":
/*!*********************************************!*\
  !*** ./src/scripts/components/accordion.js ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   accordion: () => (/* binding */ accordion)
/* harmony export */ });
function accordion() {
    document.querySelectorAll('.accordion').forEach(accordionContainer => {
        const headers = accordionContainer.querySelectorAll('.accordion__header');
        const items = accordionContainer.querySelectorAll('.accordion__item');

        headers.forEach(button => {
            button.addEventListener('click', () => {
                const parentItem = button.closest('.accordion__item');
                if (!parentItem) return;

                const isActive = parentItem.classList.contains('_active');

                if (isActive) {
                    parentItem.classList.remove('_active');
                } else {
                    parentItem.classList.add('_active');
                }
            });
        });
    });
}


/***/ }),

/***/ "./src/scripts/components/checkupStagesColumns.js":
/*!********************************************************!*\
  !*** ./src/scripts/components/checkupStagesColumns.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   checkupStagesColumns: () => (/* binding */ checkupStagesColumns)
/* harmony export */ });
let checkupStagesResizeBound = false;

function checkupStagesColumns() {
    const container = document.querySelector('.checkup-stages__content');
    if (!container) return;

    const BREAKPOINT = 992;

    function update() {
        const isDesktop = window.innerWidth >= BREAKPOINT;
        const columns = container.querySelectorAll('.checkup-stages__column');

        if (!isDesktop) {
            if (columns.length) {
                columns.forEach(col => {
                    while (col.firstChild) {
                        container.appendChild(col.firstChild);
                    }
                    col.remove();
                });
            }
            return;
        }

        if (columns.length) return;

        const cards = Array.from(container.children).filter(el =>
            el.classList.contains('checkup-stages__card')
        );

        const leftColumn = document.createElement('div');
        leftColumn.className = 'checkup-stages__column checkup-stages__column-left';

        const rightColumn = document.createElement('div');
        rightColumn.className = 'checkup-stages__column checkup-stages__column-right';

        cards.forEach((card, index) => {
            if ((index + 1) % 2 !== 0) {
                leftColumn.appendChild(card);
            } else {
                rightColumn.appendChild(card);
            }
        });

        container.appendChild(leftColumn);
        container.appendChild(rightColumn);
    }

    update();

    if (!checkupStagesResizeBound) {
        window.addEventListener('resize', update);
        checkupStagesResizeBound = true;
    }
}


/***/ }),

/***/ "./src/scripts/components/swiper.js":
/*!******************************************!*\
  !*** ./src/scripts/components/swiper.js ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReviewsSwipers: () => (/* binding */ ReviewsSwipers),
/* harmony export */   TeamDoctorsSwipers: () => (/* binding */ TeamDoctorsSwipers)
/* harmony export */ });
/* harmony import */ var swiper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! swiper */ "./node_modules/swiper/swiper.mjs");
/* harmony import */ var swiper_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! swiper/modules */ "./node_modules/swiper/modules/index.mjs");



function TeamDoctorsSwipers() {
    document.querySelectorAll('.team-doctors__swiper').forEach((el) => {
        new swiper__WEBPACK_IMPORTED_MODULE_0__["default"](el, {
            modules: [swiper_modules__WEBPACK_IMPORTED_MODULE_1__.Navigation, swiper_modules__WEBPACK_IMPORTED_MODULE_1__.Pagination],
            spaceBetween: 20,
            slidesPerView: 1,
            centeredSlides: true,

            breakpoints: {
                768: {
                    slidesPerView: 3,
                    centeredSlides: false,

                },
                1028: {
                    slidesPerView: 5,
                    centeredSlides: false,
                }
            },
            pagination: {
                el: ".team-doctors__swiper-pagination",
                clickable: true,
            },
            navigation: {
                prevEl: ".team-doctors__swiper-button-prev",
                nextEl: ".team-doctors__swiper-button-next"
            }
        });
    });
}


function ReviewsSwipers() {
    document.querySelectorAll('.reviews__swiper').forEach((el) => {
        const slidesCount = el.querySelectorAll('.swiper-slide').length;
        const navWrapper = el.querySelector('.reviews__swiper-navigation');
        if (slidesCount <= 1 && navWrapper) {
            navWrapper.style.setProperty('display', 'none', 'important');
        }

        const isTwoPerView = el.closest('.reviews')?.classList.contains('reviews--slidesPerView-2');

        const breakpoints = isTwoPerView
            ? {
                768: { slidesPerView: 2, centeredSlides: false },
                1028: { slidesPerView: 2, centeredSlides: false },
            }
            : {
                768: { slidesPerView: 2, centeredSlides: false },
                1028: { slidesPerView: 3, centeredSlides: false },
            };

        new swiper__WEBPACK_IMPORTED_MODULE_0__["default"](el, {
            modules: [swiper_modules__WEBPACK_IMPORTED_MODULE_1__.Navigation, swiper_modules__WEBPACK_IMPORTED_MODULE_1__.Pagination],
            spaceBetween: 20,
            slidesPerView: 1,
            centeredSlides: true,
            breakpoints,
            pagination: {
                el: ".reviews__swiper-pagination",
                clickable: true,
            },
            navigation: {
                prevEl: ".reviews__swiper-button-prev",
                nextEl: ".reviews__swiper-button-next"
            }
        });
    });


}


/***/ }),

/***/ "./src/scripts/components/tabs.js":
/*!****************************************!*\
  !*** ./src/scripts/components/tabs.js ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   tabs: () => (/* binding */ tabs)
/* harmony export */ });
function tabs() {
    document.querySelectorAll('.tabs').forEach(tabsContainer => {
        const controls = tabsContainer.querySelectorAll('.tabs__control');
        const contents = tabsContainer.querySelectorAll('.tabs__content');

        controls.forEach(control => {
            control.addEventListener('click', () => {
                const target = control.dataset.tab;

                if (!target) return;

                controls.forEach(c =>
                    c.classList.remove('tabs__control--active')
                );
                contents.forEach(c =>
                    c.classList.remove('tabs__content--active')
                );

                control.classList.add('tabs__control--active');
                const targetContent = tabsContainer.querySelector(`[data-content="${target}"]`);
                if (targetContent) {
                    targetContent.classList.add('tabs__content--active');
                }
            });
        });
    });
}


/***/ }),

/***/ "./src/scripts/index.js":
/*!******************************!*\
  !*** ./src/scripts/index.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _styles_main_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../styles/main.scss */ "./src/styles/main.scss");
/* harmony import */ var _components_tabs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/tabs */ "./src/scripts/components/tabs.js");
/* harmony import */ var _components_accordion__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/accordion */ "./src/scripts/components/accordion.js");
/* harmony import */ var _components_checkupStagesColumns__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/checkupStagesColumns */ "./src/scripts/components/checkupStagesColumns.js");
/* harmony import */ var _components_swiper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/swiper */ "./src/scripts/components/swiper.js");





document.addEventListener("DOMContentLoaded", function () {
    (0,_components_accordion__WEBPACK_IMPORTED_MODULE_2__.accordion)();
    (0,_components_tabs__WEBPACK_IMPORTED_MODULE_1__.tabs)();
    (0,_components_checkupStagesColumns__WEBPACK_IMPORTED_MODULE_3__.checkupStagesColumns)();
    (0,_components_swiper__WEBPACK_IMPORTED_MODULE_4__.TeamDoctorsSwipers)();
    (0,_components_swiper__WEBPACK_IMPORTED_MODULE_4__.ReviewsSwipers)();
});


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var [chunkIds, fn, priority] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"main": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = self["webpackChunk_3_"] = self["webpackChunk_3_"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	var __webpack_exports__ = __webpack_require__.O(undefined, ["styles","node-vendors"], () => (__webpack_require__("./src/scripts/index.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;